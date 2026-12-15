/* Builds the page from CONFIG (assets/js/config.js).
   You normally don't need to edit this file. */
(function () {
  const C = window.CONFIG || CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const initials = (name) => name.replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  /* ---- Basic text ---- */
  document.title = `${C.shortName} ${C.year} | ${C.venue}`;
  $("hero-edition").textContent = C.edition;
  $("hero-short").textContent = C.shortName;
  $("hero-year").textContent = C.year;
  $("hero-full").textContent = C.fullName;
  $("hero-dates").textContent = C.dates;
  $("hero-venue").textContent = C.venueShort;
  $("foot-year").textContent = C.year;
  $("foot-name").textContent = `${C.shortName}: ${C.fullName}`;
  $("foot-venue").textContent = C.venue;

  /*if (C.announcement) { const a = $("announcement"); a.textContent = C.announcement; a.hidden = false; }

  /* ---- Buttons ---- */
  const buttons = [
    [C.registrationLink, "Register", "btn-primary"],
    [C.abstractLink, "Submit abstract", "btn-ghost"],
    [C.brochureLink, "Download brochure", "btn-ghost"],
  ].filter(([href]) => href);
  const btnHtml = buttons.map(([href, label, cls]) => `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`).join("");
  $("reg-buttons").innerHTML = btnHtml;

  $("logos").innerHTML = (C.logos || []).map((l) => `<img src="${esc(l.src)}" alt="${esc(l.alt)}">`).join("");

  /* ---- About & topics ---- */
  $("about-text").innerHTML = C.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("topics-grid").innerHTML = C.topics.map((t) => `
    <div class="card"><div class="icon">${t.icon || ""}</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join("");

  /* ---- Dates ---- */
  $("dates-list").innerHTML = C.importantDates.map((d) => `
    <li class="${d.highlight ? "hl" : ""}"><span>${esc(d.label)}</span><span class="when">${esc(d.date)}</span></li>`).join("");

  /* ---- Speakers ---- */
  $("speakers-grid").innerHTML = C.speakers.length
    ? C.speakers.map((s) => `
      <div class="speaker">
        ${s.photo ? `<img class="avatar" src="${esc(s.photo)}" alt="${esc(s.name)}">` : `<div class="avatar">${esc(initials(s.name))}</div>`}
        <h3>${esc(s.name)}</h3><p>${esc(s.affiliation)}</p>
      </div>`).join("")
    : `<p class="placeholder">${esc(C.speakersNote)}</p>`;

  /* ---- Programme ---- */
  $("programme-content").innerHTML = C.programme.length
    ? C.programme.map((d) => `
      <div class="day"><h3>${esc(d.day)}</h3>
        <table class="sessions"><tbody>
          ${d.sessions.map((s) => `<tr><td>${esc(s.time)}</td><td>${esc(s.title)}${s.speaker ? `<span class="sp">${esc(s.speaker)}</span>` : ""}</td></tr>`).join("")}
        </tbody></table></div>`).join("")
    : `<p class="placeholder">${esc(C.programmeNote)}</p>`;

  /* ---- Registration ---- */
  $("reg-text").textContent = C.registrationText;
  $("fees-body").innerHTML = C.fees.map((f) => `<tr><td>${esc(f.category)}</td><td>${esc(f.fee)}</td></tr>`).join("");
  $("fee-note").textContent = C.feeNote;
  $("accommodation").textContent = C.accommodationText;

  /* ---- Committees ---- */
  const people = (list) => list.map((p) => `<li><strong>${esc(p.name)}</strong>${p.affiliation ? ` <span class="aff">— ${esc(p.affiliation)}</span>` : ""}</li>`).join("");
  $("soc").innerHTML = people(C.soc);
  $("loc").innerHTML = people(C.loc);

  /* ---- Venue ---- */
  $("venue-text").textContent = C.venueText;
  $("travel").innerHTML = C.travel.map((t) => `<dt>${esc(t.mode)}</dt><dd>${esc(t.text)}</dd>`).join("");
  $("map").src = C.mapEmbed;

  /* ---- Gallery ---- */
  if (C.gallery && C.gallery.length) {
    $("gallery").hidden = false;
    $("gallery-grid").innerHTML = C.gallery.map((src) => `<img src="${esc(src)}" alt="Conference photo" loading="lazy">`).join("");
  }

  /* ---- Contact ---- */
  $("contact-email").textContent = C.contactEmail;
  $("contact-email").href = `mailto:${C.contactEmail}`;
  $("contact-people").innerHTML = (C.contactPeople || []).map((p) => `
    <div><strong>${esc(p.name)}</strong><div class="role">${esc(p.role || "")}</div>${p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ""}</div>`).join("");

  /* ---- Countdown ---- */
  const target = new Date(C.startDate).getTime();
  const cd = $("countdown");
  function tick() {
    const diff = target - Date.now();
    if (isNaN(target)) { cd.hidden = true; return; }
    if (diff <= 0) { cd.innerHTML = `<div><strong>🚀</strong><span>Underway</span></div>`; return; }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    cd.innerHTML = [[d, "Days"], [h, "Hours"], [m, "Mins"], [s, "Secs"]].map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("");
  }
  tick(); setInterval(tick, 1000);

  /* ---- Mobile nav + active link ---- */
  const toggle = $("navToggle"), links = $("navLinks");
  toggle.addEventListener("click", () => { const o = links.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
  const sections = [...links.querySelectorAll("a")].map((a) => document.querySelector(a.getAttribute("href")));
  const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => s && obs.observe(s));

  /* ---- Starfield (with a slowly rotating "accretion disc" glow) ---- */
  const cv = $("stars"), ctx = cv.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [], W, H;
  function resize() {
    W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio;
    stars = Array.from({ length: Math.round((W * H) / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 * devicePixelRatio + .2, p: Math.random() * Math.PI * 2 }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      ctx.globalAlpha = .45 + .55 * Math.abs(Math.sin(s.p + t / 1400));
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(draw);
  }
  resize(); requestAnimationFrame(draw);
  window.addEventListener("resize", resize);
})();
