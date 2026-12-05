const RELEASE = "https://github.com/dimario2040-afk/catcore-legacy/releases/download/v2levels/MeowOp_2Levels.zip";
const SHA = "01a401d22bfc62f9d077e5ae76572bf1720758325c291cea9f7aaedfe981112b";

const CATCORE_RELEASE = "https://github.com/dimario2040-afk/catcore-legacy/releases/download/v0.45/KET_KOR_Portable.zip";
const CATCORE_SHA = "042eb72470a8ede71291c757032e6b6c49ad7d0e097f4d65b7874e8c8f2e5938";
const WEB_ORIGIN = "https://dimario2040-afk.github.io/catcore-web";

const page = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>КЭТ КОР · 2 УРОВНЯ · frozen build</title>
<meta name="description" content="Замороженная двухуровневая Windows-сборка CATCORE / MeowOp: склад и сад. Скачать ZIP.">
<style>
  :root{--bg:#08090b;--ink:#e9e6dc;--dim:#8b8b84;--red:#ff2f24;--amber:#ffd06a;--line:#25262b}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:"Courier New",monospace;
       background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
                        linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
       background-size:32px 32px}
  .wrap{max-width:980px;margin:0 auto;padding:48px 22px 80px}
  .kicker{color:var(--red);letter-spacing:.22em;font-size:12px;text-transform:uppercase}
  h1{font-size:clamp(46px,10vw,112px);line-height:.86;margin:12px 0 8px;letter-spacing:-.04em}
  h1 span{color:var(--red)}
  .sub{color:var(--dim);font-size:15px;max-width:680px;line-height:1.55}
  .bar{display:flex;gap:10px;flex-wrap:wrap;margin:30px 0}
  .tag{border:1px solid var(--line);padding:7px 11px;color:var(--dim);font-size:12px}
  .tag b{color:var(--ink)}
  .card{border:1px solid var(--line);background:rgba(0,0,0,.42);padding:22px;margin-top:24px}
  .row{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  .btn{display:inline-block;background:var(--red);color:#fff;text-decoration:none;
       font-weight:bold;letter-spacing:.06em;padding:16px 24px;border:2px solid var(--red)}
  .btn:hover{background:#fff;color:#000;border-color:#fff}
  .btn.alt{background:transparent;color:var(--amber);border-color:var(--amber)}
  .btn.alt:hover{background:var(--amber);color:#000}
  h2{font-size:15px;letter-spacing:.16em;color:var(--amber);text-transform:uppercase;margin:0 0 12px}
  ul{margin:0;padding-left:20px;color:var(--dim);line-height:1.65;font-size:14px}
  code{color:var(--amber);font-size:12px;word-break:break-all}
  .small{font-size:12px;color:var(--dim);line-height:1.6}
  .warn{border-left:3px solid var(--amber);padding-left:14px;margin-top:16px}
  footer{margin-top:42px;color:#555;font-size:11px}
  a{color:var(--amber)}
</style>
</head>
<body>
<div class="wrap">
  <div class="kicker">CATCORE ARCHIVE / LEGACY DROP</div>
  <h1>КЭТ <span>КОР</span><br>2 УРОВНЯ</h1>
  <p class="sub">Замороженная двухуровневая сборка до перехода на четыре карты.
  Склад «Косточка» и ночной сад «Вишнёвый». Сохранена как есть — для истории,
  сравнения и тех, кто хочет вернуться в старую версию.</p>

  <div class="bar">
    <div class="tag"><b>Windows x64</b></div>
    <div class="tag"><b>39 МБ</b> ZIP</div>
    <div class="tag"><b>2 карты</b></div>
    <div class="tag"><b>FROZEN</b> 05.12.2026</div>
  </div>

  <div class="card">
    <div class="row">
      <div>
        <h2>Скачать сборку</h2>
        <div class="small">Распаковать ZIP целиком и запустить <code>MeowOp.exe</code>.<br>
        Это старая версия: она больше не обновляется.</div>
      </div>
      <a class="btn" href="/pro/download">СКАЧАТЬ ZIP</a>
    </div>
    <p class="small" style="margin-top:16px">SHA-256: <code>${SHA}</code></p>
  </div>

  <div class="card">
    <h2>Что внутри</h2>
    <ul>
      <li><b>Склад «Косточка»</b> — мыши, крысы, псы, кэтвок и коробки.</li>
      <li><b>Сад «Вишнёвый»</b> — фонтан, сарай, старая вишня, куницы и белки.</li>
      <li>Ручные лапы, FERAL-комбо, «Кровавый вой», кровь и рыбки.</li>
      <li>Геймпады Xbox / PlayStation / Switch, меню и пауза.</li>
      <li>Дом: постоянные апгрейды, ачивки и рекорды.</li>
    </ul>
    <div class="warn small">Версия не разрабатывается параллельно с новой CATCORE.
    Новые карты, эвакуация, безопасные зоны и музыка — только в актуальной сборке.</div>
  </div>

  <div class="card">
    <h2>Управление</h2>
    <ul>
      <li><b>WASD</b> — бег, <b>Shift</b> — спринт, <b>Space</b> — прыжок / двойной / рывок у стены.</li>
      <li><b>ЛКМ</b> — лёгкий удар, <b>ПКМ</b> — тяжёлый, <b>Q</b> — «Кровавый вой».</li>
      <li><b>R</b> — зализывание ран, <b>F</b> — фонарь, <b>E</b> — подобрать, <b>P/Esc</b> — пауза.</li>
      <li>Лазание: вперёд + прыжок у ствола/коробки; <b>W/S</b> — вверх/вниз.</li>
      <li>Геймпад: <b>A/Крест</b> — прыжок, <b>X/Квадрат</b> — лёгкий, <b>Y/Треугольник</b> — тяжёлый, <b>R3</b> — вой.</li>
    </ul>
  </div>

  <p class="small" style="margin-top:22px">
    Прямая ссылка на GitHub-релиз:
    <a href="${RELEASE}">MeowOp_2Levels.zip</a>
  </p>

  <footer>CATCORE / MeowOp · frozen legacy build · admatic.pro/pro</footer>
</div>
</body>
</html>`;

const catcorePage = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>КЭТ КОР — играть онлайн</title>
<meta name="description" content="КЭТ КОР: играть в браузере с геймпадом. Ручные лапы, Rage, эвакуация после 8 волн.">
<style>
  :root{--bg:#07080a;--ink:#ece8dc;--dim:#8d8d84;--lime:#b5ff22;--mag:#ff2a9d;--amber:#ffd05a;--line:#26272d}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:"Courier New",monospace;
       background-image:linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),
                        linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px);
       background-size:32px 32px}
  .wrap{max-width:1000px;margin:0 auto;padding:48px 22px 80px}
  .kicker{color:var(--mag);letter-spacing:.22em;font-size:12px;text-transform:uppercase}
  h1{font-size:clamp(46px,10vw,112px);line-height:.86;margin:12px 0 8px;letter-spacing:-.045em}
  h1 span{color:var(--lime)}
  .sub{color:var(--dim);font-size:15px;max-width:700px;line-height:1.55}
  .bar{display:flex;gap:10px;flex-wrap:wrap;margin:30px 0}
  .tag{border:1px solid var(--line);padding:7px 11px;color:var(--dim);font-size:12px}
  .tag b{color:var(--ink)}
  .card{border:1px solid var(--line);background:rgba(0,0,0,.42);padding:22px;margin-top:24px}
  .row{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  .btn{display:inline-block;background:var(--lime);color:#07080a;text-decoration:none;
       font-weight:bold;letter-spacing:.06em;padding:17px 26px;border:2px solid var(--lime)}
  .btn:hover{background:#fff;border-color:#fff}
  .btn.alt{background:transparent;color:var(--amber);border-color:var(--amber)}
  .btn.alt:hover{background:var(--amber);color:#07080a}
  .btn.mag{background:var(--mag);border-color:var(--mag);color:#fff}
  h2{font-size:15px;letter-spacing:.16em;color:var(--amber);text-transform:uppercase;margin:0 0 12px}
  ul{margin:0;padding-left:20px;color:var(--dim);line-height:1.65;font-size:14px}
  code{color:var(--lime);font-size:12px;word-break:break-all}
  .small{font-size:12px;color:var(--dim);line-height:1.6}
  .warn{border-left:3px solid var(--mag);padding-left:14px;margin-top:16px}
  .pad{display:inline-flex;align-items:center;gap:8px;color:var(--lime);font-size:12px}
  .dot{width:8px;height:8px;border-radius:50%;background:var(--lime);display:inline-block}
  footer{margin-top:42px;color:#555;font-size:11px}
  a{color:var(--amber)}
</style>
</head>
<body>
<div class="wrap">
  <div class="kicker">CATCORE / FERAL BODY CAM</div>
  <h1>КЭТ <span>КОР</span></h1>
  <p class="sub">Последняя версия. Играть в браузере, без скачивания.
  Ручные лапы, Rage, кровь, эвакуация после 8 волн. Геймпад работает.</p>

  <div class="bar">
    <div class="tag"><b>WEBGL</b> браузер</div>
    <div class="tag"><b>ГЕЙМПАД</b> Xbox / PS / Switch</div>
    <div class="tag"><b>БЕЗ АВТОАТАК</b></div>
    <div class="tag"><b>8 ВОЛН</b> → эвакуация</div>
  </div>

  <div class="card">
    <div class="row">
      <div>
        <h2>Играть онлайн</h2>
        <div class="small">Подключи геймпад, нажми кнопку и кликни по экрану.
        Первая загрузка WebGL может занять 20–60 секунд.<br>
        Клавиатура и мышь тоже работают.</div>
        <div class="pad" style="margin-top:10px"><span class="dot"></span><span id="padStatus">ГЕЙМПАД: ПРОВЕРКА...</span></div>
      </div>
      <a class="btn" href="/catcore/play/">ИГРАТЬ</a>
    </div>
  </div>

  <div class="card">
    <h2>Версии</h2>
    <div class="row">
      <div class="small">
        <b>КЭТ КОР — последняя</b><br>
        WebGL для браузера + Windows ZIP для офлайна.
      </div>
      <a class="btn alt" href="/catcore/download">WINDOWS ZIP</a>
    </div>
    <div class="warn small" style="margin-top:18px">
      <b>Старая двухуровневая</b> — отдельная страница
      <a href="/pro">/pro</a>. Это Windows-сборка; точного WebGL-билда старой версии
      нет, потому что сохранился только exe без исходников.
    </div>
  </div>

  <div class="card">
    <h2>Управление</h2>
    <ul>
      <li><b>WASD</b> — бег, <b>Space</b> — прыжок / двойной / рывок у стены.</li>
      <li><b>ЛКМ</b> — лёгкий, <b>ПКМ</b> — тяжёлый. Автоатак нет — только лапы.</li>
      <li><b>Q</b> — «Кровавый вой», <b>E</b> — подобрать / сумка в безопасной зоне.</li>
      <li>Геймпад: <b>A/Крест</b> — прыжок, <b>X/Квадрат</b> — лёгкий, <b>Y/Треугольник</b> — тяжёлый, <b>RB</b> — подобрать/эвакуация, <b>R3</b> — вой.</li>
      <li>Если геймпад не виден — нажми любую кнопку на нём после загрузки.</li>
    </ul>
  </div>

  <p class="small" style="margin-top:22px">
    SHA-256 Windows ZIP: <code>${CATCORE_SHA}</code>
  </p>
  <footer>CATCORE / КЭТ КОР · build 45 · admatic.pro/catcore</footer>
</div>
<script>
  function tickPad(){
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = Array.from(pads || []).find(Boolean);
    const el = document.getElementById('padStatus');
    if (el) el.textContent = pad ? 'ГЕЙМПАД: ' + (pad.id || 'ПОДКЛЮЧЁН') : 'ГЕЙМПАД: НЕ НАЙДЕН · КЛАВИАТУРА';
  }
  tickPad(); setInterval(tickPad, 1000);
</script>
</body>
</html>`;

const webglPending = `<!doctype html><html lang="ru"><meta charset="utf-8">
<title>КЭТ КОР — WebGL собирается</title>
<body style="background:#07080a;color:#ece8dc;font-family:monospace;padding:40px">
<h1>WebGL ещё собирается</h1>
<p>Windows-версия уже доступна: <a style="color:#b5ff22" href="/catcore/download">скачать ZIP</a>.</p>
<p><a style="color:#ffd05a" href="/catcore">← назад</a></p>
</body></html>`;

function html(body) {
  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const p = url.pathname;

    if (p === "/pro" || p === "/pro/") {
      return new Response(page, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=300",
          "x-content-type-options": "nosniff",
          "referrer-policy": "strict-origin-when-cross-origin",
        },
      });
    }

    if (p === "/pro/download" || p === "/pro/download/") {
      return Response.redirect(RELEASE, 302);
    }

    if (p === "/pro/sha256") {
      return new Response(SHA + "  MeowOp_2Levels.zip\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (p === "/catcore" || p === "/catcore/") return html(catcorePage);

    if (p === "/catcore/download" || p === "/catcore/download/") {
      return Response.redirect(CATCORE_RELEASE, 302);
    }

    if (p === "/catcore/sha256") {
      return new Response(CATCORE_SHA + "  KET_KOR_Portable.zip\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (p === "/catcore/play") {
      return Response.redirect("/catcore/play/", 302);
    }

    if (p.startsWith("/catcore/play/")) {
      let rel = p.slice("/catcore/play".length);
      if (rel === "/" || rel === "") rel = "/index.html";
      const upstream = WEB_ORIGIN + rel + url.search;
      const isDoc = rel === "/index.html" || rel.endsWith(".html");
      // A unique query key prevents the edge from serving an old README page
      // that was cached before the WebGL build was uploaded.
      const target = isDoc
        ? upstream + (upstream.includes("?") ? "&" : "?") + "v=" + Date.now()
        : upstream;
      let r;
      try {
        r = await fetch(target, {
          cf: isDoc
            ? { cacheEverything: false, cacheTtl: 0 }
            : { cacheEverything: true, cacheTtl: 3600 }
        });
      } catch (e) {
        return html(webglPending);
      }
      if (r.status === 404 && (rel === "/index.html" || rel === "/")) {
        return html(webglPending);
      }
      if (!r.ok) return new Response("Missing WebGL asset", { status: r.status });

      const h = new Headers(r.headers);
      h.set("cache-control", isDoc ? "no-store" : "public, max-age=300");
      if (rel.endsWith(".wasm")) h.set("content-type", "application/wasm");
      else if (rel.endsWith(".js")) h.set("content-type", "application/javascript; charset=utf-8");
      else if (rel.endsWith(".data")) h.set("content-type", "application/octet-stream");
      else if (rel.endsWith(".json")) h.set("content-type", "application/json; charset=utf-8");
      h.set("permissions-policy", "gamepad=*, fullscreen=*");
      return new Response(r.body, { status: r.status, headers: h });
    }

    return new Response("Not found. Try /pro or /catcore", { status: 404 });
  },
};
