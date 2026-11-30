/* =========================================================
   SAJÁT ADATAID
   ========================================================= */
const SITE = {
  brand: "Monormatika",
  name: "[Teljes név]",
  email: "monormatika@gmail.com",
  phone: "[+36 30 123 4567]",
  address: "[Irsz. Település, Utca hsz.]",
  taxNumber: "[12345678-1-12]",
  euVat: "[HU12345678]",
  registry: "[EV nyilvántartási szám]",
  photo: "assets/img/portre.jpg"   // saját fotó; ha nincs, monogram jelenik meg
};

/* =========================================================
   SZÖVEGEK
   ========================================================= */
const T = {
  hu: {
    tabHome: "Kezdőlap", tabApps: "Alkalmazások", tabContact: "Kapcsolat",
    hero: "Kis appok tanuláshoz és a hétköznapokhoz.",
    lead: "Német nyelvtanár vagyok. Mellette olyan appokat fejlesztek, amiket magam is használok – az órán és a hétköznapokban.",
    seeApps: "Alkalmazásaim", writeMe: "Írj nekem",
    f1t: "Adat nem megy ki", f1: "Minden a telefonodon marad. Nincs szerver, nincs fiók.",
    f2t: "Nincs reklám", f2: "Nincs követés, nincs reklámprofil, nincs felesleges engedély.",
    f3t: "Tanári szemmel", f3: "AI-jal fejlesztve, de minden appot én tervezek, tesztelek és tartok karban.",
    fAll: "Mind", fAllSubj: "Minden tantárgy", fEmpty: "Ebben a kategóriában még nincs alkalmazás.", fLabel: "Szűrés", live: "Elérhető", dev: "Készül", play: "Google Play", privacy: "Adatvédelem",
    contactLead: "Kérdés, hibajelzés vagy ötlet? Írj magyarul, németül vagy angolul.",
    fName: "Név", fEmail: "E-mail-címed", fMsg: "Üzenet", fSend: "Üzenet küldése",
    fConsent: "Elfogadom, hogy a nevemet, e-mail-címemet és üzenetemet a válaszadáshoz kezeld.",
    fSubject: "Új üzenet a Monormatika oldalról",
    fThanks: "Köszönöm, megkaptam az üzenetedet. Hamarosan válaszolok.",
    legalTitle: "Impresszum",
    lName: "Név", lForm: "Forma", form: "egyéni vállalkozó", lAddress: "Székhely", lEmail: "E-mail", lPhone: "Telefon",
    lTax: "Adószám", lVat: "Közösségi adószám", lReg: "Nyilvántartási szám", lHost: "Tárhely",
    sitePrivacy: "A weboldal adatvédelme", back: "Vissza",
    pUpdated: "Hatályos", pController: "Adatkezelő", pCollect: "Milyen adatot gyűjt?",
    pNone: "Semmilyet. Nincs szerverem, nincs analitika, nincs reklám.",
    pDevice: "Mi marad a telefonodon?", pServices: "Külső szolgáltatások",
    pRights: "Jogaid", pRightsText: "Kérdéssel írj e-mailt. Panasz: NAIH (naih.hu) vagy a lakóhelyed adatvédelmi hatósága.",
    siteTitle: "A weboldal adatvédelme",
    siteBody: "<p>Nincs süti, analitika és külső betűtípus. A választott nyelv és betűméret csak a böngésződben tárolódik.</p><p><b>Kapcsolatfelvételi űrlap:</b> a beküldött nevet, e-mail-címet és üzenetet a FormSubmit (formsubmit.co) továbbítja az e-mail-fiókomba. Csak a válaszhoz használom, és legfeljebb 2 évig őrzöm.</p><p><b>Tárhely:</b> GitHub Pages; a GitHub biztonsági okból naplózhatja az IP-címet.</p><p>Panasz: NAIH (naih.hu).</p>",
    notFound: "Nincs ilyen app."
  },
  de: {
    tabHome: "Start", tabApps: "Apps", tabContact: "Kontakt",
    hero: "Kleine Apps fürs Lernen und den Alltag.",
    lead: "Ich bin Deutschlehrer in Ungarn und entwickle nebenbei Apps, die ich selbst benutze – im Unterricht und im Alltag.",
    seeApps: "Apps ansehen", writeMe: "Schreib mir",
    f1t: "Daten bleiben bei dir", f1: "Alles bleibt auf deinem Handy. Kein Server, kein Konto.",
    f2t: "Keine Werbung", f2: "Kein Tracking, keine Werbeprofile, keine unnötigen Berechtigungen.",
    f3t: "Mit Lehrerblick", f3: "Mit KI entwickelt, aber jede App plane, teste und pflege ich selbst.",
    fAll: "Alle", fAllSubj: "Alle Fächer", fEmpty: "In dieser Kategorie gibt es noch keine App.", fLabel: "Filter", live: "Verfügbar", dev: "In Arbeit", play: "Google Play", privacy: "Datenschutz",
    contactLead: "Frage, Fehler oder Idee? Schreib auf Deutsch, Ungarisch oder Englisch.",
    fName: "Name", fEmail: "Deine E-Mail", fMsg: "Nachricht", fSend: "Nachricht senden",
    fConsent: "Ich bin einverstanden, dass Name, E-Mail und Nachricht zur Beantwortung verarbeitet werden.",
    fSubject: "Neue Nachricht über Monormatika",
    fThanks: "Danke, deine Nachricht ist angekommen. Ich antworte bald.",
    legalTitle: "Impressum",
    lName: "Name", lForm: "Rechtsform", form: "Einzelunternehmer (Ungarn)", lAddress: "Anschrift", lEmail: "E-Mail", lPhone: "Telefon",
    lTax: "Steuernummer (HU)", lVat: "USt-IdNr.", lReg: "Registernummer", lHost: "Hosting",
    sitePrivacy: "Datenschutz der Website", back: "Zurück",
    pUpdated: "Stand", pController: "Verantwortlicher", pCollect: "Welche Daten werden erhoben?",
    pNone: "Keine. Kein Server, keine Analyse, keine Werbung.",
    pDevice: "Was bleibt auf deinem Handy?", pServices: "Externe Dienste",
    pRights: "Deine Rechte", pRightsText: "Fragen per E-Mail. Beschwerden: NAIH (naih.hu) oder die Datenschutzbehörde deines Landes.",
    siteTitle: "Datenschutz der Website",
    siteBody: "<p>Keine Cookies, keine Analyse, keine externen Schriften. Sprache und Schriftgröße werden nur in deinem Browser gespeichert.</p><p><b>Kontaktformular:</b> Name, E-Mail und Nachricht werden über FormSubmit (formsubmit.co) an mein Postfach weitergeleitet. Ich nutze sie nur zur Antwort und lösche sie spätestens nach 2 Jahren.</p><p><b>Hosting:</b> GitHub Pages; GitHub kann aus Sicherheitsgründen IP-Adressen protokollieren.</p><p>Beschwerden: NAIH (naih.hu) oder die Behörde deines Landes.</p>",
    notFound: "Diese App gibt es nicht."
  },
  en: {
    tabHome: "Home", tabApps: "Apps", tabContact: "Contact",
    hero: "Small apps for learning and everyday life.",
    lead: "I teach German in Hungary and build apps I use myself – in class and in everyday life.",
    seeApps: "See the apps", writeMe: "Write to me",
    f1t: "Your data stays put", f1: "Everything stays on your phone. No server, no account.",
    f2t: "No ads", f2: "No tracking, no ad profiles, no needless permissions.",
    f3t: "A teacher's eye", f3: "Built with AI, but I design, test and maintain every app myself.",
    fAll: "All", fAllSubj: "All subjects", fEmpty: "No apps in this category yet.", fLabel: "Filter", live: "Available", dev: "In progress", play: "Google Play", privacy: "Privacy",
    contactLead: "Question, bug or idea? Write in English, German or Hungarian.",
    fName: "Name", fEmail: "Your email", fMsg: "Message", fSend: "Send message",
    fConsent: "I agree that my name, email and message are used to reply to me.",
    fSubject: "New message from Monormatika",
    fThanks: "Thanks, your message arrived. I'll reply soon.",
    legalTitle: "Legal notice",
    lName: "Name", lForm: "Legal form", form: "sole trader (Hungary)", lAddress: "Address", lEmail: "Email", lPhone: "Phone",
    lTax: "Tax number (HU)", lVat: "EU VAT number", lReg: "Registration no.", lHost: "Hosting",
    sitePrivacy: "Website privacy", back: "Back",
    pUpdated: "Effective", pController: "Controller", pCollect: "What data is collected?",
    pNone: "None. No server, no analytics, no ads.",
    pDevice: "What stays on your phone?", pServices: "External services",
    pRights: "Your rights", pRightsText: "Questions by email. Complaints: NAIH (naih.hu) or your local data protection authority.",
    siteTitle: "Website privacy",
    siteBody: "<p>No cookies, analytics or external fonts. Your language and text size are stored only in your browser.</p><p><b>Contact form:</b> your name, email and message are forwarded to my inbox by FormSubmit (formsubmit.co). I use them only to reply and delete them within 2 years.</p><p><b>Hosting:</b> GitHub Pages; GitHub may log IP addresses for security.</p><p>Complaints: NAIH (naih.hu) or your local authority.</p>",
    notFound: "No such app."
  }
};

