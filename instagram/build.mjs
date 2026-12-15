/* =====================================================================
   INSTAGRAM-PAKET · PMH Präzisionsmechanik Heyn GmbH
   ---------------------------------------------------------------------
   Profilbild, Highlight-Cover und die ersten Feed-Posts – im selben CI
   wie Karriereseite und Meta-Creatives.

     node instagram/build.mjs

   Benutzt ausschliesslich das gelieferte Material aus bilder/:
   _34A2425.JPG, _34A2508.JPG, logo.svg
   ===================================================================== */

import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { readFileSync, existsSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const TMP  = join(HERE, '.render.html');

/* CI – identisch mit index.html und creatives/build.mjs */
const CI = { brand:'#c8a12a', brandDark:'#ad8a1e', light:'#e6cf86',
             ink:'#1c1a01', inkDeep:'#121107', onBrand:'#1c1a01', soft:'#faf4de' };

const face = (fam,w,f) =>
  `@font-face{font-family:${fam};font-style:normal;font-weight:${w};font-display:block;`+
  `src:url(data:font/woff2;base64,${readFileSync(join(ROOT,'creatives','fonts',f)).toString('base64')}) format('woff2')}`;
const FONTS = [face('Barlow',500,'barlow-500.woff2'),face('Barlow',700,'barlow-700.woff2'),
  face('Barlow',800,'barlow-800.woff2'),face('Barlow',900,'barlow-900.woff2'),
  face('Inter',400,'inter-400.woff2'),face('Inter',600,'inter-600.woff2'),
  face('Inter',700,'inter-700.woff2')].join('\n');

const rel = p => existsSync(join(ROOT,p)) ? '../'+p.split('/').map(encodeURIComponent).join('/') : null;
const LOGO      = rel('bilder/logo.svg');
const WERKSTATT = rel('bilder/_34A2425.JPG');
const FUNKEN    = rel('bilder/_34A2508.JPG');
if (!LOGO || !WERKSTATT || !FUNKEN){ console.error('Bildmaterial fehlt.'); process.exit(1); }

/* Bildmarke: die ersten sechs Pfade der Original-SVG, unveraendert */
const MARKE = (readFileSync(join(ROOT,'bilder/logo.svg'),'utf8')
  .match(/<path class="cls-1"[^>]*\/>/g)||[]).slice(0,6).join('');

const kopf = `${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Inter,sans-serif;color:#fff;background:${CI.inkDeep};position:relative;overflow:hidden}`;

/* ---------------------------------------------------------------------
   FEED-POST mit Foto · 1080x1350
   Die dunkle Textflaeche laeuft bis zur Unterkante durch – sonst wirkt
   der untere Bildrand wie ein zweites, angeschnittenes Bild.
   Die Kernaussage sitzt in der mittigen Quadratzone, damit sie auch im
   1:1-Raster der Profiluebersicht vollstaendig zu sehen ist.
   --------------------------------------------------------------------- */
function postFoto({ foto, pos, zoom, flip, eyebrow, head, sub, chips }){
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${kopf}
html,body{width:1080px;height:1350px}
.bg{position:absolute;inset:0;background-image:url('${foto}');background-size:cover;
  background-position:${pos};transform:${flip?'scaleX(-1) ':''}scale(${zoom});transform-origin:center}
.grund{position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,17,7,.42) 0,rgba(18,17,7,.30) 22%,rgba(18,17,7,.30) 58%,rgba(18,17,7,.40) 100%)}
.frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:76px 78px 0}
.kopfschleier{position:absolute;left:0;right:0;top:0;height:260px;
  background:linear-gradient(180deg,rgba(14,13,5,.88) 0,rgba(14,13,5,.58) 50%,rgba(14,13,5,0) 100%)}
.logo{height:96px;width:auto;object-fit:contain;object-position:left;position:relative}
.mitte{margin-top:auto;position:relative;margin-left:-78px;margin-right:-78px;margin-bottom:0;
  padding:160px 78px 86px;
  background:linear-gradient(180deg,rgba(18,17,7,0) 0,rgba(18,17,7,.46) 66px,
    rgba(18,17,7,.85) 132px,rgba(18,17,7,.93) 178px,rgba(18,17,7,.94) 100%)}
