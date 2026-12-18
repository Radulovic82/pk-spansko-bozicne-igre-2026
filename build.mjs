// Generates index.html from the raw results. Run: node build.mjs
// Points: in every game the worst result gets 1 point, the best N points (N = swimmers in the group).
// Overall = sum of the three games; equal totals share a place.
import { writeFileSync } from "node:fs";

const SITE = "https://radulovic82.github.io/pk-spansko-bozicne-igre-2026/";

// ---------- Raw data ----------
const PR = { Saša: 45, Nives: 49, Ivana: 48, Marina: 46, Filip: 35, Bernarda: 46, Josip: 37 };

// 3×50 crawl splits in seconds. Bernarda swam only two; her third counts as the average of the first two.
const kiselihRaw = {
  Marina: [44.54, 49.07, 52.82],
  Saša: [45.71, 50.5, 53.3],
  Filip: [36.7, 38.7, 41.4],
  Nives: [52.4, 56, 59],
  Bernarda: [49.2, 56.7, null],
  Ivana: [53.5, 55.6, 63],
  Josip: [38.4, 47.14, 60],
};

// Streamline elimination (B): order of elimination, first out first.
const streamlineB = ["Nives", "Ivana", "Josip", "Bernarda", "Marina", "Filip", "Saša"];

// 25 backstroke with a cup: time in s and number of cup drops (+5 s each).
const backRaw = {
  Ivana: [21.5, 0],
  Bernarda: [29.3, 0],
  Marina: [28.5, 1],
  Filip: [35.3, 0],
  Josip: [41.7, 0],
  Nives: [38, 2],
  Saša: [41.6, 2],
};

// A group: final points per game as recorded.
const aGames = [
  { id: "a-lovac", name: "Catch me if you can", rules: "Lovac je iz B grupe, plivač iz A grupe bježi. Kreću s različitih krajeva bazena i mjeri se vrijeme do ulova ili prestizanja. Lovca za svakog plivača bira trener. Tko najduže izdrži, dobiva najviše bodova.", points: { Franjo: 3, Kimi: 2, Ivan: 1 } },
  { id: "a-streamline", name: "Streamline eliminacija na prsima", rules: "Koliko plivača, toliko rundi. Svaka runda eliminira jednog plivača s najkraćim streamlineom. Bodovi prema broju rundi koje tko izdrži.", points: { Franjo: 3, Ivan: 2, Kimi: 1 } },
  { id: "a-kraul", name: "25 kraul, brzina i tehnika", rules: "Zbrajaju se sekunde za 25 m i broj zaveslaja. Žene i plivači stariji od 45 godina imaju 3 sekunde prednosti. Najmanji zbroj pobjeđuje.", points: { Franjo: 3, Ivan: 2, Kimi: 1 } },
];

// ---------- Calculations ----------
const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;

const kiselih = Object.entries(kiselihRaw).map(([name, s]) => {
  const swum = s.filter((x) => x != null);
  const splits = s.map((x) => (x == null ? avg(swum) : x));
  const mean = avg(splits);
  return { name, splits: s, mean, pr: PR[name], pct: (mean / PR[name] - 1) * 100 };
});
// lower % is better
assignPoints(kiselih, (a, b) => a.pct - b.pct);

const streamline = streamlineB.map((name, i) => ({ name, out: i + 1, last: i === streamlineB.length - 1 }));
assignPoints(streamline, (a, b) => b.out - a.out);

const back = Object.entries(backRaw).map(([name, [time, drops]]) => ({ name, time, drops, total: time + drops * 5 }));
assignPoints(back, (a, b) => a.total - b.total);

function assignPoints(rows, better) {
  rows.sort(better);
  rows.forEach((r, i) => (r.points = rows.length - i));
}

const bGames = [
  { id: "kiselih", name: "Kiselih 3×50", rows: kiselih },
  { id: "streamline", name: "Streamline eliminacija", rows: streamline },
  { id: "ledno", name: "25 leđno s čašom", rows: back },
];

function standings(names, games) {
  const rows = names.map((name) => {
    const per = games.map((g) => (g.rows ? g.rows.find((r) => r.name === name).points : g.points[name]));
    return { name, per, total: per.reduce((s, x) => s + x, 0) };
  });
  rows.sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, "hr"));
  rows.forEach((r) => (r.place = 1 + rows.filter((o) => o.total > r.total).length));
  return rows;
}

const overallB = standings(Object.keys(PR), bGames);
const overallA = standings(["Franjo", "Ivan", "Kimi"], aGames);

// Sanity checks against the agreed results.
const expect = { Marina: 17, Filip: 15, Saša: 14, Bernarda: 13, Ivana: 11, Nives: 7, Josip: 7, Franjo: 9, Ivan: 5, Kimi: 4 };
for (const r of [...overallB, ...overallA]) {
  if (expect[r.name] !== r.total) throw new Error(`Total mismatch for ${r.name}: ${r.total} vs ${expect[r.name]}`);
}

