// Stickz × piisins · page behaviour
// DEMO: messages go to Saad Studio's number until the client sends theirs. Change WHATSAPP before going live.
const WHATSAPP = "233577428684";
const BRAND = "Stickz × piisins";

const ICON = {
  booth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="19" rx="8" ry="2.5"/><circle cx="12" cy="7" r="2.5"/><path d="M9 16.5v-4a3 3 0 0 1 6 0v4"/><path d="M3 12a9 4 0 0 0 4 3.4M21 12a9 4 0 0 1-4 3.4"/></svg>',
  mag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M8 6h8M8 9h5"/><circle cx="12" cy="15" r="3"/></svg>',
  mist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="10" r="6"/><circle cx="9" cy="10" r="1.3"/><path d="M9 4v4.7M14.2 13l-4-2.3M3.8 13l4-2.3M9 16v5M6 21h6"/><path d="M17 7h4M17.5 10h3.5M17 13h4"/></svg>',
  video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg>',
  studio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 21V3h16v18"/><path d="M4 16c3-2 13-2 16 0"/><path d="M8 3v5M16 3v5"/><circle cx="12" cy="10" r="2"/></svg>',
  stage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 15h20v4H2z"/><path d="M4 15V8l3-4M20 15V8l-3-4"/><path d="M9 10l3-3 3 3"/></svg>',
  photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg>',
};

const SERVICES = [
  { id: "360", name: "360 Photo Booth", brand: "Stickz 360 Photo Booth", icon: "booth", line: "Guests step on, the camera spins round them, and they leave with a slow-motion video to post." },
  { id: "mag", name: "Magazine Booth", brand: "Magazine Booth by Stickz", icon: "mag", line: "A life-size magazine cover frame. Every guest becomes the cover star." },
  { id: "mist", name: "Mist Fans", brand: "Mistfans by Stickz", icon: "mist", line: "Cool mist for outdoor events, so guests stay fresh under the sun." },
  { id: "video", name: "Videography", brand: "piisins Creative Studios", icon: "video", line: "Your event filmed and edited into a video you'll want to watch again and again." },
  { id: "studio", name: "Studio Rental", brand: "piisins Creative Studios", icon: "studio", line: "A styled studio with lights, ready for photoshoots, videos and content days." },
  { id: "stage", name: "Stage Rental", brand: "piisins Creative Studios", icon: "stage", line: "A stage for performances, speeches and the first dance." },
];
const BRANDS = [
  { name: "piisins Creative Studios", short: "piisins", does: "Videography, studio rental and stage rental." },
  { name: "Stickz 360 Photo Booth", short: "Stickz 360", does: "The 360 booth that gets every guest posting." },
  { name: "Magazine Booth by Stickz", short: "Magazine Booth", does: "Cover-star photos for every guest." },
  { name: "Mistfans by Stickz", short: "Mistfans", does: "Cool mist for outdoor events." },
];
const GALLERY = [["Studio set", "Seasonal photoshoot"], ["360 booth", "At a wedding"], ["Magazine booth", "Cover-star moment"], ["Mist fans", "Outdoor party"], ["Stage", "Performance night"], ["Behind the scenes", "Setting up"]];

const $ = (id) => document.getElementById(id);
const picked = new Set();
const openWA = (text) => window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");

/* WhatsApp links */
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi ${BRAND} 👋 I'd like to ask about your services.`)}`;
  a.target = "_blank"; a.rel = "noopener";
});

/* header + menu */
const hd = document.querySelector(".hd");
const onHd = () => hd.classList.toggle("scrolled", scrollY > 10);
onHd(); addEventListener("scroll", onHd, { passive: true });
const burger = $("burger"), nav = $("nav");
burger.addEventListener("click", () => { const o = !nav.classList.contains("open"); nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); });
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));

/* services */
$("svcGrid").innerHTML = SERVICES.map((s) => `
  <article class="svc rv" data-id="${s.id}">
    <div class="svc-ico">${ICON[s.icon]}</div>
    <h3>${s.name}</h3>
    <p>${s.line}</p>
    <span class="svc-brand">${s.brand}</span>
    <button type="button" class="svc-add" data-add="${s.id}" aria-pressed="false">+ Add to quote</button>
  </article>`).join("");
$("svcChips").innerHTML = SERVICES.map((s) => `<button type="button" class="chip" data-chip="${s.id}" aria-pressed="false">${s.name}</button>`).join("");