.eyebrow{display:inline-flex;align-items:center;gap:12px;font-family:Barlow;font-weight:800;font-size:24px;
  letter-spacing:.09em;text-transform:uppercase;color:${CI.brand};margin-bottom:26px;
  background:rgba(14,13,5,.95);border:2px solid rgba(200,161,42,.42);padding:11px 22px 11px 18px;border-radius:999px}
.eyebrow .dot{width:12px;height:12px;border-radius:50%;background:${CI.brand};box-shadow:0 0 0 6px rgba(200,161,42,.26)}
h1{font-family:Barlow;font-weight:900;font-size:78px;line-height:1.05;letter-spacing:-.02em;text-shadow:0 4px 28px rgba(0,0,0,.5)}
h1 .akzent{color:${CI.brand}}
.sub{margin-top:24px;font-size:31px;line-height:1.45;color:#e8e5db;max-width:94%;text-shadow:0 2px 16px rgba(0,0,0,.55)}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.chip{font-family:Barlow;font-weight:700;font-size:25px;padding:12px 22px;border-radius:999px;
  background:rgba(200,161,42,.16);border:2px solid rgba(200,161,42,.58);color:${CI.soft}}
.kante{position:absolute;left:0;right:0;bottom:0;height:12px;background:${CI.brand}}
</style></head><body>
<div class="bg"></div><div class="grund"></div><div class="kopfschleier"></div>
<div class="frame"><img class="logo" src="${LOGO}" alt="" />
  <div class="mitte">
    ${eyebrow?`<div class="eyebrow"><span class="dot"></span>${eyebrow}</div>`:''}
    <h1>${head}</h1>
    ${sub?`<p class="sub">${sub}</p>`:''}
    ${chips?`<div class="chips">${chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div>`:''}
  </div></div>
<div class="kante"></div></body></html>`;
}

/* ---------------------------------------------------------------------
   FEED-POST rein typografisch · 1080x1350
   --------------------------------------------------------------------- */
function postText({ eyebrow, head, zeilen, punkte, fuss }){
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${kopf}
html,body{width:1080px;height:1350px}
body{background:${CI.ink}}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 78% 14%,rgba(200,161,42,.20) 0,rgba(200,161,42,0) 58%)}
.frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:88px 84px 92px}
.logo{height:92px;width:auto;object-fit:contain;object-position:left}
/* mittig statt unten angeheftet: im quadratischen Zuschnitt der
   Profiluebersicht wirkt ein unten klebender Block sonst kopflastig */
.mitte{margin-top:auto;margin-bottom:auto}
.eyebrow{display:inline-flex;align-items:center;gap:12px;font-family:Barlow;font-weight:800;font-size:24px;
  letter-spacing:.09em;text-transform:uppercase;color:${CI.brand};margin-bottom:30px}
.eyebrow .dot{width:12px;height:12px;border-radius:50%;background:${CI.brand};box-shadow:0 0 0 6px rgba(200,161,42,.26)}
h1{font-family:Barlow;font-weight:900;font-size:84px;line-height:1.04;letter-spacing:-.02em}
h1 .akzent{color:${CI.brand}}
.zeilen{list-style:none;margin-top:46px;display:grid;gap:26px}
.zeilen li{display:flex;align-items:flex-start;gap:24px;font-size:33px;font-weight:600;line-height:1.34}
/* feste Breite statt min-width: sonst fluchten die Zeilen nicht, weil
   "ISO 9001" breiter ist als "~30" */
.zeilen .num{font-family:Barlow;font-weight:900;font-size:33px;color:${CI.brand};flex:0 0 200px;width:200px}
/* Icon-Variante – CI-SVG statt Emoji, die sonst als flache Systemglyphe
   rendern und aus dem Raster fallen */
.zeilen .ic{flex:0 0 46px;width:46px;height:46px;margin-top:2px}
.zeilen .ic svg{width:46px;height:46px;stroke:${CI.brand};fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.fuss{margin-top:52px;font-family:Barlow;font-weight:700;font-size:26px;color:#b4b0a3;letter-spacing:.04em}
.kante{position:absolute;left:0;right:0;bottom:0;height:12px;background:${CI.brand}}
</style></head><body><div class="glow"></div>
<div class="frame"><img class="logo" src="${LOGO}" alt="" />
  <div class="mitte">
    ${eyebrow?`<div class="eyebrow"><span class="dot"></span>${eyebrow}</div>`:''}
    <h1>${head}</h1>
    ${zeilen?`<ul class="zeilen">${zeilen.map(z=>`<li><span class="num">${z[0]}</span><span>${z[1]}</span></li>`).join('')}</ul>`:''}
    ${punkte?`<ul class="zeilen">${punkte.map(z=>`<li><span class="ic"><svg viewBox="0 0 24 24">${z[0]}</svg></span><span>${z[1]}</span></li>`).join('')}</ul>`:''}
    ${fuss?`<div class="fuss">${fuss}</div>`:''}
  </div></div>
<div class="kante"></div></body></html>`;
}

