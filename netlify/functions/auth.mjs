import { bodyJson, cleanText, createSession, currentSession, json, newUser, publicUser, safeEqual, sessionCookie, clearSessionCookie, stores, userBlobKey, validateAccount, verifyPassword } from "./_shared.mjs";

export default async (req) => {
  if (req.method === "GET") {
    const found = await currentSession(req);
    return found ? json({ user: publicUser(found.user) }) : json({ user: null });
  }
  if (req.method !== "POST") return json({ error: "Methode nicht erlaubt." }, 405);
  const body = await bodyJson(req);
  const action = cleanText(body.action, 20);

  if (action === "logout") {
    const found = await currentSession(req);
    if (found) await stores.sessions().delete(found.token);
    return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() });
  }

  const role = body.role === "teacher" ? "teacher" : "student";
  const error = validateAccount(body);
  if (error) return json({ error }, 400);
  const key = userBlobKey(body.className, body.nickname);
  const users = stores.users();

  if (action === "register") {
    if (await users.get(key, { type: "json", consistency: "strong" })) return json({ error: "Dieser Nickname ist in dieser Klasse bereits vergeben." }, 409);
    if (role === "teacher") {
      const configured = process.env.TEACHER_CODE || "";
      if (!configured) return json({ error: "Der Lehrer-Code ist in Netlify noch nicht eingerichtet." }, 503);
      if (!safeEqual(body.teacherCode, configured)) return json({ error: "Der Lehrer-Code ist nicht korrekt." }, 403);
    }
    const user = newUser({ nickname: body.nickname, className: body.className, role, password: body.password });
    const result = await users.setJSON(user.key, user, { onlyIfNew: true });
    if (!result.modified) return json({ error: "Dieser Nickname ist in dieser Klasse bereits vergeben." }, 409);
    const token = await createSession(user);
    return json({ user: publicUser(user), created: true }, 201, { "Set-Cookie": sessionCookie(token) });
  }

  if (action === "login") {
    const user = await users.get(key, { type: "json", consistency: "strong" });
    if (!user || user.role !== role || !verifyPassword(body.password, user.passwordHash)) return json({ error: "Klasse, Nickname oder Passwort ist nicht korrekt." }, 401);
    const token = await createSession(user);
    return json({ user: publicUser(user) }, 200, { "Set-Cookie": sessionCookie(token) });
  }

  return json({ error: "Unbekannte Aktion." }, 400);
};
