import { bodyJson, classUsers, cleanText, hashPassword, json, requireSession, revokeUserSessions, stores } from "./_shared.mjs";

async function findStudent(teacher, userId) {
  const users = await classUsers(teacher.classKey);
  return users.find(u => u.id === userId && u.role === "student") || null;
}

export default async (req) => {
  const auth = await requireSession(req, "teacher");
  if (auth.error) return auth.error;
  const usersStore = stores.users(), progressStore = stores.progress();

  if (req.method === "GET") {
    const users = (await classUsers(auth.user.classKey)).filter(u => u.role === "student");
    const rows = [];
    for (const u of users) {
      const p = await progressStore.get(u.id, { type: "json", consistency: "strong" });
      rows.push({ id: u.id, nickname: u.nickname, className: u.className, createdAt: u.createdAt, progress: p || { solved: {}, xp: 0, updatedAt: null } });
    }
    rows.sort((a,b) => a.nickname.localeCompare(b.nickname, "de"));
    return json({ students: rows, className: auth.user.className });
  }

  if (req.method !== "POST") return json({ error: "Methode nicht erlaubt." }, 405);
  const body = await bodyJson(req);
  const action = cleanText(body.action, 30);

  if (action === "reset-all-progress") {
    const users = (await classUsers(auth.user.classKey)).filter(u => u.role === "student");
    for (const u of users) { await revokeUserSessions(u.id); await progressStore.delete(u.id); }
    return json({ ok: true, affected: users.length });
  }

  const target = await findStudent(auth.user, cleanText(body.userId, 80));
  if (!target) return json({ error: "Schülerkonto nicht gefunden." }, 404);

  if (action === "reset-progress") {
    await revokeUserSessions(target.id);
    await progressStore.delete(target.id);
    return json({ ok: true });
  }
  if (action === "delete-user") {
    await progressStore.delete(target.id);
    await usersStore.delete(target.key);
    await revokeUserSessions(target.id);
    return json({ ok: true });
  }
  if (action === "reset-password") {
    const newPassword = String(body.newPassword ?? "");
    if (newPassword.length < 6 || newPassword.length > 72) return json({ error: "Das neue Passwort muss 6 bis 72 Zeichen lang sein." }, 400);
    target.passwordHash = hashPassword(newPassword);
    target.updatedAt = new Date().toISOString();
    await usersStore.setJSON(target.key, target);
    await revokeUserSessions(target.id);
    return json({ ok: true });
  }
  return json({ error: "Unbekannte Aktion." }, 400);
};