/* ---------------------------------------------------------------------
   PROFILBILD 1080x1080 · Instagram beschneidet rund und zeigt es klein,
   deshalb nur die Bildmarke, nicht die ganze Wortmarke.
   --------------------------------------------------------------------- */
function profilbild(){
  return `<!doctype html><html><head><meta charset="utf-8"><style>${kopf}
html,body{width:1080px;height:1080px}
body{background:${CI.ink};display:grid;place-items:center}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 44%,rgba(200,161,42,.16) 0,rgba(200,161,42,0) 64%)}
/* viewBox ist die ausgemessene Bounding-Box der Bildmarke, quadratisch
   aufgezogen und zentriert. Ein geschaetzter Ausschnitt hatte sie rechts
   abgeschnitten – das aeussere <svg> beschneidet auf die viewBox. */
svg{width:580px;height:580px;fill:#fff;position:relative;display:block}
</style></head><body><div class="glow"></div>
<svg viewBox="40.97 179.31 204.53 204.53" xmlns="http://www.w3.org/2000/svg">${MARKE}</svg></body></html>`;
}

/* ---------------------------------------------------------------------
   HIGHLIGHT-COVER 1080x1920 · Instagram nimmt den mittigen Kreis,
   deshalb sitzt alles weit innen.
   --------------------------------------------------------------------- */
function highlight({ icon, wort }){
  return `<!doctype html><html><head><meta charset="utf-8"><style>${kopf}
html,body{width:1080px;height:1920px}
body{background:${CI.ink};display:grid;place-items:center}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(200,161,42,.17) 0,rgba(200,161,42,0) 42%)}
.in{position:relative;display:flex;flex-direction:column;align-items:center;gap:40px}
svg{width:230px;height:230px;stroke:${CI.brand};fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
b{font-family:Barlow;font-weight:800;font-size:62px;letter-spacing:.12em;text-transform:uppercase;color:${CI.soft}}
</style></head><body><div class="glow"></div>
<div class="in"><svg viewBox="0 0 24 24">${icon}</svg><b>${wort}</b></div></body></html>`;
}

const IC = {
  stellen:  '<path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M10 7V5h4v2"/><path d="M2 12h20"/>',
  werkstatt:'<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="1.8"/><path d="m16.5 14.5 4 4M14.8 17.2l1.9 3M18.8 12.6l3 1.1"/>',
  team:     '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>',
  bewerben: '<path d="M5 12h14M12 5l7 7-7 7"/>'
};

/* ---------------------------------------------------------------------
   Inhalte
   --------------------------------------------------------------------- */
const IC_UHR  = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 1.9"/>';
const IC_BAHN = '<rect x="5" y="3" width="14" height="13" rx="2.5"/><path d="M5 10h14M8.5 20l-1.5 2M15.5 20l1.5 2M8 16h.01M16 16h.01"/>';
const IC_RAD  = '<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="1.8"/><path d="m16.5 14.5 4 4M14.8 17.2l1.9 3M18.8 12.6l3 1.1"/>';