// ---------- Formatting ----------
const nf = (d) => new Intl.NumberFormat("hr-HR", { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtTime = (t) => {
  if (t == null) return "–";
  if (t >= 60) {
    const m = Math.floor(t / 60);
    const s = t - m * 60;
    return `${m}:${nf(2).format(s).padStart(5, "0")}`;
  }
  return nf(2).format(t);
};
const fmtPct = (p) => `+${nf(1).format(p)} %`;
const bod = (n) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? "bod" : d >= 2 && d <= 4 && (h < 12 || h > 14) ? "boda" : "bodova"; };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const slug = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ---------- Pool (overall standings) ----------
function pool(rows, games, max, label, id) {
  const lanes = rows
    .map((r, i) => {
      const medal = r.place <= 3 ? ` medal-${r.place}` : "";
      const per = r.per.map((p, gi) => `<span title="${esc(games[gi].name)}">${p}</span>`).join('<span class="plus" aria-hidden="true">+</span>');
      return `
      <li class="lane${medal}" data-swimmer="${slug(r.name)}" style="--p:${(r.total / max).toFixed(4)};--i:${i}">
        <span class="place" aria-label="${r.place}. mjesto">${r.place}.</span>
        <span class="who">
          <span class="name">${esc(r.name)}</span>
          <span class="per" aria-label="Bodovi po igrama: ${r.per.join(", ")}">${per}</span>
        </span>
        <span class="total"><b>${r.total}</b> <small>${bod(r.total)}</small></span>
        <span class="track" aria-hidden="true"><span class="swim"><span class="cap"></span></span></span>
      </li>`;
    })
    .join("");
  return `
    <section class="pool-wrap" id="${id}" aria-labelledby="${id}-h">
      <div class="pool-head">
        <h2 id="${id}-h">${label}</h2>
        <p>Ukupni poredak · najviše ${max} ${bod(max)}</p>
      </div>
      <ol class="pool" role="list">${lanes}
      </ol>
    </section>`;
}

// ---------- Game tables ----------
function gameB(g) {
  const cfg = {
    kiselih: {
      rules: "Svaki plivač pliva 3×50 kraul s 15 sekundi pauze. Vremena se zbrajaju, dijele s 3 i s njegovim najbržim vremenom na 50 kraul. Najmanji postotak dobiva najviše bodova.",
      head: ["PR 50", "1. 50", "2. 50", "3. 50", "Prosjek", "Iznad PR-a"],
      cells: (r) => [fmtTime(r.pr), ...r.splits.map(fmtTime), fmtTime(r.mean), fmtPct(r.pct)],
      key: (r) => fmtPct(r.pct),
      detail: (r) => `<dl><div><dt>PR 50 kraul</dt><dd>${fmtTime(r.pr)}</dd></div><div><dt>Dionice</dt><dd>${r.splits.map(fmtTime).join(" · ")}</dd></div><div><dt>Prosjek</dt><dd>${fmtTime(r.mean)}</dd></div></dl>`,
    },
    streamline: {
      rules: "Koliko plivača, toliko rundi. Streamline se izvodi nakon odraza sa starta, bez dodatnih pokreta nogama ili rukama. Svaka runda eliminira jednog plivača s najkraćim streamlineom. Bodovi prema broju rundi koje tko izdrži.",
      head: ["Ispadanje"],
      cells: (r) => [r.last ? "do kraja" : `${r.out}. runda`],
      key: (r) => (r.last ? "do kraja" : `${r.out}. runda`),
      detail: null,
    },
    ledno: {
      rules: "Pliva se 25 m leđno s čašom na glavi. Svaki pad čaše dodaje 5 sekundi. Najkraće ukupno vrijeme dobiva najviše bodova.",
      head: ["Vrijeme", "Padovi čaše", "Ukupno"],
      cells: (r) => [fmtTime(r.time), r.drops ? `${r.drops} (+${r.drops * 5} s)` : "0", fmtTime(r.total)],
      key: (r) => `${fmtTime(r.total)} s`,
      detail: (r) => `<dl><div><dt>Vrijeme</dt><dd>${fmtTime(r.time)} s</dd></div><div><dt>Padovi čaše</dt><dd>${r.drops ? `${r.drops} × 5 s = +${r.drops * 5} s` : "nijedan"}</dd></div></dl>`,
    },
  }[g.id];
  return gameBlock(g.id, g.name, cfg.rules, g.rows, cfg);
}

function gameA(g) {
  const rows = Object.entries(g.points)
    .map(([name, points]) => ({ name, points }))
    .sort((a, b) => b.points - a.points);
  return gameBlock(g.id, g.name, g.rules, rows, { head: [], cells: () => [], key: () => "", detail: null });
}

function gameBlock(id, name, rules, rows, cfg) {
  const table = `
        <table class="results">
          <thead><tr><th scope="col">#</th><th scope="col">Ime</th>${cfg.head.map((h) => `<th scope="col" class="num">${h}</th>`).join("")}<th scope="col" class="num">Bodovi</th></tr></thead>
          <tbody>${rows
            .map(
              (r, i) =>
                `<tr data-swimmer="${slug(r.name)}"${i < 3 ? ` class="medal-${i + 1}"` : ""}><td class="pl">${i + 1}.</td><th scope="row">${esc(r.name)}</th>${cfg
                  .cells(r)
                  .map((c) => `<td class="num">${c}</td>`)
                  .join("")}<td class="num pts"><span>${r.points}</span></td></tr>`
            )
            .join("")}
          </tbody>
        </table>`;
  const list = `
        <ol class="rows" role="list">${rows
          .map((r, i) => {
            const summary = `<span class="pl">${i + 1}.</span><span class="nm">${esc(r.name)}</span><span class="key">${cfg.key(r)}</span><span class="pts">${r.points}</span>`;
            return cfg.detail
              ? `<li data-swimmer="${slug(r.name)}"${i < 3 ? ` class="medal-${i + 1}"` : ""}><details><summary>${summary}<svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>${cfg.detail(r)}</details></li>`
              : `<li data-swimmer="${slug(r.name)}"${i < 3 ? ` class="medal-${i + 1}"` : ""}><div class="summary">${summary}</div></li>`;
          })
          .join("")}
        </ol>`;
  return `
      <article class="game" id="${id}" aria-labelledby="${id}-h">
        <h4 id="${id}-h">${esc(name)}</h4>
        <p class="rules">${rules}</p>${cfg.head.length ? table + list : list}
      </article>`;
}

// ---------- Page ----------
const allNames = [...overallB.map((r) => r.name), ...overallA.map((r) => r.name)];

const html = `<!doctype html>
<html lang="hr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Božićne igre 2026. · Plivački klub Špansko</title>
<meta name="description" content="Rezultati Božićnih igara Plivačkog kluba Špansko, 18. prosinca 2026.: ukupni poredak B i A grupe i bodovi po igrama.">
<meta name="theme-color" content="#1572B4">
<meta property="og:type" content="website">
<meta property="og:title" content="Božićne igre 2026. · PK Špansko">
<meta property="og:description" content="Ukupni poredak i rezultati svih igara, 18. prosinca 2026.">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${SITE}assets/og.png">
<meta property="og:locale" content="hr_HR">
<link rel="icon" href="assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#sadrzaj">Preskoči na rezultate</a>
<header class="deck">
  <a class="logo" href="https://pks.hr/" aria-label="Plivački klub Špansko, pks.hr"><img src="assets/pks-logo.png" alt="Plivački klub Špansko" width="300" height="260"></a>
  <p class="when"><time datetime="2026-12-18">petak, 18. prosinca 2026.</time></p>
</header>

<main id="sadrzaj">
  <div class="water">
    <div class="intro">
      <h1>Božićne igre 2026.</h1>
      <p class="lede">Jutarnji trening pretvorili smo u tri igre po grupi. Tko je doplivao najdalje?</p>
    </div>

    <div class="nav-row">
    <nav class="groups" aria-label="Grupe">
      <a href="#b-grupa">B grupa</a><a href="#a-grupa">A grupa</a><a href="#igre">Igre</a>
    </nav>

    <div class="finder" role="group" aria-labelledby="finder-l">
      <p id="finder-l">Pronađi se</p>
      <div class="chips">${allNames.map((n) => `<button type="button" class="chip" data-swimmer="${slug(n)}" aria-pressed="false">${esc(n)}</button>`).join("")}</div>
    </div>
    </div>
${pool(overallB, bGames, 21, "B grupa", "b-grupa")}
${pool(overallA, aGames, 9, "A grupa", "a-grupa")}
  </div>

  <section class="games" id="igre" aria-labelledby="igre-h">
    <h2 id="igre-h">Igre</h2>
    <p class="scoring">U svakoj igri najlošiji rezultat dobiva 1 bod, a svaki bolji bod više. U B grupi pobjednik igre dobiva 7 bodova, u A grupi 3. Ukupni poredak zbroj je bodova iz sve tri igre, a jednak zbroj dijeli mjesto.</p>
    <div class="group-games">
      <h3 class="gg-title">B grupa</h3>
      ${bGames.map(gameB).join("")}
    </div>
    <div class="group-games">
      <h3 class="gg-title">A grupa</h3>
      ${aGames.map(gameA).join("")}
    </div>
  </section>
</main>

<footer class="foot">
  <img src="assets/pks-logo-white.png" alt="" width="150" height="101">
  <p class="wish">Sretan Božić i puno brzih metara u 2027.!</p>
  <p><a href="https://pks.hr/">Plivački klub Špansko</a> · <a href="https://www.instagram.com/pk_spansko/">Instagram</a></p>
</footer>
<script src="app.js" defer></script>
</body>
</html>
`;

writeFileSync(new URL("./index.html", import.meta.url), html);
console.log("index.html written");
console.log("B:", overallB.map((r) => `${r.place}. ${r.name} ${r.total} (${r.per.join("+")})`).join(" | "));
console.log("A:", overallA.map((r) => `${r.place}. ${r.name} ${r.total} (${r.per.join("+")})`).join(" | "));
console.log("Kiselih:", kiselih.map((r) => `${r.name} ${r.mean.toFixed(2)} ${r.pct.toFixed(2)}% ${r.points}`).join(" | "));
