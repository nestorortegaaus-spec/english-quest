/* 🩺 AUDITORÍA AUTOMÁTICA DE ZOKIO (dueño 12/12: "prevenir en vez de reaccionar").
   Corre cada 48 h desde una tarea programada de Claude. Uso:  node tools/audit/audit.js
   Levanta la app en un servidor local, la abre como un Pixel 7 con Playwright y revisa:
     1. Errores de JavaScript en cada pantalla y juego.
     2. Imágenes o archivos que dan 404.
     3. Peso de descarga y tiempo de cada pantalla y juego (marca lo pesado o lento).
     4. Palabras: dibujo del álbum que no existe, palabras sin dibujo ni emoji, la misma palabra en inglés con dos traducciones.
     5. Voz: rondas de juegos que no cortan la voz de la pregunta anterior (sayCut) y juegos nuevos que la auditoría no prueba.
     6. Dibujos del álbum nuevos o cambiados en las últimas 50 h: arma hojas de contacto (imagen + palabra) para revisarlas a ojo.
   Deja el informe en tools/audit/out/report.md (+ report.json y las hojas sheet_*.png). La carpeta out/ no se sube al repo. */
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');

const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(__dirname, 'out'), PORT = 8799;
fs.mkdirSync(OUT, { recursive: true });

/* límites: lo que pase de acá se marca */
const LIM = { startKB: 3500, screenKB: 1500, screenMs: 1500 /* con CPU 6x más lenta */, reqs: 120 };

/* pantallas y juegos que se prueban (unidad 0, nivel 1). Si aparece un start* nuevo que no está acá, se avisa. */
const SCREENS = ['openHome()', 'openIsland()', 'openShop()', 'openAlbum()', 'openAch()', 'openCerts()', 'openVoice()', 'openVitrina()',
  'openArcade()', 'openFoodShop()', 'openRingShop()', 'openDaily()', 'openChest()', 'openSleep()', 'openBreak()', 'openReview()'];
const GAMES = ['startLesson(0)', 'startAnimalQ(0,1)', 'startBackpack(0,1)', 'startListenCount(0,1)', 'startOddOne(0,1)', 'startBuildMonster(0,1)',
  'startQA(0,1)', 'startBingo(0,1)', 'startMissing(0,1)', 'startRhymes(0,1)', 'startSequence(0,1)', 'startDictation(0,1)', 'startOpposites(0,1)',
  'startSimon(0,1)', 'startChat(0,1)', 'startStore(0,1)', 'startSing(0,1)', 'startCross(0,1)', 'startSearch(0,1)', 'startRiddle(0,1)',
  'startCount(0,1)', 'startPhrase(0,1)', 'startSafari(0,1)', 'startPaint(0,1)', 'startSpeak(0,1)', 'startMemory(0,1)', 'startIsland(0,1)',
  'startSpell(0,1)', 'startBalloons(0,1)', 'startMonster(0,1)', 'startSort(0,1)', 'startTF(0,1)', 'startListen([0],1)', 'startBlaster(0,1)',
  'startLP()', 'startMaze()', 'startRun()', 'startKart()', 'startCB()', 'startBuggy()', 'startBricksArcade()'];
const NOT_GAMES = ['startGame', 'startRacer', 'startDance']; /* start* que no son juegos sueltos */

function server() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.webp': 'image/webp',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
  return http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html';
    const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(PORT);
}

