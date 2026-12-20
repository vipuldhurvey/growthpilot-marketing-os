const { demoStore, supabaseConfigured, supabase, send, readBody, isEmail } = require("./_lib");

// GET    /api/leads            -> list leads
// POST   /api/leads            -> create lead {name,email,phone,source,consent:true}
// PATCH  /api/leads?id=<id>    -> update status {status}
module.exports = async (req, res) => {
  try {
    const db = supabaseConfigured();
    if (req.method === "GET") {
      const leads = db
        ? await supabase("leads?select=*&order=created_at.desc&limit=200")
        : [...demoStore].reverse();
      return send(res, 200, { ok: true, storage: db ? "supabase-postgres" : "demo-memory", leads });
    }
    if (req.method === "POST") {
      const { name, email, phone = "", source = "Website", consent } = readBody(req);
      if (!name || !isEmail(email)) return send(res, 400, { ok: false, error: "A name and a valid email are required." });
      if (consent !== true) return send(res, 400, { ok: false, error: "Consent is required: only add people who agreed to be contacted." });
      const lead = { name: String(name).slice(0, 120), email: String(email).toLowerCase(), phone: String(phone).slice(0, 30), source: String(source).slice(0, 40), status: "New" };
      if (db) {
        const [created] = await supabase("leads", { method: "POST", body: JSON.stringify(lead) });
        return send(res, 201, { ok: true, storage: "supabase-postgres", lead: created });
      }
      const created = { id: `demo-${Date.now()}`, ...lead, created_at: new Date().toISOString() };
      demoStore.push(created);
      return send(res, 201, { ok: true, storage: "demo-memory", lead: created, note: "Set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in Vercel to persist leads in Postgres." });
    }
    if (req.method === "PATCH") {
      const id = req.query.id;
      const { status } = readBody(req);
      const allowed = ["New", "Contacted", "Qualified", "Won", "Lost"];
      if (!id || !allowed.includes(status)) return send(res, 400, { ok: false, error: `id and status (${allowed.join("|")}) are required.` });
      if (db) {
        const [updated] = await supabase(`leads?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ status }) });
        return send(res, 200, { ok: true, storage: "supabase-postgres", lead: updated || null });
      }
      const lead = demoStore.find((l) => l.id === id);
      if (!lead) return send(res, 404, { ok: false, error: "Lead not found in demo store." });
      lead.status = status;
      return send(res, 200, { ok: true, storage: "demo-memory", lead });
    }
    res.setHeader("Allow", "GET, POST, PATCH");
    return send(res, 405, { ok: false, error: "Method not allowed." });
  } catch (err) {
    return send(res, 500, { ok: false, error: String(err.message || err) });
  }
};
