const $ = (s) => document.querySelector(s);
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Channel bars */
const channels = [["Meta Ads", 86, "₹118"], ["Google Ads", 64, "₹212"], ["Instagram", 52, "₹164"], ["Email", 38, "₹74"], ["Website SEO", 29, "₹96"]];
$("#channelBars").innerHTML = channels.map(([name, pct, cpl]) =>
  `<div class="bar-row"><span>${name}</span><span class="bar"><i style="width:${pct}%"></i></span><span>${cpl}/lead</span></div>`).join("");

/* Ads planner */
function forecast(e) {
  if (e) e.preventDefault();
  const biz = $("#biz").value.trim(), channel = $("#channel").value;
  const budget = +$("#budget").value, cpc = +$("#cpc").value, cvr = +$("#cvr").value / 100;
  const sale = +$("#sale").value, close = +$("#close").value / 100;
  const clicks = budget / cpc, leads = clicks * cvr, cpl = leads ? budget / leads : 0;
  const customers = leads * close, revenue = customers * sale, roas = budget ? revenue / budget : 0;
  $("#forecast").innerHTML =
    `<b>${esc(channel)} forecast for ${esc(biz)}</b><br>
     Clicks: <b>${Math.round(clicks).toLocaleString("en-IN")}</b> · Expected leads: <b>${Math.round(leads)}</b><br>
     Cost per lead: <b>${inr(cpl)}</b> · Expected customers: <b>${customers.toFixed(1)}</b><br>
     Expected revenue: <b>${inr(revenue)}</b> · ROAS: <b>${roas.toFixed(2)}x</b><br>
     <small>${roas >= 3 ? "Healthy forecast — test 3 creatives and kill losers after 2,000 impressions." :
       roas >= 1.5 ? "Workable — improve the landing page conversion rate before scaling budget." :
       "Risky — lower CPC, raise conversion rate, or increase sale value before launching."}</small>`;
  const short = biz.split("—")[0].trim();
  $("#adCopy").innerHTML = [
    [`${short} — Book Today`, `Trusted local experts. Transparent pricing, quick appointments and real results. Tap to claim your slot.`],
    [`Still thinking about it?`, `Get a free consultation for ${biz.toLowerCase()} this week. No pressure, just a clear plan and price.`],
    [`Limited slots this week`, `${short} appointments fill fast. Message us on WhatsApp and get confirmed in minutes.`]
  ].map(([h, b]) => `<div class="item"><strong>${esc(h)}</strong><br><small>${esc(b)}</small></div>`).join("");
}
$("#plannerForm").addEventListener("submit", forecast); forecast();

