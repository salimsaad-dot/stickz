// Stickz × piisins Creative Studios · page behaviour
(() => {
  const CFG = window.STICKZ_CONFIG || {};
  const NUMBER = (CFG.whatsapp || CFG.demoWhatsapp || "").replace(/\D/g, "");
  const BRAND = CFG.brand || "Stickz";
  if (!CFG.whatsapp) console.info("[Stickz] Demo mode: enquiries go to the demo number. Set STICKZ_CONFIG.whatsapp in js/config.js before launch.");
  const SERVICES = window.STICKZ_SERVICES || [], GALLERY = window.STICKZ_GALLERY || [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const waLink = (text) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;
  const openWA = (text) => window.open(waLink(text), "_blank", "noopener");

  /* WhatsApp links */
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waLink(`Hi ${BRAND} 👋 I'd like to ask about your services.`); a.target = "_blank"; a.rel = "noopener"; });

  /* header border once scrolled */
  const hd = document.querySelector(".hd");
  const onScroll = () => hd.classList.toggle("scrolled", scrollY > 8);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });

  /* mobile menu: aria-expanded, Esc to close, focus moves in and back */
  const menuBtn = $("menuBtn"), nav = $("nav");
  const setMenu = (open, focusBack = true) => {
    nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a").focus(); else if (focusBack) menuBtn.focus();
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { if (nav.classList.contains("open")) setMenu(false, false); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false); });
  matchMedia("(min-width: 761px)").addEventListener("change", (m) => { if (m.matches && nav.classList.contains("open")) setMenu(false, false); });

  /* services */
  $("svcList").innerHTML = SERVICES.map((s, i) => `
    <article class="svc ${s.layout} rv" id="${s.anchor}">
      <figure class="svc-media"><img src="${s.img}" width="${s.w}" height="${s.h}" loading="lazy" alt="${esc(s.alt)}" /></figure>
      <div class="svc-body">
        <p class="svc-n">${String(i + 1).padStart(2, "0")}</p>
        <h3>${esc(s.name)}</h3>
        <p class="svc-desc">${esc(s.line)}</p>
        <p class="svc-brand">${esc(s.brand)}</p>
        <div class="svc-actions">
          <button type="button" class="svc-add" data-add="${s.id}" aria-pressed="false">Add to enquiry</button>
          <a class="svc-ask" href="#book" data-ask="${s.id}">Ask about this →</a>
        </div>
      </div>
    </article>`).join("");
  $("svcChips").innerHTML = SERVICES.map((s) => `<button type="button" class="chip" data-chip="${s.id}" aria-pressed="false">${esc(s.name)}</button>`).join("");

  const picked = new Set();
  const setPicked = (id, on) => {
    on ? picked.add(id) : picked.delete(id);
    document.querySelectorAll(`[data-add="${id}"]`).forEach((b) => { b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ In your enquiry" : "Add to enquiry"; });
    document.querySelectorAll(`[data-chip="${id}"]`).forEach((b) => b.setAttribute("aria-pressed", on));
    $("svcCount").textContent = picked.size ? `${picked.size} selected` : "";
    updatePreview();
  };
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]"), chip = e.target.closest("[data-chip]"), ask = e.target.closest("[data-ask]");
    if (add) setPicked(add.dataset.add, !picked.has(add.dataset.add));
    if (chip) setPicked(chip.dataset.chip, !picked.has(chip.dataset.chip));
    if (ask) { setPicked(ask.dataset.ask, true); selectTab("event"); }
  });

  /* gallery */
  $("gallery").innerHTML = GALLERY.map((g) => `
    <figure class="g-item rv">
      <div class="g-frame"><img src="${g.img}" width="${g.w}" height="${g.h}" loading="lazy" alt="${esc(g.alt)}" /></div>
      <figcaption>${esc(g.cap)} <span>${esc(g.tag)}</span></figcaption>
    </figure>`).join("");
  $("creditList").textContent = (window.STICKZ_CREDITS || []).join(", ") + ".";

  /* tabs (arrow keys move between them) */
  const tabs = { event: $("tab-event"), studio: $("tab-studio") }, panels = { event: $("eventForm"), studio: $("studioForm") };
  let active = "event";
  function selectTab(key, focus = false) {
    active = key;
    Object.entries(tabs).forEach(([k, t]) => { const on = k === key; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; panels[k].hidden = !on; });
    if (focus) tabs[key].focus();
    updatePreview();
  }
  Object.entries(tabs).forEach(([k, t]) => {
    t.addEventListener("click", () => selectTab(k));
    t.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); selectTab(k === "event" ? "studio" : "event", true); } });
  });

  /* dates */
  const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmt = (d) => `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = iso(tomorrow);
  $("qDate").min = minDate;

  /* studio days */
  const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i + 1); return d; });
  let studioDay = null;
  $("days").innerHTML = days.map((d, i) => `<button type="button" class="day" role="radio" aria-checked="false" data-i="${i}" aria-label="${fmt(d)}"><small>${DAY[d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[d.getMonth()]}</small></button>`).join("");
  $("days").addEventListener("click", (e) => {
    const b = e.target.closest(".day"); if (!b) return;
    studioDay = days[+b.dataset.i];
    $("days").querySelectorAll(".day").forEach((x) => x.setAttribute("aria-checked", x === b));
    updatePreview();
  });

  /* messages */
  const val = (id) => $(id).value.trim();
  function eventText() {
    const lines = [`Hi ${BRAND} 👋 I'd like a quote for my event.`, ""];
    const svc = SERVICES.filter((s) => picked.has(s.id)).map((s) => `• ${s.name}`);
    if (svc.length) lines.push("Experiences:", ...svc, "");
    if (val("qType")) lines.push(`🎉 Event: ${val("qType")}`);
    if (val("qDate")) lines.push(`📅 Date: ${fmt(new Date(val("qDate") + "T12:00"))}`);
    if (val("qPlace")) lines.push(`📍 Venue: ${val("qPlace")}`);
    if (val("qGuests")) lines.push(`👥 Guests: ${val("qGuests")}`);
    if (val("qName")) lines.push(`🙋 Name: ${val("qName")}`);
    if (val("qNote")) lines.push("", `📝 ${val("qNote")}`);
    return lines.join("\n").trim();
  }
  function studioText() {
    const part = document.querySelector('input[name="part"]:checked'), shoot = document.querySelector('input[name="shoot"]:checked');
    const lines = [`Hi ${BRAND} 👋 I'd like to book the studio.`, ""];
    if (studioDay) lines.push(`📅 Day: ${fmt(studioDay)}`);
    if (part) lines.push(`🕑 ${part.value}`);
    if (shoot) lines.push(`🎬 Shoot: ${shoot.value}`);
    if (val("sName")) lines.push(`🙋 Name: ${val("sName")}`);
    if (studioDay) lines.push("", "Is it available?");
    return lines.join("\n").trim();
  }
  function updatePreview() { $("preview").textContent = active === "event" ? eventText() : studioText(); }
  ["qType", "qDate", "qPlace", "qGuests", "qName", "qNote", "sName"].forEach((id) => $(id).addEventListener("input", updatePreview));
  document.querySelectorAll('#studioForm input[type="radio"]').forEach((r) => r.addEventListener("change", updatePreview));

  const done = (sentId) => { const s = $(sentId); s.hidden = false; s.focus(); };
  $("eventForm").addEventListener("submit", (e) => {
    e.preventDefault(); $("qSent").hidden = true;
    const err = !picked.size ? "Choose at least one experience." : !val("qType") ? "Choose the type of event." : !val("qDate") ? "Add the date of your event."
      : val("qDate") < minDate ? "Pick a date from tomorrow onwards." : !val("qPlace") ? "Add the venue or area." : !val("qName") ? "Add your name so we know who to reply to." : "";
    $("qErr").textContent = err; if (err) return;
    openWA(eventText()); done("qSent");
  });
  $("studioForm").addEventListener("submit", (e) => {
    e.preventDefault(); $("sSent").hidden = true;
    const part = document.querySelector('input[name="part"]:checked'), shoot = document.querySelector('input[name="shoot"]:checked');
    const err = !studioDay ? "Pick a day for the studio." : !part ? "Pick morning, afternoon or evening." : !shoot ? "Tell us what the shoot is." : !val("sName") ? "Add your name so we know who to reply to." : "";
    $("sErr").textContent = err; if (err) return;
    openWA(studioText()); done("sSent");
  });
  updatePreview();

  /* gentle reveal: content is visible by default; it only settles into place */
  if (document.documentElement.classList.contains("motion") && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.1 });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  } else document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));

  $("year").textContent = new Date().getFullYear();
})();