/* =========================================================
   MŰKÖDÉS
   ========================================================= */
const LANGS = ["hu", "de", "en"];
const SIZES = [100, 115, 135];
const store = {
  get: k => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
};
const params = new URLSearchParams(location.search);

function getLang() {
  const q = params.get("lang");
  if (LANGS.includes(q)) return q;
  if (LANGS.includes(store.get("lang"))) return store.get("lang");
  const nav = (navigator.language || "").slice(0, 2);
  return LANGS.includes(nav) ? nav : "en";
}

function setSize(i) {
  i = Math.max(0, Math.min(SIZES.length - 1, i));
  document.documentElement.style.fontSize = SIZES[i] + "%";
  store.set("size", i);
  document.querySelectorAll("[data-size]").forEach(b =>
    b.setAttribute("aria-pressed", String(Number(b.dataset.size) === i)));
}

/* ---------- Alkalmazások: szűrés címkék szerint ---------- */
const filter = { topic: "all", subject: "all" };

function renderApps(lang, t) {
  const list = document.getElementById("app-list");
  const box = document.getElementById("filters");
  if (!list) return;
  const chip = (kind, val, label, on, n) =>
    `<button type="button" data-f="${kind}" data-v="${val}" aria-pressed="${on}">${label}${n != null ? ` <small>${n}</small>` : ""}</button>`;
  const count = topic => APPS.filter(a => a.matches(topic, "all")).length;

  if (box) {
    let html = `<div class="chips" role="group" aria-label="${t.fLabel}">` +
      chip("topic", "all", t.fAll, filter.topic === "all", APPS.length) +
      Object.keys(TOPICS).map(k => chip("topic", k, tr(TOPICS[k], lang), filter.topic === k, count(k))).join("") +
      `</div>`;
    if (filter.topic === "edu") {
      const used = Object.keys(SUBJECTS).filter(s => APPS.some(a => a.topic === "edu" && a.subjects.includes(s)));
      if (used.length) html += `<div class="chips sub-chips" role="group">` +
        chip("subject", "all", t.fAllSubj, filter.subject === "all") +
        used.map(s => chip("subject", s, tr(SUBJECTS[s], lang), filter.subject === s,
          APPS.filter(a => a.matches("edu", s)).length)).join("") + `</div>`;
    }
    box.innerHTML = html;
  }
  const shown = APPS.filter(a => a.matches(filter.topic, filter.subject));
  list.innerHTML = shown.length
    ? shown.map(a => a.card(lang, t)).join("")
    : `<p class="empty">${t.fEmpty}</p>`;
}

