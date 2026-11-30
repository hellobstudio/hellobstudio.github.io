/* =========================================================
   APPOK – új app = egy új `new App({...})` a lista végén.
   Címke: topic ("edu"/"life") + subjects (tantárgykódok).
   Nem kell új HTML-fájl: az adatvédelmi oldal is ebből készül
   (privacy.html?app=<id>).
   ========================================================= */

/* Ha egy nyelv hiányzik, angolra, majd magyarra esik vissza */
const tr = (o, lang) => (o && (o[lang] || o.en || o.hu)) || "";

/* CÍMKÉK – témakör és tantárgy. Új tantárgy = egy új sor itt. */
const TOPICS = {
  edu:  { hu: "Oktatás",          de: "Bildung",         en: "Education" },
  life: { hu: "Oktatáson kívüli", de: "Alltag",          en: "Everyday life" }
};
const SUBJECTS = {
  nemet:       { hu: "Német",        de: "Deutsch",      en: "German" },
  angol:       { hu: "Angol",        de: "Englisch",     en: "English" },
  magyar:      { hu: "Magyar",       de: "Ungarisch",    en: "Hungarian" },
  matek:       { hu: "Matematika",   de: "Mathematik",   en: "Maths" },
  tortenelem:  { hu: "Történelem",   de: "Geschichte",   en: "History" },
  informatika: { hu: "Informatika",  de: "Informatik",   en: "IT" },
  altalanos:   { hu: "Tantárgyfüggetlen", de: "Fächerübergreifend", en: "Any subject" }
};

class App {
  constructor({ id, name, color, status, platform, topic = "life", subjects = [], play = "", image = "", appLang, desc, data }) {
    Object.assign(this, { id, name, color, status, platform, topic, subjects, play, image, appLang, desc, data });
  }

  /* Szűrés: topic = "all" | "edu" | "life", subject = "all" | tantárgykód */
  matches(topic, subject) {
    if (topic !== "all" && this.topic !== topic) return false;
    if (topic === "edu" && subject !== "all" && !this.subjects.includes(subject)) return false;
    return true;
  }

  /* Kártya az Appok fülön */
  card(lang, t) {
    const links = [
      this.play && `<a class="btn primary" href="${this.play}" rel="noopener">${t.play}</a>`,
      `<a class="btn" href="privacy.html?app=${this.id}&lang=${lang}">${t.privacy}</a>`
    ].filter(Boolean).join("");
    const pic = this.image
      ? `<img src="${this.image}" alt="${this.name}" loading="lazy">`
      : `<span aria-hidden="true">${this.name.charAt(0)}</span>`;
    return `
      <article class="app" style="--c:${this.color}">
        <div class="shot">${pic}</div>
        <div class="body">
          <p class="tags">
            <span class="status ${this.status}">${this.status === "live" ? t.live : t.dev}</span>
            <span class="tag">${tr(TOPICS[this.topic], lang)}</span>
            ${this.subjects.map(s => `<span class="tag">${tr(SUBJECTS[s], lang)}</span>`).join("")}
          </p>
          <h3>${this.name}</h3>
          <p>${tr(this.desc, lang)}</p>
          <p class="meta">${this.platform} · ${tr(this.appLang, lang)}</p>
          <div class="actions">${links}</div>
        </div>
      </article>`;
  }

  /* Adatvédelmi nyilatkozat – közös sablon + az app saját adatai */
  privacy(lang, t, site) {
    const d = this.data;
    const services = d.services.length
      ? `<h2>${t.pServices}</h2><ul>${d.services.map(s => `<li><b>${s.name}:</b> ${tr(s.text, lang)}</li>`).join("")}</ul>`
      : "";
    return `
      <h1>${this.name} – ${t.privacy}</h1>
      <p class="muted">${t.pUpdated}: ${d.updated}</p>
      <h2>${t.pController}</h2>
      <p>${site.name}, ${t.form}, ${site.address} · <a href="mailto:${site.email}">${site.email}</a></p>
      <h2>${t.pCollect}</h2>
      <p>${d.collects ? tr(d.collects, lang) : t.pNone}</p>
      <h2>${t.pDevice}</h2>
      <p>${tr(d.onDevice, lang)}</p>
      ${services}
      <h2>${t.pRights}</h2>
      <p>${t.pRightsText}</p>`;
  }
}

const APPS = [
  new App({
    id: "atalany-figyelo",
    name: "Átalány-figyelő",
    color: "#0b6e4f",
    status: "dev",
    platform: "Android",
    topic: "life",          // "edu" = Oktatás, "life" = Oktatáson kívüli
    subjects: [],           // csak "edu"-nál, pl. ["nemet"] – kódok fent a SUBJECTS-ben
    image: "",  // képernyőkép, pl. "assets/img/atalany.png"
    appLang: { hu: "magyar", de: "Ungarisch", en: "Hungarian" },
    desc: {
      hu: "Mennyit tegyél félre adóra, és mikor éred el a bevételi határt. Átalányadózóknak.",
      de: "Wie viel du für Steuern zurücklegen musst und wann du die Umsatzgrenze erreichst. Für ungarische Pauschalbesteuerte.",
      en: "How much to set aside for tax, and when you hit the revenue limit. For Hungarian flat-rate sole traders."
    },
    data: {
      updated: "[ÉÉÉÉ-HH-NN]",
      collects: null, // null = semmit nem gyűjt
      onDevice: {
        hu: "A bevételeid, beállításaid és a NAV technikai felhasználó adatai csak a telefonodon vannak (a belépési adatok a biztonságos kulcstárban). Az app törlésével törlődnek.",
        de: "Einnahmen, Einstellungen und die NAV-Zugangsdaten liegen nur auf deinem Handy (Zugangsdaten im sicheren Schlüsselspeicher). Sie werden mit der App gelöscht.",
        en: "Your income entries, settings and NAV credentials stay on your phone (credentials in the secure keystore). Uninstalling the app deletes them."
      },
      services: [
        { name: "NAV Online Számla", text: {
          hu: "Ha bekapcsolod, az app a telefonodról közvetlenül a NAV-tól kéri le a számláidat. Nem a NAV hivatalos appja.",
          de: "Wenn aktiviert, ruft die App deine Rechnungen direkt vom Handy beim ungarischen Finanzamt ab. Keine offizielle NAV-App.",
          en: "If enabled, the app fetches your invoices directly from the Hungarian tax authority. Not an official NAV app." } },
        { name: "Google Play", text: {
          hu: "A vásárlást a Google kezeli, a fizetési adataidat nem látom.",
          de: "Käufe wickelt Google ab; deine Zahlungsdaten sehe ich nicht.",
          en: "Google handles purchases; I never see your payment details." } }
      ]
    }
  })

  /* , new App({
    id: "nemet-szokartya",              // ebből lesz a link: privacy.html?app=nemet-szokartya
    name: "Német szókártya",
    color: "#b3123e",
    status: "live",
    platform: "Android",
    topic: "edu",
    subjects: ["nemet"],
    play: "https://play.google.com/store/apps/details?id=...",
    appLang: { hu: "német, magyar", de: "Deutsch, Ungarisch", en: "German, Hungarian" },
    desc: { hu: "...", de: "...", en: "..." },
    data: { updated: "2027-01-15", collects: null, onDevice: { hu: "...", de: "...", en: "..." }, services: [] }
  }) */
];