(async () => {
  const R = { when: new Date().toISOString(), commit: cp.execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim(),
    errors: [], notFound: [], heavy: [], screens: [], words: {}, voice: [], uncovered: [], newArt: [] };
  const srv = server();
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices['Pixel 7'] }); const p = await ctx.newPage();
  let where = 'inicio', reqs = [];
  p.on('pageerror', e => R.errors.push(where + ': ' + e.message.slice(0, 160)));
  p.on('response', r => { reqs.push(r); if (r.status() === 404) R.notFound.push(where + ': ' + new URL(r.url()).pathname); });
  await p.addInitScript(() => { try { localStorage.setItem('islTip', 1); } catch (e) {} });
  async function weigh() { let kb = 0; const n = reqs.length; for (const r of reqs) { try { kb += (await r.body()).length; } catch (e) {} } reqs = []; return [n, Math.round(kb / 1024)]; }

  await p.goto(`http://localhost:${PORT}/?audit=${Date.now()}`); await p.waitForTimeout(5000);
  const st = await weigh(); R.screens.push({ c: 'ABRIR LA APP', reqs: st[0], kb: st[1], ms: '' });
  if (st[1] > LIM.startKB) R.heavy.push(`Abrir la app descarga ${st[1]} KB (límite ${LIM.startKB})`);
  await p.fill('input', 'Audit').catch(() => {}); await p.click('text=Start the adventure').catch(() => {}); await p.waitForTimeout(4000); await weigh();
  await p.evaluate(() => { S.gems = 99999; S.crys = 99; save(); document.querySelectorAll('.pk-ov').forEach(x => x.remove()); });

  /* ---------- 4 · palabras y dibujos ---------- */
  where = 'datos';
  const W = await p.evaluate(() => { var o = []; UNITS.forEach(function (U, ui) { U.w.forEach(function (w) { o.push({ u: U.n || ui, en: w.en, es: w.es, e: w.e || '', np: !!w.np, art: window.wArt ? wArt(w) : '' }); }); }); return o; });
  const by = {}; W.forEach(w => { const k = w.en.toLowerCase(); (by[k] = by[k] || new Set()).add((w.es || '').toLowerCase()); });
  const altOK = await p.evaluate(() => Object.keys(window.ART_ALT || {}));
  R.words = {
    total: W.length,
    artMissing: [...new Set(W.filter(w => w.art && !fs.existsSync).map(w => w.art))],
    noPic: W.filter(w => !w.art && !w.e && !w.np).map(w => w.en),
    noEs: W.filter(w => !w.es).map(w => w.en),
    twoMeanings: Object.entries(by).filter(([k, v]) => v.size > 1 && altOK.indexOf(k) < 0).map(([k, v]) => k + ' = ' + [...v].join(' / ')),
  };
  R.words.artMissing = [...new Set(W.filter(w => w.art).map(w => w.art))].filter(a => !fs.existsSync(path.join(ROOT, a)));

  /* ---------- 1-3 · pantallas y juegos ---------- */
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  for (const c of SCREENS.concat(GAMES)) {
    await p.evaluate(() => { try { if (GAME && GAME.on) exitGame(); } catch (e) {} document.querySelectorAll('.pk-ov,.isl-ov,.isl-room').forEach(x => x.remove()); show('s-path'); });
    await p.waitForTimeout(500); reqs = []; where = c;
    const ms = await p.evaluate(async c => { var t = performance.now(); try { (0, eval)(c); } catch (e) { return 'ERR ' + e.message.slice(0, 80); }
      await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); return Math.round(performance.now() - t); }, c);
    await p.waitForTimeout(2500); const w = await weigh();
    R.screens.push({ c, reqs: w[0], kb: w[1], ms });
    if (typeof ms === 'string') R.errors.push(c + ': ' + ms);
    else if (ms > LIM.screenMs) R.heavy.push(`${c} tarda ${ms} ms en aparecer con CPU lenta (límite ${LIM.screenMs})`);
    if (w[1] > LIM.screenKB) R.heavy.push(`${c} descarga ${w[1]} KB (límite ${LIM.screenKB})`);
    if (w[0] > LIM.reqs) R.heavy.push(`${c} hace ${w[0]} descargas (límite ${LIM.reqs})`);
  }
  const allStart = await p.evaluate(() => Object.keys(window).filter(k => /^start[A-Z]/.test(k) && typeof window[k] === 'function'));
  const tested = GAMES.map(g => g.split('(')[0]);
  R.uncovered = allStart.filter(k => tested.indexOf(k) < 0 && NOT_GAMES.indexOf(k) < 0);
  await b.close(); srv.close();

  /* ---------- 5 · voz: rondas sin sayCut ---------- */
  const files = fs.readdirSync(ROOT).filter(f => /\.(js|html)$/.test(f));
  const VOICE_OK = ['chat.js']; /* en la Charla la mascota termina su respuesta antes de la pregunta siguiente: no se corta a propósito */
  files.filter(f => VOICE_OK.indexOf(f) < 0).forEach(f => { const s = fs.readFileSync(path.join(ROOT, f), 'utf8'); const re = /function (round|next)\(\)\{ if\(!GAME\.on\)return;(?! sayCut\(\);)/g; let m;
    while ((m = re.exec(s))) R.voice.push(`${f}:${s.slice(0, m.index).split('\n').length} ${m[0]} → falta sayCut()`); });

  /* ---------- 6 · dibujos nuevos de las últimas 50 h ---------- */
  try {
    const ch = cp.execSync('git log --since="50 hours ago" --name-only --pretty=format: -- img/alb', { cwd: ROOT }).toString().split('\n').filter(x => /\.webp$/.test(x) && fs.existsSync(path.join(ROOT, x)));
    const uniq = [...new Set(ch)]; const wordOf = {}; W.forEach(w => { if (w.art) wordOf[w.art] = w; });
    R.newArt = uniq.map(f => ({ f, en: (wordOf[f] || {}).en || '(sin palabra)', es: (wordOf[f] || {}).es || '' }));
    if (R.newArt.length) {
      fs.writeFileSync(path.join(OUT, 'newart.json'), JSON.stringify(R.newArt));
      cp.execSync(`python3 "${path.join(__dirname, 'sheets.py')}" "${path.join(OUT, 'newart.json')}" "${OUT}"`, { cwd: ROOT, stdio: 'inherit' });
    }
  } catch (e) { R.newArt = [{ f: 'ERROR armando hojas: ' + e.message.slice(0, 100) }]; }

  /* ---------- informe ---------- */
  const L = []; const sec = (t, a, f) => { L.push(`\n## ${t} (${a.length})`); if (!a.length) L.push('✅ Nada'); else a.slice(0, 60).forEach(x => L.push('- ' + (f ? f(x) : x))); };
  L.push(`# 🩺 Auditoría Zokio · ${R.when.slice(0, 16).replace('T', ' ')} UTC · commit ${R.commit}`);
  sec('Errores de JavaScript', [...new Set(R.errors)]);
  sec('Archivos que no existen (404)', [...new Set(R.notFound)]);
  sec('Pantallas o juegos pesados o lentos', R.heavy);
  sec('Dibujo del álbum que no existe', R.words.artMissing);
  sec('Palabras sin dibujo ni emoji', R.words.noPic);
  sec('Palabras sin traducción', R.words.noEs);
  sec('Misma palabra en inglés con dos traducciones (el dibujo es de una sola)', R.words.twoMeanings);
  sec('Rondas que no cortan la voz anterior', R.voice);
  sec('Juegos que la auditoría no prueba (agregarlos a GAMES)', R.uncovered);
  sec('Dibujos nuevos o cambiados en 50 h (revisar a ojo las hojas sheet_*.png)', R.newArt, x => `${x.f} → ${x.en} (${x.es})`);
  L.push('\n## Medidas por pantalla (descargas · KB · ms con CPU 6x)');
  R.screens.forEach(s => L.push(`- ${s.c}: ${s.reqs} · ${s.kb} KB · ${s.ms}`));
  fs.writeFileSync(path.join(OUT, 'report.md'), L.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(R, null, 1));
  const bad = new Set(R.errors).size + new Set(R.notFound).size + R.heavy.length + R.words.artMissing.length + R.voice.length + R.uncovered.length;
  console.log(L.join('\n')); console.log(`\nRESUMEN: ${bad} problemas automáticos · ${R.newArt.length} dibujos nuevos para revisar a ojo`);
})().catch(e => { console.error(e); process.exit(1); });
