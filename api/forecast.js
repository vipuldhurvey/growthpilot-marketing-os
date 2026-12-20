const { send, readBody } = require("./_lib");

// POST /api/forecast {channel,budget,cpc,conversionRate,saleValue,closeRate}
// Server-side campaign forecast so the maths is testable and reusable.
module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return send(res, 405, { ok: false, error: "POST only." }); }
  const b = readBody(req);
  const budget = +b.budget, cpc = +b.cpc, cvr = +b.conversionRate / 100;
  const sale = +b.saleValue, close = +b.closeRate / 100;
  if (!(budget > 0 && cpc > 0 && cvr > 0 && sale > 0 && close > 0 && close <= 1)) {
    return send(res, 400, { ok: false, error: "budget, cpc, conversionRate, saleValue and closeRate must be positive numbers." });
  }
  const clicks = budget / cpc, leads = clicks * cvr, customers = leads * close, revenue = customers * sale;
  return send(res, 200, { ok: true, channel: b.channel || "Meta Ads",
    clicks: Math.round(clicks), leads: Math.round(leads),
    costPerLead: leads ? Math.round(budget / leads) : null,
    customers: +customers.toFixed(1), revenue: Math.round(revenue),
    roas: +(revenue / budget).toFixed(2) });
};
