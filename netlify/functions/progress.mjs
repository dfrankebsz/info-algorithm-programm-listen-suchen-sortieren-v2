import { bodyJson, defaultProgress, json, requireSession, sanitizeProgress, stores } from "./_shared.mjs";

export default async (req) => {
  const auth = await requireSession(req);
  if (auth.error) return auth.error;
  const store = stores.progress();
  if (req.method === "GET") {
    const saved = await store.get(auth.user.id, { type: "json", consistency: "strong" });
    return json({ progress: saved || defaultProgress() });
  }
  if (req.method === "POST") {
    const body = await bodyJson(req);
    const progress = sanitizeProgress(body.progress);
    await store.setJSON(auth.user.id, progress);
    return json({ ok: true, progress });
  }
  return json({ error: "Methode nicht erlaubt." }, 405);
};