const POSTS = [
  ['post-1-vorstellung.png', 1080,1350, postFoto({
    foto:WERKSTATT, pos:'70% 42%', zoom:1.14, flip:false,
    eyebrow:'Pforzheim-Brötzingen',
    head:'Präzision aus<br><span class="akzent">Pforzheim. Seit 1970.</span>',
    sub:'Wir entwickeln und fertigen Spannsysteme – vom Einzelteil bis zur fertigen Baugruppe, alles im eigenen Haus.'
  })],
  ['post-2-leistung.png', 1080,1350, postFoto({
    foto:FUNKEN, pos:'58% 48%', zoom:1.20, flip:true,
    eyebrow:'Was wir machen',
    head:'Spann- und<br><span class="akzent">Schleiftechnik.</span>',
    sub:'Rundschleifen an CNC, Flachschleifen konventionell. Gefertigt im Hundertstelbereich.'
  })],
  ['post-3-zahlen.png', 1080,1350, postText({
    eyebrow:'Kurz vorgestellt',
    head:'Klein genug,<br>dass jeder<br><span class="akzent">jeden kennt.</span>',
    zeilen:[['1970','gegründet – und seitdem in Pforzheim'],
            ['ISO 9001','zertifizierte Qualität'],
            ['~30','Kolleginnen und Kollegen, kurze Wege']],
    fuss:'pmh-heyn.de'
  })],
  ['post-4-stelle-schleifer.png', 1080,1350, postFoto({
    foto:FUNKEN, pos:'36% 52%', zoom:1.34, flip:false,
    eyebrow:'Wir stellen ein',
    head:'Rund-/Flach-<br>schleifer<br><span class="akzent">(m/w/d)</span>',
    sub:'Mehrjährige Erfahrung an der Schleifmaschine vorausgesetzt.',
    chips:['Keine Schicht','S-Bahn vor der Tür','Unbefristet']
  })],
  ['post-5-stelle-montage.png', 1080,1350, postFoto({
    foto:WERKSTATT, pos:'30% 58%', zoom:1.70, flip:false,
    eyebrow:'Wir stellen ein',
    head:'Mitarbeiter<br>Montage<br><span class="akzent">(m/w/d)</span>',
    sub:'Sorgfalt zählt hier mehr als ein möglichst hoher Abschluss.',
    chips:['Keine Schicht','S-Bahn vor der Tür','Kein Meister nötig']
  })],
  ['post-6-benefits.png', 1080,1350, postText({
    eyebrow:'Arbeiten bei PMH',
    head:'Kein Schichtplan.<br><span class="akzent">Kein Auto nötig.</span>',
    punkte:[[IC_UHR,  'Tagdienst mit planbarem Feierabend'],
            [IC_BAHN, 'S-Bahn in der Nähe – Führerschein nicht erforderlich'],
            [IC_RAD,  'Gepflegter Maschinenpark, Zeit für sauberes Arbeiten']],
    fuss:'Offene Stellen: Link in der Bio'
  })]
];

const browser = await chromium.launch();
async function shot(markup,w,h,datei){
  writeFileSync(TMP,markup);
  const ctx = await browser.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
  const page = await ctx.newPage();
  await page.goto('file://'+TMP);
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(420);
  await page.screenshot({ path: join(HERE,datei) });
  await ctx.close();
  console.log('  '+datei);
}

console.log('Profil:');
await shot(profilbild(),1080,1080,'profilbild.png');
console.log('Highlight-Cover:');
for (const [k,wort] of [['stellen','Stellen'],['werkstatt','Werkstatt'],['team','Team'],['bewerben','Bewerben']])
  await shot(highlight({icon:IC[k],wort}),1080,1920,`highlight-${k}.png`);
console.log('Feed-Posts:');
for (const [datei,w,h,markup] of POSTS) await shot(markup,w,h,datei);

await browser.close();
rmSync(TMP,{force:true});
console.log('\nFertig.');
