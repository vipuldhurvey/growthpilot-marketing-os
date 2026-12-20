const { send, supabaseConfigured } = require("./_lib");

// GET /api/integrations -> which Phase 2 integrations are configured.
// Reports presence only, never secret values.
module.exports = async (req, res) => {
  const has = (...names) => names.every((n) => Boolean(process.env[n]));
  return send(res, 200, { ok: true, integrations: [
    { name: "Supabase Postgres (leads database)", configured: supabaseConfigured(),
      needs: ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"],
      docs: "Create a free project at supabase.com, run supabase/schema.sql, add env vars in Vercel." },
    { name: "Meta Marketing API", configured: has("META_ACCESS_TOKEN", "META_AD_ACCOUNT_ID"),
      needs: ["META_ACCESS_TOKEN", "META_AD_ACCOUNT_ID"],
      docs: "Requires a Meta developer app + ad account access; token stays server-side." },
    { name: "Google Ads API", configured: has("GOOGLE_ADS_DEVELOPER_TOKEN", "GOOGLE_ADS_CUSTOMER_ID"),
      needs: ["GOOGLE_ADS_DEVELOPER_TOKEN", "GOOGLE_ADS_CUSTOMER_ID"],
      docs: "Requires a Google Ads manager account and an approved developer token." },
    { name: "Website Audit API", configured: true, needs: [], docs: "Live now at /api/audit?url=..." },
    { name: "Campaign Forecast API", configured: true, needs: [], docs: "Live now at POST /api/forecast" }
  ]});
};