function render(lang) {
  const t = T[lang];
  document.documentElement.lang = lang;
  store.set("lang", lang);

  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t[el.dataset.t] ?? ""; });
  document.querySelectorAll("[data-s]").forEach(el => { el.textContent = SITE[el.dataset.s] ?? ""; });
  document.querySelectorAll("[data-mail]").forEach(el => { el.href = "mailto:" + SITE.email; el.textContent = SITE.email; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll("a[data-keep]").forEach(a => {
    const u = new URL(a.getAttribute("href"), location.href);
    u.searchParams.set("lang", lang);
    a.href = u.pathname.split("/").pop() + u.search + u.hash;
  });

  renderApps(lang, t);

  const subject = document.querySelector("[name=_subject]");
  if (subject) subject.value = t.fSubject;

  const doc = document.getElementById("doc");
  if (doc) {
    const id = params.get("app");
    const app = APPS.find(a => a.id === id);
    if (!id) doc.innerHTML = `<h1>${t.siteTitle}</h1>${t.siteBody}<p>${SITE.name} · <a href="mailto:${SITE.email}">${SITE.email}</a></p>`;
    else doc.innerHTML = app ? app.privacy(lang, t, SITE) : `<h1>${t.notFound}</h1>`;
    document.title = doc.querySelector("h1").textContent + " – " + SITE.brand;
  } else {
    document.title = SITE.brand + " – " + t.hero;
  }
  showTab();
}

/* Fülek: #home, #apps, #contact */
function showTab() {
  const panels = document.querySelectorAll("[role=tabpanel]");
  if (!panels.length) return;
  const id = (location.hash || "#home").slice(1);
  const target = document.getElementById(id) ? id : "home";
  panels.forEach(p => { p.hidden = p.id !== target; });
  document.querySelectorAll("[role=tab]").forEach(tab =>
    tab.setAttribute("aria-selected", String(tab.getAttribute("href") === "#" + target)));
  window.scrollTo(0, 0);
}

/* Kapcsolati űrlap – FormSubmit küldi el e-mailben, válasz a feladónak megy */
function setupForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.action = "https://formsubmit.co/" + SITE.email;
  form.querySelector("[name=_next]").value = location.origin + location.pathname + "?sent=1#contact";
  form.addEventListener("submit", () => {
    form.querySelector("[name=_replyto]").value = form.querySelector("[name=email]").value;
  });
  if (params.get("sent")) document.getElementById("thanks").hidden = false;
}

