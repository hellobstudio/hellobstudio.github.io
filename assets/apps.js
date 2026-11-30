/* =========================================================
   APPOK – új app = egy új `new App({...})` a lista végén.
   Nem kell új HTML-fájl: az adatvédelmi oldal is ebből készül
   (privacy.html?app=<id>).
   ========================================================= */

/* Ha egy nyelv hiányzik, angolra, majd magyarra esik vissza */
const tr = (o, lang) => (o && (o[lang] || o.en || o.hu)) || "";

class App {
  constructor({ id, name, color, status, platform, play = "", image = "", appLang, desc, data }) {
    Object.assign(this, { id, name, color, status, platform, play, image, appLang, desc, data });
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
          <p class="status ${this.status}">${this.status === "live" ? t.live : t.dev}</p>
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
    play: "https://play.google.com/store/apps/details?id=...",
    appLang: { hu: "német, magyar", de: "Deutsch, Ungarisch", en: "German, Hungarian" },
    desc: { hu: "...", de: "...", en: "..." },
    data: { updated: "2027-01-15", collects: null, onDevice: { hu: "...", de: "...", en: "..." }, services: [] }
  }) */
];
