import { getStore } from "@netlify/blobs";
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from "node:crypto";

const REGION = "eu-central-1";
const SESSION_DAYS = 30;

export const stores = {
  users: () => getStore({ name: "sonnenbad-users", region: REGION, consistency: "strong" }),
  sessions: () => getStore({ name: "sonnenbad-sessions", region: REGION, consistency: "strong" }),
  progress: () => getStore({ name: "sonnenbad-progress", region: REGION, consistency: "strong" })
};

export function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function bodyJson(req) {
  try { return await req.json(); } catch { return {}; }
}

export function cleanText(value, max = 80) {
  return String(value ?? "").normalize("NFKC").trim().replace(/\s+/g, " ").slice(0, max);
}

export function norm(value) {
  return cleanText(value, 100).toLocaleLowerCase("de-DE");
}

export function hashKey(value, len = 32) {
  return createHash("sha256").update(norm(value)).digest("hex").slice(0, len);
}

export function classKey(className) { return hashKey(`class:${className}`, 24); }
export function nickKey(nickname) { return hashKey(`nick:${nickname}`, 32); }
export function userBlobKey(className, nickname) { return `${classKey(className)}/${nickKey(nickname)}`; }

export function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(String(password), salt, 64).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password, encoded) {
  try {
    const [kind, salt, hash] = String(encoded).split("$");
    if (kind !== "scrypt" || !salt || !hash) return false;
    const actual = scryptSync(String(password), salt, 64);
    const expected = Buffer.from(hash, "hex");
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch { return false; }
}

export function safeEqual(a, b) {
  const aa = Buffer.from(String(a ?? ""));
  const bb = Buffer.from(String(b ?? ""));
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}

export function validateAccount({ nickname, password, className }) {
  const n = cleanText(nickname, 24), c = cleanText(className, 40), p = String(password ?? "");
  if (n.length < 3) return "Der Nickname muss mindestens 3 Zeichen lang sein.";
  if (!/^[\p{L}\p{N}._ -]+$/u.test(n)) return "Der Nickname enthält nicht unterstützte Zeichen.";
  if (c.length < 1) return "Bitte geben Sie die Klasse an.";
  if (p.length < 6 || p.length > 72) return "Das Passwort muss 6 bis 72 Zeichen lang sein.";
  return null;
}

function cookieMap(req) {
  const raw = req.headers.get("cookie") || "";
  return Object.fromEntries(raw.split(";").map(x => x.trim()).filter(Boolean).map(x => {
    const i = x.indexOf("="); return i < 0 ? [x, ""] : [x.slice(0, i), decodeURIComponent(x.slice(i + 1))];
  }));
}

export async function createSession(user) {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  await stores.sessions().setJSON(token, {
    token, userId: user.id, userKey: user.key, role: user.role, classKey: user.classKey,
    createdAt: new Date(now).toISOString(), expiresAt: new Date(now + SESSION_DAYS * 86400000).toISOString()
  });
  return token;
}

export function sessionCookie(token) {
  return `course_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`;
}

export function clearSessionCookie() {
  return "course_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
}

export async function currentSession(req) {
  const token = cookieMap(req).course_session;
  if (!token) return null;
  const session = await stores.sessions().get(token, { type: "json", consistency: "strong" });
  if (!session) return null;
  if (Date.parse(session.expiresAt) <= Date.now()) {
    await stores.sessions().delete(token);
    return null;
  }
  const user = await stores.users().get(session.userKey, { type: "json", consistency: "strong" });
  if (!user || user.id !== session.userId) {
    await stores.sessions().delete(token);
    return null;
  }
  return { token, session, user };
}

export async function requireSession(req, role = null) {
  const found = await currentSession(req);
  if (!found) return { error: json({ error: "Nicht angemeldet." }, 401) };
  if (role && found.user.role !== role) return { error: json({ error: "Keine Berechtigung." }, 403) };
  return found;
}

export function publicUser(user) {
  return { id: user.id, nickname: user.nickname, className: user.className, role: user.role, createdAt: user.createdAt };
}

export function newUser({ nickname, className, role, password }) {
  const cleanNick = cleanText(nickname, 24), cleanClass = cleanText(className, 40);
  return {
    id: randomUUID(), key: userBlobKey(cleanClass, cleanNick), classKey: classKey(cleanClass),
    nickname: cleanNick, className: cleanClass, role, passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };
}

export function defaultProgress() {
  return { solved: {}, answers: {}, checklist: {}, xp: 0, badges: {}, shopSpent: 0, inventory: [], equipped: { avatar: "🧑‍💻", pet: "", outfit: "", theme: "default" }, game: { streak: 0, bestStreak: 0, clean: {}, achievements: {} }, updatedAt: null };
}

export function sanitizeProgress(input) {
  const src = input && typeof input === "object" ? input : {};
  const solved = {};
  if (src.solved && typeof src.solved === "object") {
    for (const [k, v] of Object.entries(src.solved).slice(0, 300)) if (/^[1-7]-[etc]\d+$/i.test(k) && v) solved[k] = true;
  }
  const answers = {};
  const safeValue = (v, depth=0) => {
    if (typeof v === "string") return v.slice(0,20000);
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "boolean") return v;
    if(depth>1) return null;
    if(Array.isArray(v)) return v.slice(0,60).map(x=>safeValue(x,depth+1));
    if(v && typeof v === "object") return Object.fromEntries(Object.entries(v).slice(0,60).filter(([k])=>/^[a-zA-Z0-9_-]{1,60}$/.test(k)&&!["__proto__","constructor","prototype"].includes(k)).map(([k,x])=>[k,safeValue(x,depth+1)]));
    return null;
  };
  for(const [k,v] of Object.entries(src.answers || {}).slice(0,300)) if (/^[1-7]-[etc]\d+$/i.test(k)) answers[k]=safeValue(v);
  const checklist = {};
  for(const [k,v] of Object.entries(src.checklist || {}).slice(0,10)) if (/^k[1-9]$/.test(k) && v && typeof v==="object") checklist[k]={rating:Math.max(1,Math.min(5,Math.round(Number(v.rating)||1))),done:!!v.done};
  const inventory = Array.isArray(src.inventory) ? src.inventory.filter(x => typeof x === "string").slice(0, 100) : [];
  const equipped = src.equipped && typeof src.equipped === "object" ? {
    avatar: cleanText(src.equipped.avatar || "🧑‍💻", 16), pet: cleanText(src.equipped.pet || "", 16),
    outfit: cleanText(src.equipped.outfit || "", 24), theme: cleanText(src.equipped.theme || "default", 24)
  } : { avatar: "🧑‍💻", pet: "", outfit: "", theme: "default" };
  const gameSrc = src.game && typeof src.game === "object" ? src.game : {};
  const clean = {}; if (gameSrc.clean && typeof gameSrc.clean === "object") for (const [k,v] of Object.entries(gameSrc.clean).slice(0,300)) if (v) clean[k] = true;
  const achievements = {}; if (gameSrc.achievements && typeof gameSrc.achievements === "object") for (const [k,v] of Object.entries(gameSrc.achievements).slice(0,100)) if (v) achievements[k] = true;
  return {
    solved, answers, checklist,
    xp: Math.max(0, Math.min(1000000, Number(src.xp) || 0)),
    badges: src.badges && typeof src.badges === "object" ? src.badges : {},
    shopSpent: Math.max(0, Math.min(1000000, Number(src.shopSpent) || 0)),
    inventory, equipped,
    game: { streak: Math.max(0, Number(gameSrc.streak)||0), bestStreak: Math.max(0, Number(gameSrc.bestStreak)||0), clean, achievements },
    updatedAt: new Date().toISOString()
  };
}

export async function revokeUserSessions(userId) {
  const store = stores.sessions();
  for await (const page of store.list({ paginate: true })) {
    for (const blob of page.blobs) {
      const s = await store.get(blob.key, { type: "json", consistency: "strong" });
      if (s?.userId === userId) await store.delete(blob.key);
    }
  }
}

export async function classUsers(classKeyValue) {
  const store = stores.users();
  const result = [];
  for await (const page of store.list({ prefix: `${classKeyValue}/`, paginate: true })) {
    for (const blob of page.blobs) {
      const u = await store.get(blob.key, { type: "json", consistency: "strong" });
      if (u) result.push(u);
    }
  }
  return result;
}