/* Fotó: ha nincs feltöltve, monogram */
function setupPhoto() {
  const img = document.getElementById("photo");
  if (!img) return;
  img.src = SITE.photo;
  img.alt = SITE.name;
  img.addEventListener("error", () => img.closest(".frame").classList.add("empty"));
}

document.addEventListener("DOMContentLoaded", () => {
  let lang = getLang();
  document.querySelectorAll("[data-lang]").forEach(b =>
    b.addEventListener("click", () => { lang = b.dataset.lang; render(lang); }));
  document.querySelectorAll("[data-size]").forEach(b =>
    b.addEventListener("click", () => setSize(Number(b.dataset.size))));
  /* Fül-linkek: nem ugrik le az oldal, csak fület vált */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    history.pushState(null, "", a.getAttribute("href"));
    showTab();
  });
  window.addEventListener("popstate", showTab);
  /* Szűrőgombok */
  document.addEventListener("click", e => {
    const b = e.target.closest("button[data-f]");
    if (!b) return;
    filter[b.dataset.f] = b.dataset.v;
    if (b.dataset.f === "topic") filter.subject = "all";
    renderApps(lang, T[lang]);
  });
  setSize(Number(store.get("size") ?? 0));
  setupForm();
  setupPhoto();
  render(lang);
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  setTimeout(() => window.scrollTo(0, 0), 0);
});