function toggle(id, on = !picked.has(id)) {
  on ? picked.add(id) : picked.delete(id);
  document.querySelectorAll(`[data-add="${id}"]`).forEach((b) => { b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ In your quote" : "+ Add to quote"; b.closest(".svc").classList.toggle("on", on); });
  document.querySelectorAll(`[data-chip="${id}"]`).forEach((b) => b.setAttribute("aria-pressed", on));
  $("svcCount").textContent = picked.size ? `${picked.size} picked` : "";
  updatePreview();
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-add]"), c = e.target.closest("[data-chip]");
  if (a) toggle(a.dataset.add);
  if (c) toggle(c.dataset.chip);
});

/* brands + gallery */
$("brandGrid").innerHTML = BRANDS.map((b) => `
  <article class="bcard rv">
    <div class="blogo">${b.short}<small>LOGO HERE</small></div>
    <h3>${b.name}</h3>
    <p>${b.does}</p>
  </article>`).join("");
$("gallery").innerHTML = GALLERY.map(([t, s]) => `<figure class="ph rv">${ICON.photo}<figcaption><span>${t}</span><small>${s} · photo coming</small></figcaption></figure>`).join("");

/* studio booking */
const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i + 1); return d; });
let studioDay = null;
$("days").innerHTML = days.map((d, i) => `<button type="button" class="day" role="radio" aria-checked="false" data-i="${i}"><small>${DAY[d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[d.getMonth()]}</small></button>`).join("");
$("days").addEventListener("click", (e) => {
  const b = e.target.closest(".day"); if (!b) return;
  studioDay = days[+b.dataset.i];
  $("days").querySelectorAll(".day").forEach((x) => x.setAttribute("aria-checked", x === b));
});
const fmt = (d) => `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;
$("studioForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const part = document.querySelector('input[name="part"]:checked'), shoot = document.querySelector('input[name="shoot"]:checked'), name = $("sName").value.trim();
  const err = !studioDay ? "Pick a day for the studio." : !part ? "Pick morning, afternoon or evening." : !shoot ? "Tell us what the shoot is." : !name ? "Add your name so we know who's booking." : "";
  $("sErr").textContent = err; if (err) return;
  openWA(`Hi ${BRAND} 👋 I'd like to book the studio.\n\n📅 Day: ${fmt(studioDay)}\n🕑 ${part.value}\n🎬 Shoot: ${shoot.value}\n🙋 Name: ${name}\n\nIs it free?`);
});

/* quote */
const minDate = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
$("qDate").min = minDate;
function quoteText() {
  const svc = SERVICES.filter((s) => picked.has(s.id)).map((s) => `• ${s.name}`).join("\n");
  const d = $("qDate").value ? new Date($("qDate").value + "T12:00") : null;
  const lines = [`Hi ${BRAND} 👋 I'd like a quote.`, ""];
  if (svc) lines.push("Services:", svc, "");
  if ($("qType").value) lines.push(`🎉 Event: ${$("qType").value}`);
  if (d) lines.push(`📅 Date: ${fmt(d)} ${d.getFullYear()}`);
  if ($("qPlace").value.trim()) lines.push(`📍 Location: ${$("qPlace").value.trim()}`);
  if ($("qGuests").value) lines.push(`👥 Guests: ${$("qGuests").value}`);
  if ($("qName").value.trim()) lines.push(`🙋 Name: ${$("qName").value.trim()}`);
  if ($("qNote").value.trim()) lines.push("", `📝 ${$("qNote").value.trim()}`);
  return lines.join("\n").trim();
}
function updatePreview() { $("preview").textContent = quoteText(); }
["qType", "qDate", "qPlace", "qGuests", "qName", "qNote"].forEach((id) => $(id).addEventListener("input", updatePreview));
updatePreview();
$("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const err = !picked.size ? "Pick at least one service." : !$("qType").value ? "Choose the type of event." : !$("qDate").value ? "Add the date of your event." : $("qDate").value < minDate ? "Pick a date from tomorrow on." : !$("qPlace").value.trim() ? "Add the location." : !$("qName").value.trim() ? "Add your name." : "";
  $("qErr").textContent = err; if (err) return;
  openWA(quoteText());
});

/* reveal */
if (document.documentElement.classList.contains("motion") && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
} else document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));

$("year").textContent = new Date().getFullYear();
