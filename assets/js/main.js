/* Builds the page from CONFIG (assets/js/config.js).
   Every part is optional: if a section has been removed from
   index.html, that part is simply skipped, so removing a section
   never breaks the rest of the page.
   You normally don't need to edit this file. */
(function () {
  const C = window.CONFIG || CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const initials = (name) => String(name).replace(/^(Prof\.|Dr\.|Mr\.|Ms\.|Mrs\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const setText = (id, v) => { const el = $(id); if (el) el.textContent = v ?? ""; };
  const setHTML = (id, v) => { const el = $(id); if (el) el.innerHTML = v ?? ""; };

  /* ---- Basic text ---- */
  document.title = `${String(C.shortName).replace(/\n/g, " ")} ${C.year} | ${C.venue}`;
  // The menu-bar name (nav-brand) is taken from index.html as written.
  setText("hero-edition", C.edition);
  setText("hero-short", C.shortName);
  setText("hero-year", C.year);
  setText("hero-full", C.fullName);
  setText("hero-dates", C.dates);
  setText("hero-venue", C.venueShort);
  setText("organiser", C.organiser);
  setText("foot-year", C.year);
  setText("foot-name", `${String(C.shortName).replace(/\n/g, " ")}: ${String(C.fullName).replace(/\n/g, " ")}`);
  setText("foot-venue", C.venue);

  const ann = $("announcement");
  if (ann && C.announcement) { ann.textContent = C.announcement; ann.hidden = false; }

  /* ---- Buttons ---- */
  const buttons = [
    [C.registrationLink, "Register", "btn-primary"],
    [C.abstractLink, "Submit abstract", "btn-ghost"],
    [C.brochureLink, "Download brochure", "btn-ghost"],
  ].filter(([href]) => href);
  const btnHtml = buttons.map(([href, label, cls]) => `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`).join("");
  setHTML("hero-buttons", btnHtml);
  setHTML("reg-buttons", btnHtml);

  setHTML("logos", (C.logos || []).map((l) => `<img src="${esc(l.src)}" alt="${esc(l.alt)}">`).join(""));

  /* ---- About & topics ---- */
  setHTML("about-text", (C.about || []).map((p) => `<p>${esc(p)}</p>`).join(""));
  setHTML("topics-grid", (C.topics || []).map((t) => `
    <div class="card"><div class="icon">${t.icon || ""}</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join(""));

  /* ---- Dates ---- */
  setHTML("dates-list", (C.importantDates || []).map((d) => `
    <li class="${d.highlight ? "hl" : ""}"><span>${esc(d.label)}</span><span class="when">${esc(d.date)}</span></li>`).join(""));

  /* ---- Speakers (used on speakers.html, or the main page if present) ---- */
  const speakers = C.speakers || [];
  setHTML("speakers-grid", speakers.length
    ? speakers.map((s) => `
      <div class="speaker">
        ${s.photo ? `<img class="avatar" src="${esc(s.photo)}" alt="${esc(s.name)}">` : `<div class="avatar">${esc(initials(s.name))}</div>`}
        <h3>${esc(s.name)}</h3><p>${esc(s.affiliation)}</p>
      </div>`).join("")
    : `<p class="placeholder">${esc(C.speakersNote)}</p>`);

  /* ---- Programme (only if the section exists) ---- */
  const prog = C.programme || [];
  setHTML("programme-content", prog.length
    ? prog.map((d) => `
      <div class="day"><h3>${esc(d.day)}</h3>
        <table class="sessions"><tbody>
          ${d.sessions.map((s) => `<tr><td>${esc(s.time)}</td><td>${esc(s.title)}${s.speaker ? `<span class="sp">${esc(s.speaker)}</span>` : ""}</td></tr>`).join("")}
        </tbody></table></div>`).join("")
    : `<p class="placeholder">${esc(C.programmeNote)}</p>`);

  /* ---- Registration ---- */
  setText("reg-text", C.registrationText);
  setHTML("fees-body", (C.fees || []).map((f) => `<tr><td>${esc(f.category)}</td><td>${esc(f.fee)}</td></tr>`).join(""));
  setText("fee-note", C.feeNote);
  setText("accommodation", C.accommodationText);

  /* ---- Committees ---- */
  const people = (list) => (list || []).map((p) => `<li><strong>${esc(p.name)}</strong>${p.affiliation ? ` <span class="aff">— ${esc(p.affiliation)}</span>` : ""}</li>`).join("");
  setHTML("soc", people(C.soc));
  setHTML("loc", people(C.loc));

  /* ---- Venue ---- */
  setText("venue-text", C.venueText);
  setHTML("travel", (C.travel || []).map((t) => `<dt>${esc(t.mode)}</dt><dd>${esc(t.text)}</dd>`).join(""));
  const map = $("map");
  if (map && C.mapEmbed) map.src = C.mapEmbed;

  /* ---- Gallery ---- */
  if ($("gallery") && C.gallery && C.gallery.length) {
    $("gallery").hidden = false;
    setHTML("gallery-grid", C.gallery.map((src) => `<img src="${esc(src)}" alt="Conference photo" loading="lazy">`).join(""));
  }

  /* ---- Past meetings ---- */
  if ($("past-list")) {
    const past = (C.pastMeetings || []).map((m) => `
      <li><span class="ed">${m.link ? `<a href="${esc(m.link)}" target="_blank" rel="noopener">${esc(m.edition)}</a>` : esc(m.edition)}</span>
        <span class="yr">${esc(m.year)}</span><span class="host">${esc(m.host)}</span></li>`).join("");
    setHTML("past-list", past + `
      <li class="current"><span class="ed">${esc(C.shortName)}</span><span class="yr">${esc(C.year)}</span><span class="host">${esc(C.venue)}</span></li>`);
  }

  /* ---- Contact ---- */
  const mail = $("contact-email");
  if (mail && C.contactEmail) { mail.textContent = C.contactEmail; mail.href = `mailto:${C.contactEmail}`; }
  setHTML("contact-people", (C.contactPeople || []).map((p) => `
    <div><strong>${esc(p.name)}</strong><div class="role">${esc(p.role || "")}</div>${p.email ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>` : ""}</div>`).join(""));

  /* ---- Countdown ---- */
  const cd = $("countdown");
  if (cd) {
    const target = new Date(C.startDate).getTime();
    const tick = () => {
      if (isNaN(target)) { cd.hidden = true; return; }
      const diff = target - Date.now();
      if (diff <= 0) { cd.innerHTML = `<div><strong>🚀</strong><span>Underway</span></div>`; return; }
      const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
      cd.innerHTML = [[d, "Days"], [h, "Hours"], [m, "Mins"], [s, "Secs"]].map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("");
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---- Mobile menu + highlight the current section in the menu ---- */
  const toggle = $("navToggle"), links = $("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => { const o = links.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
    const inPage = [...links.querySelectorAll('a[href^="#"]')];
    const targets = inPage.map((a) => { try { return document.querySelector(a.getAttribute("href")); } catch (e) { return null; } });
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) inPage.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      }), { rootMargin: "-45% 0px -50% 0px" });
      targets.forEach((t) => t && obs.observe(t));
    }
  }

  /* ---- Starfield ---- */
  const cv = $("stars");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [], W, H;
    const resize = () => {
      W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio;
      stars = Array.from({ length: Math.round((W * H) / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 * devicePixelRatio + .2, p: Math.random() * Math.PI * 2 }));
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        ctx.globalAlpha = .45 + .55 * Math.abs(Math.sin(s.p + t / 1400));
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) requestAnimationFrame(draw);
    };
    resize(); requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
  }
})();