/* Lead CRM */
let leads = JSON.parse(localStorage.getItem("growthpilot_leads") || "null") || [
  {name:"Priya Sharma", email:"priya@example.com", phone:"+91 98XXXXXX01", source:"Meta Ads", status:"Qualified"},
  {name:"Rahul Verma", email:"rahul@example.com", phone:"+91 98XXXXXX02", source:"Google Ads", status:"New"},
  {name:"Sneha Patil", email:"sneha@example.com", phone:"+91 98XXXXXX03", source:"Instagram", status:"Contacted"}
];
let filter = "All";
function saveLeads(){ localStorage.setItem("growthpilot_leads", JSON.stringify(leads)); }
function renderLeads(){
  const rows = leads.map((l,i)=>({...l,i})).filter(l => filter==="All" || l.status===filter);
  $("#leadList").innerHTML = rows.length ? rows.map(l =>
    `<div class="item lead-item"><div><strong>${esc(l.name)}</strong><br><small>${esc(l.email)} · ${esc(l.phone||"")} · via ${esc(l.source)}</small></div>
     <select data-lead="${l.i}">${["New","Contacted","Qualified","Won","Lost"].map(s=>`<option ${s===l.status?"selected":""}>${s}</option>`).join("")}</select></div>`).join("")
    : `<div class="item">No leads in this stage yet. Add one above.</div>`;
  document.querySelectorAll("[data-lead]").forEach(sel => sel.addEventListener("change", () => {
    leads[+sel.dataset.lead].status = sel.value; saveLeads(); renderLeads();
  }));
  $("#kpiLeads").textContent = 326 + Math.max(0, leads.length - 3);
}
$("#leadForm").addEventListener("submit", e => {
  e.preventDefault();
  leads.unshift({name:$("#leadName").value, email:$("#leadEmail").value, phone:$("#leadPhone").value,
    source:$("#leadSource").value, status:"New"});
  saveLeads(); renderLeads(); e.target.reset();
});
$("#leadFilters").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  filter = e.target.dataset.filter;
  document.querySelectorAll("#leadFilters button").forEach(b => b.classList.toggle("active", b===e.target));
  renderLeads();
});
$("#exportCsv").addEventListener("click", () => {
  const csv = "name,email,phone,source,status\n" + leads.map(l =>
    [l.name,l.email,l.phone,l.source,l.status].map(v=>`"${String(v||"").replace(/"/g,'""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
  a.download = "growthpilot-leads.csv"; a.click(); URL.revokeObjectURL(a.href);
});
renderLeads();

/* Social calendar */
$("#contentForm").addEventListener("submit", e => {
  e.preventDefault();
  const niche = $("#niche").value, platform = $("#platform").value;
  const ideas = [
    ["Mon","Educate",`3 mistakes ${niche} clients make in week 1 — and the fix for each.`],
    ["Tue","Proof",`Before/after or client story: what changed in 30 days?`],
    ["Wed","Behind the scenes",`Show your process. People buy from people they trust.`],
    ["Thu","Myth-busting",`"You need hours every day" — no. Here is the 20-minute version.`],
    ["Fri","Offer",`One clear call to action: DM "START" for a free consultation.`],
    ["Sat","Community",`Poll / Q&A: what is your biggest blocker right now?`],
    ["Sun","Plan",`Weekly recap + next week's goal. Save-worthy checklist post.`]
  ];
  $("#calendar").innerHTML = ideas.map(([d,t,idea]) =>
    `<div class="item"><strong>${d} · ${t}</strong> <small>(${esc(platform)})</small><br><small>${esc(idea)}</small></div>`).join("");
});
$("#contentForm").dispatchEvent(new Event("submit"));

/* Email builder */
$("#emailForm").addEventListener("submit", e => {
  e.preventDefault();
  const offer = $("#offer").value, audience = $("#audience").value, body = $("#emailBody").value;
  const spam = ["free!!!","guarantee","act now","winner","cash","100% free","urgent!!!"].filter(w => body.toLowerCase().includes(w));
  const subjects = [`${offer} — for ${audience}`, `Quick idea to get you more enquiries`, `{{name}}, 3 fixes we spotted on your website`];
  $("#emailResult").innerHTML =
    subjects.map(s=>`<div class="item"><small>Subject</small><br><strong>${esc(s)}</strong></div>`).join("") +
    `<div class="item"><small>Preview</small><br>${esc(body)}<br><br><strong>CTA:</strong> Get my free report →<br>
     <small>${spam.length ? "⚠️ Spam-risk words: " + spam.join(", ") : "✅ No common spam-trigger phrases found."}
     Always email only people who opted in, with an unsubscribe link.</small></div>`;
});
$("#emailForm").dispatchEvent(new Event("submit"));

/* Website audit / extractor */
$("#sampleAudit").addEventListener("click", () => {
  $("#auditInput").value = `<title>Best Dental Clinic in Pune | SmileCare</title>
<meta name="description" content="Painless dental implants, whitening and braces in Pune. Book a free consultation today.">
<h1>Smile with confidence</h1><h2>Our treatments</h2>
<a href="/book">Book appointment</a> <a href="https://instagram.com/smilecare">Instagram</a>
<p>Call us: +91 98765 43210 · hello@smilecare.example</p>`;
});
$("#runAudit").addEventListener("click", () => {
  const raw = $("#auditInput").value;
  if (!raw.trim()) { $("#auditResult").innerHTML = `<div class="item">Paste some HTML or load the sample first.</div>`; return; }
  const title = (raw.match(/<title[^>]*>([^<]*)<\/title>/i)||[])[1] || "";
  const desc = (raw.match(/name=["']description["'][^>]*content=["']([^"']*)["']/i)||
                raw.match(/content=["']([^"']*)["'][^>]*name=["']description["']/i)||[])[1] || "";
  const h1 = [...raw.matchAll(/<h1[^>]*>(.*?)<\/h1>/gi)].map(m=>m[1].replace(/<[^>]+>/g,""));
  const h2 = [...raw.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi)].map(m=>m[1].replace(/<[^>]+>/g,""));
  const links = [...raw.matchAll(/href=["']([^"']+)["']/gi)].map(m=>m[1]);
  const emails = [...new Set(raw.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || [])];
  const phones = [...new Set(raw.match(/\+?\d[\d\s-]{8,}\d/g) || [])];
  let score = 0; const checks = [];
  const check = (ok, label, pts) => { if (ok) score += pts; checks.push(`${ok?"✅":"❌"} ${label}`); };
  check(title.length>=20 && title.length<=65, `Title tag (${title.length} chars, ideal 20–65)`, 25);
  check(desc.length>=70 && desc.length<=165, `Meta description (${desc.length} chars, ideal 70–165)`, 25);
  check(h1.length===1, `Exactly one H1 (found ${h1.length})`, 20);
  check(h2.length>=1, `H2 subheadings (found ${h2.length})`, 10);
  check(links.length>=2, `Internal / action links (found ${links.length})`, 10);
  check(emails.length+phones.length>=1, `Visible contact point (email/phone)`, 10);
  $("#auditResult").innerHTML =
    `<div class="item"><span class="score">${score}/100</span><br>${checks.join("<br>")}</div>
     <div class="item"><strong>Extracted data</strong><br><small>
     Title: ${esc(title||"—")}<br>Description: ${esc(desc||"—")}<br>
     H1: ${esc(h1.join(" | ")||"—")}<br>H2: ${esc(h2.join(" | ")||"—")}<br>
     Links: ${esc(links.slice(0,8).join(", ")||"—")}<br>
     Emails on page: ${esc(emails.join(", ")||"—")}<br>Phones: ${esc(phones.join(", ")||"—")}</small></div>`;
});

/* Phase 2: real APIs */
(async () => {
  try {
    const r = await fetch("/api/integrations"); const d = await r.json();
    $("#integrations").innerHTML = d.integrations.map(i =>
      `<div class="item"><strong>${i.configured ? "✅" : "⚙️"} ${esc(i.name)}</strong><br><small>${esc(i.docs)}${i.configured ? "" : " Needs: " + i.needs.join(", ")}</small></div>`).join("");
  } catch { $("#integrations").innerHTML = `<div class="item">API not reachable in local file mode — deploy to Vercel to enable Phase 2.</div>`; }
  try {
    const r = await fetch("/api/leads"); const d = await r.json();
    if (d.ok && Array.isArray(d.leads) && d.leads.length) {
      leads = d.leads.map(l => ({...l})); saveLeads(); renderLeads();
      console.info("GrowthPilot leads storage:", d.storage);
    }
  } catch {}
})();

document.querySelector("#leadForm").addEventListener("submit", async () => {
  const lead = leads[0]; if (!lead) return;
  try {
    const r = await fetch("/api/leads", { method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({...lead, consent: true}) });
    const d = await r.json();
    if (d.ok && d.lead && d.lead.id) { lead.id = d.lead.id; saveLeads(); }
  } catch {}
});

$("#runUrlAudit").addEventListener("click", async () => {
  const url = $("#auditUrl").value.trim();
  if (!url) { $("#auditResult").innerHTML = `<div class="item">Enter a live URL first, e.g. https://example.com</div>`; return; }
  $("#auditResult").innerHTML = `<div class="item">Auditing ${esc(url)} on the server…</div>`;
  try {
    const r = await fetch("/api/audit?url=" + encodeURIComponent(url));
    const d = await r.json();
    if (!d.ok) throw new Error(d.error || "Audit failed");
    $("#auditResult").innerHTML =
      `<div class="item"><span class="score">${d.score}/100</span><br>${d.checks.map(c => `${c.ok ? "✅" : "❌"} ${esc(c.label)}`).join("<br>")}</div>
       <div class="item"><strong>Extracted from ${esc(d.url)}</strong><br><small>Title: ${esc(d.extracted.title || "—")}<br>
       Description: ${esc(d.extracted.description || "—")}<br>H1: ${esc(d.extracted.h1.join(" | ") || "—")}<br>
       Links: ${d.extracted.linkCount} · Emails on page: ${esc(d.extracted.emailsOnPage.join(", ") || "—")}</small></div>`;
  } catch (e) {
    $("#auditResult").innerHTML = `<div class="item">⚠️ ${esc(e.message)}</div>`;
  }
});
