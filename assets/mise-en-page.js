/* Mise en page commune : cours en plan de ligne, projets en dossier de planches. Le contenu de la page est conservé et seulement replacé. */
(function () {
  var D = document, R = D.documentElement, B = D.body;
  if (R.classList.contains('nx4')) return;
  var Z = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#a855f7', '#4af2c8', '#ec4899'];
  var path = location.pathname.split('/').filter(Boolean);
  var repo = R.dataset.nxRepo || (location.hostname.endsWith('github.io') ? path[0] : path[path.length - 2]) || '';
  var PROJ = /(Deploiement|Plateforme|Infrastructure-Active|REFONTE|Presentation)/i.test(repo);
  var PORTAIL = 'https://sugira-yannick.github.io/Portail/', GH = 'https://github.com/Sugira-Yannick/' + repo;
  var EMO = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu;
  function clean(t) { return (t || '').replace(EMO, '').replace(/\s+/g, ' ').trim(); }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }

  var skip = 'aside,nav,[class*="sidebar"],[class*="modal"],script,style';
  var h1 = Array.prototype.find.call(D.querySelectorAll('h1'), function (h) { return !h.closest(skip); });
  var NAVRX = /^(navigation( du module)?|sommaire|table des mati[eè]res)$/i;
  var all = Array.prototype.filter.call(D.querySelectorAll('h2'), function (h) { return !h.closest(skip) && clean(h.textContent).length > 2; });
  if (!h1 || all.length < 2) return;

  /* pictogrammes décoratifs retirés (le texte reste identique) */
  var w = D.createTreeWalker(B, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) if (EMO.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(EMO, '');

  var header = h1; while (header.parentElement && header.parentElement !== B && !header.parentElement.querySelector('h2')) header = header.parentElement;
  var title = clean(h1.textContent), kicker = '';
  var mk = title.match(/^(Module Académique|Rapport de TP|Projet)\s*[:\-–—]\s*/i);
  if (mk) { kicker = mk[1]; title = title.slice(mk[0].length); }

  function nodesOf(h) {
    var box = h;
    while (box.parentElement && box.parentElement !== B && box.parentElement.querySelectorAll('h2').length === 1 && !box.parentElement.contains(header)) box = box.parentElement;
    if (box !== h) return [box];
    var out = [], s = h;
    while (s && (s === h || (s.tagName !== 'H2' && !(s.querySelector && s.querySelector('h2'))))) { out.push(s); s = s.nextElementSibling; }
    return out;
  }
  var navNodes = [], sections = [];
  all.forEach(function (h) {
    var name = clean(h.textContent);
    if (NAVRX.test(name)) { navNodes = navNodes.concat(nodesOf(h)); return; }
    sections.push({ h: h, raw: name, name: name.replace(/^\s*(partie\s+)?[\dIVX]+\s*[\.\):–-]\s*/i, ''), nodes: nodesOf(h) });
  });
  if (sections.length < 2) return;
  var first = sections[0].nodes[0], pre = [], p = first.previousElementSibling;
  while (p && p !== header && !p.contains(header) && !p.matches(skip)) { if (navNodes.indexOf(p) < 0) pre.unshift(p); p = p.previousElementSibling; }
  if (pre.length && pre.some(function (x) { return clean(x.textContent).length > 40; })) sections.unshift({ h: null, name: PROJ ? 'Préambule' : 'Départ', nodes: pre, pre: true });
  sections.forEach(function (s, i) { s.c = s.pre ? '#8899aa' : Z[(i - (sections[0].pre ? 1 : 0)) % 8]; s.n = s.pre ? '00' : pad(i + (sections[0].pre ? 0 : 1)); });

  var subtitle = '', sub = header.querySelector('p, .subtitle, [class*="subtitle"], [class*="lead"]');
  if (sub && sub !== h1) subtitle = clean(sub.textContent);
  if (subtitle && kicker && subtitle.toLowerCase() === kicker.toLowerCase()) subtitle = '';
  var metas = [];
  header.querySelectorAll('[class*="meta-item"],[class*="info-item"]').forEach(function (m) {
    var parts = Array.prototype.map.call(m.children.length ? m.children : [m], function (c) { return clean(c.textContent); }).filter(Boolean);
    if (parts.length >= 2) metas.push([parts[0].replace(/:$/, ''), parts.slice(1).join(' ')]);
    else { var t = clean(m.textContent), i = t.indexOf(':'); if (i > 0 && i < 30) metas.push([t.slice(0, i), t.slice(i + 1).trim()]); }
  });

  if (!metas.length) header.querySelectorAll('p,span,div,li').forEach(function (m) {
    if (m.querySelector('p,div,li') || metas.length >= 6) return;
    var t = clean(m.textContent), mm = t.match(/^([^:]{2,30}?)\s*:\s*(.{1,90})$/);
    if (mm && !metas.some(function (x) { return x[0] === mm[1]; })) metas.push([mm[1], mm[2]]);
  });
  var REV = '';
  try { var lm = new Date(D.lastModified); if (!isNaN(lm)) REV = lm.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }); } catch (e) {}
  var hasAuthor = metas.some(function (m) { return /auteur|rédacteur|redacteur|réalisé|candidat/i.test(m[0]); });
  var f = el('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=JetBrains+Mono:wght@400;600&family=Rajdhani:wght@500;600;700&display=swap';
  D.head.appendChild(f);

  var COMMON = [
    ':root{--bg:#f5f6fa;--bg2:#ffffff;--bg3:#eceef5;--ln:rgba(13,13,30,.10);--ln2:rgba(13,13,30,.22);--p:#4af2c8;--pd:#0b8f72;--tx:#2b3544;--tx2:#5c6878;--tx3:#8892a2;--txb:#0d0d1e;--ink:#0d0d1e;--zt:color-mix(in srgb,var(--z,#4af2c8) 62%,#0d0d1e)}',
    '#nx4 [style*="--z"],#nx4 .nx-body{--zt:color-mix(in srgb,var(--z) 62%,#0d0d1e)}',
    'html.nx4 body>*:not(#nx4):not([class*="modal"]):not([class*="overlay"]):not([class*="fullscreen"]):not([class*="lightbox"]):not([class*="popup"]){display:none!important}',
    '.nq-annex{margin-top:70px;padding-top:26px;border-top:1px solid var(--ln2)}.nq-annex-t{font:600 11px/1 "JetBrains Mono",monospace;letter-spacing:2px;color:var(--tx2);text-transform:uppercase;margin-bottom:18px}',
    '.nq-annex nav,.nq-annex [class*="nav-btn"],.nq-annex [class*="slide-nav"],.nq-annex [class*="hamburger"],.nq-annex [class*="sidebar"],.nq-annex [class*="loader"]{display:none!important}',
    'html.nx4,html.nx4 body{background:var(--bg)!important;margin:0!important;padding:0!important}html.nx4 body{max-width:none!important;width:auto!important;display:block!important}html.nx4 body::before,html.nx4 body::after{display:none!important}',
    '#nx4{color:var(--tx);font:500 18px/1.7 Rajdhani,sans-serif;-webkit-font-smoothing:antialiased}',
    '#nx4 *{box-sizing:border-box}#nx4 h1{text-shadow:none!important}',
    /* contenu d'origine : neutralisation des habillages et reprise typographique */
    '.nx-body :not(i):not([class*="fa-"]):not(pre *):not(svg *){font-family:inherit}.nx-body *:not(svg *){max-width:100%;text-shadow:none!important}.nx-body .mermaid svg{max-width:100%}.nx-body :where(div,span,section,article,header,p,li,td,h4,h5,h6,em,i,small,label,dd,dt):not(svg *){color:inherit!important}.nx-body{color:var(--tx)}',
    '.nx-body div:not(svg *),.nx-body section,.nx-body article{background:transparent!important;box-shadow:none!important;border-color:var(--ln)!important}',
    '.nx-body div:not(svg *)::before,.nx-body section::before,.nx-body article::before{background:none!important}',
    '.nx-body [class*="slide"]:not(svg *){height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;position:static!important;opacity:1!important;transform:none!important;visibility:visible!important}',
    '.nx-body [class*="tag"]:not(svg *),.nx-body [class*="badge"]:not(svg *){background:var(--bg3)!important;color:var(--txb)!important;border:1px solid var(--ln)!important}',
    '.nx-body p:not(svg *),.nx-body li:not(svg *){color:var(--tx)!important;font:500 18px/1.75 Rajdhani,sans-serif!important}',
    '.nx-body strong:not(svg *),.nx-body b:not(svg *){color:var(--txb)!important;font-weight:700}',
    '.nx-body em{color:var(--txb)}',
    '.nx-body a{color:var(--zt)!important;text-decoration:none;border-bottom:1px solid color-mix(in srgb,var(--z) 40%,transparent)}',
    '.nx-body h2{display:none!important}',
    '.nx-body h4,.nx-body h5{font:700 15px/1.4 Rajdhani,sans-serif!important;color:var(--txb)!important;letter-spacing:.5px;margin:22px 0 6px}',
    '.nx-body ul{padding-left:22px}.nx-body li::marker{color:var(--z)}',
    '.nx-body code{font:400 .8em "JetBrains Mono",monospace!important;color:#4af2c8!important;background:#0d0d1e!important;padding:2px 6px;border-radius:3px}',
    '.nx-body pre{background:#080812!important;color:#c8d5e0!important;border:1px solid #12122a!important;border-top:2px solid var(--z)!important;border-radius:6px!important;padding:18px 20px!important;overflow:auto;margin:20px 0;box-shadow:0 10px 30px -14px rgba(13,13,30,.5)!important}',
    '.nx-body pre *{color:inherit!important}',
    '.nx-body :is([class*="code-block"],[class*="terminal"],[class*="console"],[class*="command"]):not(pre){background:#080812!important;color:#c8d5e0!important;border:1px solid #12122a!important;border-top:2px solid var(--z)!important;border-radius:6px!important;padding:16px 20px!important;font:400 13px/1.65 "JetBrains Mono",monospace!important;overflow:auto;margin:16px 0}',
    '.nx-body :is([class*="code-block"],[class*="terminal"],[class*="console"],[class*="command"]) *{color:inherit!important;font-family:"JetBrains Mono",monospace!important;font-size:13px!important;line-height:1.65!important}.nx-body [class*="code-block"] .comment{color:#8899aa!important}',
    '.nx-body .mermaid,.nx-body [class*="mermaid-diagram"],.nx-body [class*="diagram"]:not(svg *){background:#080812!important;border:1px solid #12122a!important;border-top:2px solid var(--z)!important;border-radius:6px!important;color:#c8d5e0!important;padding:16px!important}',
    '.nx-body [class*="mermaid-diagram"] .mermaid{border:0!important;padding:0!important}.nx-body [class*="mermaid"] button{background:#12122a!important;color:#c8d5e0!important;border:1px solid rgba(74,242,200,.3)!important}',
    '.nx-body pre,.nx-body pre *{font:400 13px/1.6 "JetBrains Mono",monospace!important}.nx-body pre code{background:none!important;color:#c8d5e0!important;padding:0}',
    '.nx-body table{border-collapse:collapse!important;width:100%;margin:18px 0;font-size:16px;background:transparent!important}',
    '.nx-body th{font:600 11px/1.3 "JetBrains Mono",monospace!important;letter-spacing:1.5px;text-transform:uppercase;color:#eef4ff!important;background:var(--ink)!important;text-align:left;padding:10px 12px!important;border-bottom:1px solid var(--z)!important}',
    '.nx-body td{padding:9px 12px!important;border-bottom:1px solid var(--ln)!important;background:transparent!important;color:var(--tx)!important;vertical-align:top}',
    '.nx-body blockquote{margin:18px 0;padding:6px 0 6px 18px;border-left:2px solid var(--z)!important;color:var(--tx2)!important;background:none!important}',
    '.nx-body img{height:auto;display:block;margin:14px auto;background:#080812;padding:6px;border:1px solid #12122a;border-radius:6px}',
    '.nx-body hr{border:0;border-top:1px solid var(--ln)}',
    /* balisage visuel : repères de mémorisation */
    '.nx-body{--zl:color-mix(in srgb,var(--z) 16%,transparent);--zs:color-mix(in srgb,var(--z) 7%,#fff)}',
    '.nx-body strong:not(svg *),.nx-body b:not(svg *){background:linear-gradient(transparent 60%,var(--zl) 60%);padding:0 2px;border-radius:2px}',
    '.nx-body .nq-term{color:var(--zt)!important;background:none;padding:0;border-bottom:2px solid var(--z)}',
    '.nx-body em:not(svg *){color:var(--zt)!important;font-style:italic}',
    '.nx-body .nq-arr{color:var(--zt);font-weight:700;padding:0 2px}',
    '.nx-body ul:not(svg *){list-style:none;padding-left:4px}.nx-body ul>li:not(svg *){position:relative;padding-left:24px!important;margin:6px 0}',
    '.nx-body ul>li:not(svg *)::before{content:"";position:absolute;left:4px;top:.72em;width:8px;height:8px;background:var(--z);transform:rotate(45deg)}',
    '.nx-body ul ul>li:not(svg *)::before{background:transparent;border:2px solid var(--z);width:7px;height:7px;border-radius:50%;transform:none}',
    '.nx-body ol:not(svg *){counter-reset:nqo;list-style:none;padding-left:4px}.nx-body ol>li:not(svg *){counter-increment:nqo;position:relative;padding-left:36px!important;margin:8px 0}',
    '.nx-body ol>li:not(svg *)::before{content:counter(nqo);position:absolute;left:0;top:.3em;width:24px;height:24px;border-radius:50%;background:var(--ink);color:#4af2c8;font:700 12px/24px "JetBrains Mono",monospace;text-align:center}',
    '.nx-body h4:not(svg *){color:var(--zt)!important;text-transform:uppercase;letter-spacing:1px;font-size:14px!important}',
    '.nx-body tbody tr:nth-child(even) td{background:var(--zs)!important}',
    '.nx-body td:first-child{font-weight:600;color:var(--txb)!important}',
    /* encadrés sémantiques d’origine */
    '.nx-body .nq-box{position:relative;margin:22px 0!important;padding:18px 20px 16px 22px!important;border-radius:6px!important;border:1px solid var(--bc)!important;border-left:5px solid var(--bc)!important;background:var(--bb)!important}',
    '.nx-body .nq-box::after{content:attr(data-nq);position:absolute;top:-10px;left:14px;font:700 10px/1 "JetBrains Mono",monospace;letter-spacing:1.5px;text-transform:uppercase;background:var(--bc);color:#fff;padding:4px 8px;border-radius:3px}',
    '.nx-body .nq-warn{--bc:#ef4444;--bb:#fef2f2}.nx-body .nq-law{--bc:#a855f7;--bb:#f7f0fe}.nx-body .nq-ana{--bc:#0891b2;--bb:#ecfeff}.nx-body .nq-eq{--bc:#0d0d1e;--bb:#f4f5f9;text-align:center}',
    '.nx-body .nq-tip{--bc:#16a34a;--bb:#f0fdf4}.nx-body .nq-ex{--bc:#ea580c;--bb:#fff7ed}.nx-body .nq-key{--bc:#0b8f72;--bb:#ecfdf8}',
    '.nx-body .nq-card{background:#fff!important;border:1px solid var(--ln)!important;border-top:3px solid var(--z)!important;border-radius:6px!important;padding:16px 20px!important;margin:18px 0}',
    '.nx-body .nq-chip{display:inline-block;padding:1px 8px!important;border-radius:4px;font-weight:600;background:var(--cc,var(--zl))!important;color:var(--txb)!important}',
    '.nx-body .nq-lead{font-size:20px!important;line-height:1.65!important;color:var(--txb)!important}',
    '.nx-body p.nq-flag,.nx-body li.nq-flag{border-left:4px solid var(--bc);background:var(--bb);padding:10px 14px!important;border-radius:0 6px 6px 0}'
  ];

  /* ================= COURS : plan de ligne ================= */
  var COURS = [
    '#nx4{display:grid;grid-template-columns:300px minmax(0,1fr);min-height:100vh}',
    '.nq-rail{position:sticky;top:0;height:100vh;background:var(--bg2);border-right:1px solid var(--ln);display:flex;flex-direction:column}',
    '.nq-rail-top{padding:26px 24px 18px;display:flex;gap:14px;align-items:center;border-bottom:1px solid var(--ln)}',
    '.nq-badge{width:52px;height:52px;flex-shrink:0;border-radius:50%;display:grid;place-items:center;font:900 15px/1 Orbitron,sans-serif;color:#4af2c8;background:var(--ink)}',
    '.nq-rail-top .nq-l{font:400 11px/1.3 "JetBrains Mono",monospace;color:var(--tx2)}.nq-rail-top .nq-l b{display:block;color:var(--txb);font:700 16px/1.2 Rajdhani,sans-serif;margin-top:3px}',
    '.nq-map{flex:1;overflow:auto;padding:18px 0 18px 24px;scrollbar-width:thin;scrollbar-color:var(--ln) transparent}',
    '.nq-st{position:relative;display:flex;gap:16px;padding:0 20px 0 0;cursor:pointer;min-height:54px}',
    '.nq-st:before{content:"";position:absolute;left:9px;top:10px;bottom:-10px;width:6px;background:var(--c);opacity:.35;transition:opacity .3s}',
    '.nq-st:last-child:before{display:none}.nq-st.nq-past:before,.nq-st.nq-on:before{opacity:1}',
    '.nq-st i{position:relative;z-index:1;flex-shrink:0;width:24px;height:24px;border-radius:50%;background:var(--bg2);border:5px solid var(--c);transition:.3s}',
    '.nq-st.nq-on i{background:var(--ink);transform:scale(1.15)}',
    '.nq-st span{font:600 15px/1.25 Rajdhani,sans-serif;color:var(--tx2);padding-top:2px;transition:color .2s}',
    '.nq-st span small{display:block;font:400 10px/1 "JetBrains Mono",monospace;color:var(--tx3);margin-bottom:4px}',
    '.nq-st:hover span,.nq-st.nq-on span{color:var(--txb)}.nq-st.nq-on span small{color:var(--txb)}',
    '.nq-st ol{display:none}.nq-st.nq-on ol{display:block;list-style:none;margin:8px 0 14px;padding:0}',
    '.nq-st ol li{font:500 13px/1.35 Rajdhani,sans-serif;color:var(--tx2);padding:3px 0 3px 12px;border-left:1px dashed var(--ln2);margin-left:-2px}.nq-st ol li:hover{color:var(--txb)}',
    '.nq-rail-bot{padding:14px 24px;border-top:1px solid var(--ln);font:400 11px/1.6 "JetBrains Mono",monospace;color:var(--tx3)}',
    '.nq-rail-bot b{color:var(--tx);font-weight:400}.nq-rail-bot a{color:var(--tx2);text-decoration:none}.nq-rail-bot a:hover{color:var(--pd)}',
    '.nq-page{padding:0 6vw 120px;min-width:0;background:var(--bg2)}',
    '.nq-page-in{max-width:820px;margin:0 auto}',
    '.nq-top{padding:70px 0 30px}',
    '.nq-top .nq-k{font:400 12px/1 "JetBrains Mono",monospace;color:var(--tx2);letter-spacing:.5px}',
    '.nq-top h1{font:700 clamp(30px,4vw,46px)/1.12 Orbitron,sans-serif;color:var(--txb);margin:18px 0 14px;letter-spacing:.5px}',
    '.nq-top .nq-s{font:500 20px/1.5 Rajdhani,sans-serif;color:var(--tx2);max-width:680px}',
    '.nq-strip{display:flex;align-items:center;margin:40px 0 10px;position:relative;height:44px}',
    '.nq-strip a{flex:1;height:6px;background:var(--c);position:relative;cursor:pointer}',
    '.nq-strip a:after{content:"";position:absolute;right:-9px;top:-6px;width:18px;height:18px;border-radius:50%;background:var(--bg);border:4px solid var(--c);z-index:1;box-sizing:border-box}',
    '.nq-strip a:first-child:before{content:"";position:absolute;left:-9px;top:-6px;width:18px;height:18px;border-radius:50%;background:var(--c)}',
    '.nq-strip a em{position:absolute;right:-8px;top:20px;font:400 10px/1 "JetBrains Mono",monospace;color:var(--tx3);font-style:normal}',
    '.nq-meta{display:flex;flex-wrap:wrap;gap:8px 28px;margin:28px 0 0;padding:16px 0;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln)}',
    '.nq-meta div{font:400 12px/1.4 "JetBrains Mono",monospace;color:var(--tx3)}.nq-meta div b{display:block;color:var(--tx);font:600 15px/1.4 Rajdhani,sans-serif}',
    '.nq-sta{padding-top:80px;scroll-margin-top:0}',
    '.nq-sign{display:flex;align-items:stretch;background:var(--ink);border-radius:6px;overflow:hidden;box-shadow:0 12px 30px -18px rgba(13,13,30,.6)}',
    '.nq-sign .nq-num{background:var(--z);color:#080812;font:900 26px/1 Orbitron,sans-serif;padding:0 20px;display:grid;place-items:center;min-width:86px}',
    '.nq-sign .nq-nm{padding:16px 22px;font:700 26px/1.15 Rajdhani,sans-serif;color:#eef4ff;flex:1}',
    '.nq-dir{font:400 12px/1 "JetBrains Mono",monospace;color:var(--tx3);margin:12px 0 28px 2px}.nq-dir b{color:var(--tx2);font-weight:400}',
    '.nx-body h3{font:700 23px/1.3 Rajdhani,sans-serif!important;color:var(--txb)!important;margin:40px 0 12px!important;padding-left:30px!important;position:relative;border:0!important;background:none!important}',
    '.nx-body h3:before{content:"";position:absolute;left:0;top:.32em;width:14px;height:14px;border-radius:50%;border:4px solid var(--z);box-sizing:border-box}',
    '.nx-body h3:after{content:"";position:absolute;left:5px;top:calc(.32em + 14px);width:4px;height:12px;background:var(--z);opacity:.4}',
    '.nq-end{margin-top:110px;padding:30px;border:1px dashed var(--ln2);border-radius:6px;text-align:center;font:400 12px/1.8 "JetBrains Mono",monospace;color:var(--tx3)}.nq-end b{display:block;font:700 22px/1.3 Rajdhani,sans-serif;color:var(--txb)}.nq-end a{color:var(--p);text-decoration:none}',
    '.nq-sign .nq-tm{padding:0 18px;display:grid;place-items:center;font:400 11px/1.3 "JetBrains Mono",monospace;color:#8899aa;border-left:1px solid rgba(255,255,255,.1);text-align:center}',
    '.nq-st.nq-ok i:after{content:"";position:absolute;left:3px;top:0;width:4px;height:8px;border:solid #080812;border-width:0 2px 2px 0;transform:rotate(45deg)}.nq-st.nq-ok i{background:var(--c)}',
    '.nq-acq{margin-top:34px;display:flex;align-items:center;gap:14px;padding:14px 18px;border:1px solid var(--ln);border-radius:6px;font:400 12px/1.4 "JetBrains Mono",monospace;color:var(--tx3)}',
    '.nq-acq button{all:unset;cursor:pointer;font:600 15px/1 Rajdhani,sans-serif;color:var(--txb);border:1.5px solid var(--z);padding:9px 16px;border-radius:4px;white-space:nowrap}',
    '.nq-acq button:hover{background:color-mix(in srgb,var(--z) 12%,transparent)}.nq-sta.nq-ok .nq-acq button{background:var(--z);color:#080812}',
    '.nq-rev-t{all:unset;cursor:pointer;display:block;margin:0 24px 14px;padding:10px 14px;border:1px solid var(--ln2);border-radius:4px;font:600 14px/1.2 Rajdhani,sans-serif;color:var(--tx);text-align:center}.nq-rev-t:hover{border-color:var(--ink);color:var(--p)}',
    'html.nq-rev .nq-rev-t{background:var(--ink);color:#4af2c8;border-color:var(--ink)}',
    '.nq-recall{display:none;margin:0 0 10px;padding:22px 24px;background:var(--bg2);border:1px solid var(--ln);border-left:4px solid var(--z);border-radius:6px}',
    '.nq-recall p{margin:0 0 12px;font:400 12px/1.5 "JetBrains Mono",monospace;color:var(--tx2)}',
    '.nq-recall ol{margin:0 0 18px;padding-left:22px}.nq-recall li{font:600 18px/1.6 Rajdhani,sans-serif;color:var(--txb)}.nq-recall li::marker{color:var(--zt);font-family:"JetBrains Mono";font-size:13px}',
    '.nq-recall button{all:unset;cursor:pointer;font:600 15px/1 Rajdhani,sans-serif;color:#eef4ff;background:var(--ink);padding:10px 18px;border-radius:4px}',
    'html.nq-rev .nq-sta:not(.nq-shown) .nq-recall{display:block}html.nq-rev .nq-sta:not(.nq-shown)>.nx-body,html.nq-rev .nq-sta:not(.nq-shown) .nq-acq{display:none}',
    '@media(max-width:900px){#nx4{grid-template-columns:1fr}.nq-rail{position:static;height:auto}.nq-map{display:none}.nq-page{padding:0 16px 80px}.nq-top{padding-top:36px}}'
  ];

  /* ================= PROJET : planches techniques ================= */
  var PROJET = [
    'html.nx4{background:#e9ebf1 linear-gradient(rgba(13,13,30,.045) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(13,13,30,.045) 1px,transparent 1px) 0 0/24px 24px!important}',
    'html.nx4 body{background:transparent!important}',
    '#nx4{padding:46px 80px 120px 46px}',
    '.nq-sheet{max-width:1180px;margin:0 auto 46px;position:relative;border:1px solid var(--ln2);padding:8px;background:#fff;box-shadow:0 20px 50px -30px rgba(13,13,30,.45)}',
    '.nq-sheet-in{border:2px solid var(--ink);position:relative}',
    '.nq-rul{display:flex;height:22px;border-bottom:1px solid var(--ln2)}.nq-rul span{flex:1;border-right:1px solid var(--ln);font:400 10px/22px "JetBrains Mono",monospace;color:var(--tx3);text-align:center}.nq-rul span:last-child{border-right:0}',
    '.nq-crop{position:absolute;width:22px;height:22px;border-color:var(--ink);border-style:solid;opacity:.5}',
    '.nq-crop.nq-a{left:-14px;top:-14px;border-width:2px 0 0 2px}.nq-crop.nq-b{right:-14px;top:-14px;border-width:2px 2px 0 0}.nq-crop.nq-c{left:-14px;bottom:-14px;border-width:0 0 2px 2px}.nq-crop.nq-d{right:-14px;bottom:-14px;border-width:0 2px 2px 0}',
    /* planche de garde */
    '.nq-cover{display:grid;grid-template-columns:minmax(0,1fr) 400px;min-height:560px}',
    '.nq-cover-l{padding:56px 52px;border-right:1px solid var(--ln2);display:flex;flex-direction:column}',
    '.nq-cover-l .nq-k{font:600 12px/1 "JetBrains Mono",monospace;color:var(--pd);letter-spacing:2px}',
    '.nq-cover-l h1{font:700 clamp(28px,3.2vw,44px)/1.12 Orbitron,sans-serif;color:var(--txb);margin:22px 0 18px;letter-spacing:.5px}',
    '.nq-cover-l .nq-s{font:500 20px/1.5 Rajdhani,sans-serif;color:var(--tx2);max-width:640px}',
    '.nq-idx{margin-top:auto;padding-top:40px}',
    '.nq-idx-t{font:600 11px/1 "JetBrains Mono",monospace;color:var(--tx2);letter-spacing:2px;padding-bottom:10px;border-bottom:1px solid var(--ln2)}',
    '.nq-idx a{display:grid;grid-template-columns:64px 1fr auto;gap:12px;align-items:baseline;padding:8px 0;border-bottom:1px dashed var(--ln);text-decoration:none;color:var(--tx);font:600 16px/1.3 Rajdhani,sans-serif}',
    '.nq-idx a b{font:700 12px/1 "JetBrains Mono",monospace;color:var(--txb);border-left:4px solid var(--c);padding-left:8px}.nq-idx a em{font:400 11px/1 "JetBrains Mono",monospace;color:var(--tx3);font-style:normal}.nq-idx a:hover{color:var(--txb)}',
    '.nq-cart{display:flex;flex-direction:column}',
    '.nq-cart>div{border-bottom:1px solid var(--ln2);padding:12px 18px}',
    '.nq-cart>div:last-child{border-bottom:0}',
    '.nq-cart small{display:block;font:400 10px/1 "JetBrains Mono",monospace;color:var(--tx3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px}',
    '.nq-cart b{font:600 16px/1.35 Rajdhani,sans-serif;color:var(--txb)}',
    '.nq-cart .nq-two{display:grid;grid-template-columns:1fr 1fr;padding:0}.nq-cart .nq-two>div{padding:12px 18px}.nq-cart .nq-two>div+div{border-left:1px solid var(--ln2)}',
    '.nq-cart .nq-logo{padding:22px 18px;background:var(--ink)}.nq-cart .nq-logo b{font:900 20px/1 Orbitron,sans-serif;color:#4af2c8;letter-spacing:3px}',
    '.nq-cart .nq-sw{display:flex;gap:3px;margin-top:4px}.nq-cart .nq-sw i{flex:1;height:8px;background:var(--c)}',
    /* planches */
    '.nq-pl-h{display:grid;grid-template-columns:auto 1fr auto;align-items:center;border-bottom:1px solid var(--ln2)}',
    '.nq-pl-h .nq-no{padding:18px 26px;border-right:1px solid var(--ln2);font:900 40px/1 Orbitron,sans-serif;color:var(--txb)}',
    '.nq-pl-h .nq-no small{display:block;font:400 10px/1 "JetBrains Mono",monospace;-webkit-text-stroke:0;color:var(--tx3);letter-spacing:2px;margin-bottom:8px}',
    '.nq-pl-h .nq-tt{padding:18px 26px;font:700 22px/1.2 Rajdhani,sans-serif;color:var(--txb);text-transform:uppercase;letter-spacing:2px}',
    '.nq-pl-h .nq-cnt{padding:18px 26px;border-left:1px solid var(--ln2);font:400 11px/1.7 "JetBrains Mono",monospace;color:var(--tx3);text-align:right;white-space:nowrap}',
    '.nq-pl-h .nq-cnt b{color:var(--txb);font-weight:600}',
    '.nq-pl-band{height:5px;background:var(--z)}',
    '.nq-pl-b{padding:34px 52px 46px;counter-reset:fig}',
    '.nx-body h3{display:flex;align-items:center;gap:14px;font:700 15px/1.3 "JetBrains Mono",monospace!important;color:var(--txb)!important;text-transform:uppercase;letter-spacing:1.5px;margin:40px 0 14px!important;border:0!important;background:none!important;padding:0!important}',
    '.nx-body h3:before{content:"";width:10px;height:10px;background:var(--z);flex-shrink:0}.nx-body h3:after{content:"";flex:1;border-top:1px solid var(--ln2)}',
    '.nx-body img{counter-increment:fig}',
    '.nq-pl-foot{display:flex;justify-content:space-between;border-top:1px solid var(--ln2);font:400 10px/30px "JetBrains Mono",monospace;color:var(--tx3);padding:0 18px;letter-spacing:1px}',
    /* onglets de classeur */
    '.nq-tabs{position:fixed;right:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:3px;z-index:5}',
    '.nq-tabs a{display:block;width:34px;padding:9px 0;text-align:center;font:700 11px/1 "JetBrains Mono",monospace;color:#0d0d1e;background:var(--c);text-decoration:none;border-radius:4px 0 0 4px;transition:width .2s;opacity:.45}',
    '.nq-tabs a:hover,.nq-tabs a.nq-on{width:52px;opacity:1}',
    '.nq-pin{position:fixed;left:18px;bottom:16px;font:400 11px/1 "JetBrains Mono",monospace;color:var(--tx2);background:var(--bg2);border:1px solid var(--ln2);padding:8px 12px;z-index:5}.nq-pin b{color:var(--txb);font-weight:400}',
    '.nq-skills{padding:0}.nq-skills>small{padding:12px 18px 0}.nq-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 18px 16px}',
    '.nq-chips span{font:400 11px/1 "JetBrains Mono",monospace;color:var(--txb);border:1px solid var(--ln2);padding:6px 8px;border-radius:3px}.nq-chips span em{font-style:normal;color:var(--pd);margin-left:6px;font-weight:600}',
    '.nq-pl-tags{display:flex;flex-wrap:wrap;gap:6px;padding:10px 26px;border-bottom:1px solid var(--ln)}.nq-pl-tags span{font:400 11px/1 "JetBrains Mono",monospace;color:#4af2c8;background:var(--ink);border:1px solid var(--ink);padding:5px 8px;border-radius:3px}',
    '.nq-pl-tags:before{content:"TECHNOLOGIES";font:400 10px/23px "JetBrains Mono",monospace;color:var(--tx3);letter-spacing:1.5px;margin-right:6px}',
    '@media(max-width:900px){#nx4{padding:16px 16px 80px}.nq-cover{grid-template-columns:1fr}.nq-cover-l{border-right:0;border-bottom:1px solid var(--ln2);padding:30px 20px}.nq-pl-b{padding:24px 18px}.nq-pl-h{grid-template-columns:auto 1fr}.nq-pl-h .nq-cnt{display:none}.nq-pl-h .nq-no{font-size:28px;padding:14px}.nq-tabs,.nq-rul,.nq-crop{display:none}}'
  ];

  var css = el('style'); css.textContent = COMMON.concat(PROJ ? PROJET : COURS).join('\n'); D.head.appendChild(css);
  var app = el('div'); app.id = 'nx4';
  var stats = { w: 0, t: 0, f: 0, c: 0 };
  var BOXES = [
    [/illusion|misconception/i, 'nq-warn', 'Idée reçue'],
    [/warning|danger|pitfall|piege|erreur|error|alert|risk|risque/i, 'nq-warn', 'Attention'],
    [/law|loi|rule|regle|principle|principe/i, 'nq-law', 'Règle'],
    [/analog/i, 'nq-ana', 'Analogie'],
    [/equation/i, 'nq-eq', 'Équation'],
    [/tip|astuce|conseil|best/i, 'nq-tip', 'Conseil'],
    [/example|exemple|case|scenario/i, 'nq-ex', 'Exemple'],
    [/note|info|key|cle|summary|synth|objecti|microkit/i, 'nq-key', 'À retenir']
  ];
  var CHIPS = { red: '#fde2e2', orange: '#ffedd5', yellow: '#fef3c7', green: '#dcfce7', blue: '#dbeafe', cyan: '#cffafe', purple: '#ede9fe', pink: '#fce7f3' };
  var FLAGS = [[/^(attention|important|piège|pièges|erreur|risque|danger|à éviter)\b/i, '#ef4444', '#fef2f2'], [/^(exemple|ex\s*:|cas pratique|illustration)/i, '#ea580c', '#fff7ed'], [/^(astuce|conseil|bonne pratique|à retenir|retenir|règle)/i, '#16a34a', '#f0fdf4'], [/^(définition|définitions)\b/i, '#0891b2', '#ecfeff']];
  function enrich(body) {
    body.querySelectorAll('div').forEach(function (d) {
      var h = d.querySelector('h2'); if (!h || d.closest('svg')) return;
      if (clean(d.textContent) === clean(h.textContent)) d.style.display = 'none';
    });
    body.querySelectorAll('div,aside,blockquote,section').forEach(function (d) {
      if (d.closest('svg,pre,[class*="mermaid"],[class*="code-block"]')) return;
      var c = typeof d.className === 'string' ? d.className : '';
      if (!c || /mermaid|code|terminal|console|command|slide|screenshot|grid|row|col|container|wrapper|content|section-header/i.test(c)) return;
      for (var i = 0; i < BOXES.length; i++) if (BOXES[i][0].test(c) && /box|card|item|block|panel|zone|callout|alert|note|tip|key|law|warning|illusion|analogy|equation|objecti|synth/i.test(c)) {
        if (d.parentElement && d.parentElement.closest('.nq-box')) return;
        d.classList.add('nq-box', BOXES[i][1]); d.setAttribute('data-nq', BOXES[i][2]); return;
      }
      if (/card|panel/i.test(c) && !d.querySelector('.nq-card')) d.classList.add('nq-card');
    });
    body.querySelectorAll('span[class]').forEach(function (sp) {
      if (sp.closest('svg,pre,code')) return;
      var c = sp.className; if (!/concept|keyword|key|color-coded|highlight|term|badge-text/i.test(c)) return;
      var col = (c.match(/red|orange|yellow|green|blue|cyan|purple|pink/i) || [''])[0].toLowerCase();
      sp.classList.add('nq-chip'); if (col) sp.style.setProperty('--cc', CHIPS[col]);
    });
    body.querySelectorAll('p,li').forEach(function (p) {
      if (p.closest('svg,pre,table,.nq-box')) return;
      var fc = p.firstElementChild, lead = p.firstChild;
      while (lead && lead.nodeType === 3 && !lead.nodeValue.trim()) lead = lead.nextSibling;
      if (fc && fc === lead && /^(STRONG|B)$/.test(fc.tagName) && /:\s*$|:\s*<|^[^:]{1,60}$/.test(fc.textContent + (fc.nextSibling && fc.nextSibling.nodeValue ? fc.nextSibling.nodeValue.slice(0, 3) : ''))) fc.classList.add('nq-term');
      var t = clean(p.textContent);
      for (var i = 0; i < FLAGS.length; i++) if (FLAGS[i][0].test(t)) { p.classList.add('nq-flag'); p.style.setProperty('--bc', FLAGS[i][1]); p.style.setProperty('--bb', FLAGS[i][2]); break; }
    });
    var tw = D.createTreeWalker(body, NodeFilter.SHOW_TEXT), tn, arr = [];
    while ((tn = tw.nextNode())) if (/[→⇒➜]/.test(tn.nodeValue) && !tn.parentNode.closest('svg,pre,code,[class*="mermaid"],[class*="code-block"]')) arr.push(tn);
    arr.forEach(function (tn) {
      var parts = tn.nodeValue.split(/([→⇒➜])/), frag = D.createDocumentFragment();
      parts.forEach(function (x, i) { if (i % 2) { var a = el('span', 'nq-arr'); a.textContent = x; frag.appendChild(a); } else if (x) frag.appendChild(D.createTextNode(x)); });
      tn.parentNode.replaceChild(frag, tn);
    });
    var fp = Array.prototype.find.call(body.querySelectorAll('p'), function (p) { return !p.closest('.nq-box,table,li,svg') && clean(p.textContent).length > 60; });
    if (fp && !PROJ) fp.classList.add('nq-lead');
  }
  function fill(s, body) {
    s.nodes.forEach(function (x) { body.appendChild(x); });
    try { enrich(body); } catch (e) {}
    s.t = body.querySelectorAll('table').length; s.f = body.querySelectorAll('img,svg,.mermaid').length; s.cb = body.querySelectorAll('pre,[class*="code-block"]').length;
    s.w = (body.textContent.match(/\S+/g) || []).length; s.h3 = Array.prototype.map.call(body.querySelectorAll('h3'), function (h) { return h; });
    stats.w += s.w; stats.t += s.t; stats.f += s.f; stats.c += s.cb;
  }
  var keep = el('div'); keep.hidden = true;
  var line = (repo.match(/\d{3}/) || [repo.split(/[-_]/).filter(function (x) { return x.length > 2; }).slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase()])[0];
  var cur = -1, blocks = [];

  if (!PROJ) {
    var nb = sections.length, last = sections[nb - 1].name;
    app.innerHTML = '<aside class="nq-rail"><div class="nq-rail-top"><div class="nq-badge">' + esc(line) + '</div><div class="nq-l">Ligne ' + esc(line) + '<b>' + esc(title.length > 60 ? title.slice(0, 58) + '…' : title) + '</b></div></div><div class="nq-map"></div>' +
      '<div class="nq-rail-bot">Station <b class="nq-pos">1</b> sur ' + nb + ' · acquises <b class="nq-nacq">0</b><br>Terminus : <b>' + esc(last) + '</b><br>' + (REV ? 'Révisé le <b>' + REV + '</b><br>' : '') + '<a href="' + PORTAIL + '">Portail</a> · <a href="' + GH + '">Source</a></div></aside>' +
      '<main class="nq-page"><div class="nq-page-in"><div class="nq-top"><div class="nq-k">' + esc((kicker || 'Cours') + ' · ligne ' + line) + '</div><h1>' + esc(title) + '</h1>' + (subtitle ? '<div class="nq-s">' + esc(subtitle) + '</div>' : '') +
      '<div class="nq-strip"></div><div class="nq-meta"></div></div></div></main>';
    var map = app.querySelector('.nq-map'), inn = app.querySelector('.nq-page-in'), strip = app.querySelector('.nq-strip');
    sections.forEach(function (s, k) {
      var sta = el('section', 'nq-sta'); sta.id = 'station-' + s.n; sta.style.setProperty('--z', s.c);
      var next = sections[k + 1];
      sta.innerHTML = '<div class="nq-sign"><div class="nq-num">' + s.n + '</div><div class="nq-nm">' + esc(s.name) + '</div><div class="nq-tm"></div></div><div class="nq-dir">' + (next ? 'Prochaine station : <b>' + esc(next.name) + '</b>' : 'Terminus') + '</div>';
      var body = el('div', 'nx-body'); sta.appendChild(body); fill(s, body); inn.appendChild(sta); s.el = sta;
      sta.querySelector('.nq-tm').innerHTML = Math.max(1, Math.round(s.w / 200)) + ' min<br>' + s.h3.length + ' arrêt' + (s.h3.length > 1 ? 's' : '');
      var rc = el('div', 'nq-recall', '<p>Avant de relire : restitue de mémoire ce que tu sais sur ' + (s.h3.length ? 'chacun de ces points.' : 'cette station.') + '</p>' + (s.h3.length ? '<ol>' + s.h3.map(function (h) { return '<li>' + esc(clean(h.textContent)) + '</li>'; }).join('') + '</ol>' : '') + '<button>Vérifier avec le cours</button>');
      rc.querySelector('button').onclick = function () { sta.classList.add('nq-shown'); };
      body.before(rc);
      var acq = el('div', 'nq-acq', '<button></button><span>Station ' + s.n + ' · ' + s.w + ' mots</span>');
      acq.querySelector('button').onclick = function () { mark(k, !done[k]); }; sta.appendChild(acq);
      var st = el('div', 'nq-st', '<i></i><span><small>' + s.n + '</small>' + esc(s.name) + '<ol></ol></span>'); st.style.setProperty('--c', s.c);
      var ol = st.querySelector('ol');
      s.h3.forEach(function (h) { var li = el('li', null, esc(clean(h.textContent))); li.onclick = function (e) { e.stopPropagation(); scrollTo({ top: h.getBoundingClientRect().top + scrollY - 30, behavior: 'smooth' }); }; ol.appendChild(li); });
      st.onclick = function () { scrollTo({ top: sta.offsetTop - 10, behavior: 'smooth' }); };
      map.appendChild(st); s.st = st;
      var a = el('a', null, '<em>' + s.n + '</em>'); a.style.setProperty('--c', s.c); a.title = s.name; a.onclick = st.onclick; strip.appendChild(a);
    });
    var KEY = 'nx4-acquis-' + repo, done = {};
    try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    function mark(k, v) {
      if (v) done[k] = 1; else delete done[k];
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
      paint();
    }
    function paint() {
      sections.forEach(function (s, j) { s.st.classList.toggle('nq-ok', !!done[j]); s.el.classList.toggle('nq-ok', !!done[j]); s.el.querySelector('.nq-acq button').textContent = done[j] ? 'Station acquise' : 'Marquer comme acquise'; });
      app.querySelector('.nq-nacq').textContent = Object.keys(done).length;
    }
    var rt = el('button', 'nq-rev-t', 'Mode révision'); app.querySelector('.nq-rail-bot').before(rt);
    rt.onclick = function () { R.classList.toggle('nq-rev'); sections.forEach(function (s) { s.el.classList.remove('nq-shown'); }); rt.textContent = R.classList.contains('nq-rev') ? 'Quitter la révision' : 'Mode révision'; };
    var meta = app.querySelector('.nq-meta');
    var mm = metas.slice(0, 4).concat([['Stations', String(nb)], ['Lecture', '≈ ' + Math.max(1, Math.round(stats.w / 200)) + ' min']]);
    meta.innerHTML = mm.map(function (m) { return '<div>' + esc(m[0]) + '<b>' + esc(m[1]) + '</b></div>'; }).join('');
    paint();
    inn.appendChild(el('div', 'nq-end', '<b>Terminus</b>' + esc(title) + '<br><a href="' + PORTAIL + '">Retour au portail</a>'));
    var setCur = function (k) {
      if (k === cur) return; cur = k;
      sections.forEach(function (s, j) { s.st.classList.toggle('nq-on', j === k); s.st.classList.toggle('nq-past', j < k); });
      app.querySelector('.nq-pos').textContent = k + 1;
      var r = sections[k].st, m = map; if (r.offsetTop < m.scrollTop + 20 || r.offsetTop > m.scrollTop + m.clientHeight - 120) m.scrollTop = r.offsetTop - 60;
    };
  } else {
    var np = sections.length;
    var TECH = ['Debian', 'Ubuntu', 'Rocky Linux', 'Windows Server', 'Active Directory', 'DNS', 'DHCP', 'GPO', 'Kerberos', 'LDAP', 'PowerShell', 'Bash', 'SSH', 'nftables', 'iptables', 'UFW', 'Fail2ban', 'LVM', 'LUKS', 'GRUB', 'AppArmor', 'SELinux', 'auditd', 'Lynis', 'Prometheus', 'Grafana', 'Node Exporter', 'Windows Exporter', 'Alertmanager', 'Zabbix', 'Elasticsearch', 'Logstash', 'Kibana', 'Wazuh', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'Azure', 'AKS', 'IPsec', 'WireGuard', 'OpenVPN', 'PostgreSQL', 'MySQL', 'MariaDB', 'Postfix', 'Dovecot', 'Exchange', 'TLS', 'PKI', 'Nginx', 'Apache', 'HAProxy', 'EVE-NG', 'Cisco', 'VLAN', 'OSPF', 'RAID', 'Hyper-V', 'VMware', 'Proxmox', 'PingCastle', 'Purple Knight', 'GLPI', 'systemd', 'rsyslog', 'SNMP', 'SpamAssassin', 'ClamAV', 'Roundcube', 'Certbot', 'WSUS', 'BitLocker', 'LAPS', 'RDS', 'DFS', 'IIS'];
    function techOf(txt) { return TECH.filter(function (t) { return new RegExp('(^|[^\\w-])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\w-])', 'i').test(txt); }); }
    var techCount = {};
    var letters = 'ABCDEFGH'.split('');
    function ruler() { return '<div class="nq-rul">' + letters.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</div>'; }
    function crops() { return '<i class="nq-crop nq-a"></i><i class="nq-crop nq-b"></i><i class="nq-crop nq-c"></i><i class="nq-crop nq-d"></i>'; }
    var cover = el('div', 'nq-sheet'); cover.id = 'garde';
    var rows = metas.slice(0, 6).map(function (m) { return '<div><small>' + esc(m[0]) + '</small><b>' + esc(m[1]) + '</b></div>'; }).join('');
    cover.innerHTML = crops() + '<div class="nq-sheet-in">' + ruler() + '<div class="nq-cover"><div class="nq-cover-l"><div class="nq-k">' + esc((kicker || 'Dossier de réalisation').toUpperCase()) + '</div><h1>' + esc(title) + '</h1>' + (subtitle ? '<div class="nq-s">' + esc(subtitle) + '</div>' : '') +
      '<div class="nq-idx"><div class="nq-idx-t">NOMENCLATURE DES PLANCHES</div></div></div>' +
      '<div class="nq-cart"><div class="nq-logo"><b>SUGIRA</b></div>' + rows +
      (hasAuthor ? '' : '<div><small>Réalisé par</small><b>Sugira Yannick</b></div>') +
      '<div><small>Dépôt</small><b>' + esc(repo) + '</b></div>' +
      (REV ? '<div><small>Dernière révision</small><b>' + REV + '</b></div>' : '') +
      '<div class="nq-two"><div><small>Planches</small><b>' + np + '</b></div><div><small>Figures</small><b class="nq-nf"></b></div></div>' +
      '<div class="nq-two"><div><small>Tableaux</small><b class="nq-nt"></b></div><div><small>Extraits de code</small><b class="nq-nc"></b></div></div>' +
      '<div><small>Code couleur des planches</small><div class="nq-sw">' + sections.map(function (s) { return '<i style="--c:' + s.c + '"></i>'; }).join('') + '</div></div></div></div></div>';
    app.appendChild(cover);
    var idx = cover.querySelector('.nq-idx'), tabs = el('nav', 'nq-tabs');
    sections.forEach(function (s, k) {
      var sh = el('section', 'nq-sheet'); sh.id = 'planche-' + s.n; sh.style.setProperty('--z', s.c);
      sh.innerHTML = crops() + '<div class="nq-sheet-in"><div class="nq-pl-h"><div class="nq-no"><small>PLANCHE</small>' + s.n + '</div><div class="nq-tt">' + esc(s.name) + '</div><div class="nq-cnt"></div></div><div class="nq-pl-band"></div></div>';
      var body = el('div', 'nx-body nq-pl-b'); sh.querySelector('.nq-sheet-in').appendChild(body); fill(s, body);
      var tg = techOf(body.textContent); tg.forEach(function (t) { techCount[t] = (techCount[t] || 0) + 1; });
      if (tg.length) { var tb = el('div', 'nq-pl-tags', tg.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('')); sh.querySelector('.nq-pl-band').after(tb); }
      sh.querySelector('.nq-cnt').innerHTML = '<b>' + s.f + '</b> fig. · <b>' + s.t + '</b> tab. · <b>' + s.cb + '</b> code<br>' + s.w + ' mots';
      sh.querySelector('.nq-sheet-in').appendChild(el('div', 'nq-pl-foot', '<span>' + esc(repo.toUpperCase()) + '</span><span>PLANCHE ' + s.n + ' / ' + pad(np - (sections[0].pre ? 1 : 0)) + '</span>'));
      app.appendChild(sh); s.el = sh;
      var a = el('a', null, '<b>PL-' + s.n + '</b><span>' + esc(s.name) + '</span><em>' + s.w + ' mots</em>'); a.style.setProperty('--c', s.c); a.href = '#planche-' + s.n; idx.appendChild(a);
      var t = el('a', null, s.n); t.style.setProperty('--c', s.c); t.href = '#planche-' + s.n; t.title = s.name; tabs.appendChild(t); s.tab = t;
    });
    var tk = Object.keys(techCount).sort(function (a, b) { return techCount[b] - techCount[a]; });
    if (tk.length) { var sk = el('div', 'nq-skills', '<small>Technologies · présence par planche</small><div class="nq-chips">' + tk.map(function (t) { return '<span>' + esc(t) + '<em>' + techCount[t] + '</em></span>'; }).join('') + '</div>'); cover.querySelector('.nq-cart .nq-logo').after(sk); }
    cover.querySelector('.nq-nf').textContent = stats.f; cover.querySelector('.nq-nt').textContent = stats.t; cover.querySelector('.nq-nc').textContent = stats.c;
    app.appendChild(tabs);
    var pin = el('div', 'nq-pin', 'PLANCHE <b class="nq-pos">—</b> / ' + pad(np - (sections[0].pre ? 1 : 0))); app.appendChild(pin);
    var setCur = function (k) {
      if (k === cur) return; cur = k;
      sections.forEach(function (s, j) { s.tab.classList.toggle('nq-on', j === k); });
      pin.querySelector('.nq-pos').textContent = k < 0 ? 'garde' : sections[k].n;
    };
  }
  /* éléments restés hors des sections (pied de page, simulateurs, exports) : regroupés en annexe */
  var OVL = /modal|overlay|fullscreen|lightbox|popup|loader/i, annex = [];
  function scan(x) {
    if (x === app || x === header || /^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(x.tagName) || OVL.test(typeof x.className === 'string' ? x.className : '')) return;
    if (x.contains(header)) { Array.prototype.slice.call(x.children).forEach(scan); return; }
    if (x.matches('nav,aside') || /sidebar|hamburger/i.test(x.className || '')) return;
    var c = x.cloneNode(true); c.querySelectorAll('nav,aside,button,script,style,[class*="sidebar"],[class*="nav"],[class*="loader"],[class*="hamburger"]').forEach(function (k) { k.remove(); });
    var txt = clean(c.textContent);
    if (txt.length < 40 || /addEventListener\(|document\.(getElementById|querySelector)/.test(txt)) return;
    annex.push(x);
  }
  Array.prototype.slice.call(B.children).forEach(scan);
  if (annex.length) {
    var ax = el('div', 'nq-annex nx-body'); ax.style.setProperty('--z', '#4af2c8');
    ax.appendChild(el('div', 'nq-annex-t', PROJ ? 'Annexes du dossier' : 'Compléments'));
    annex.forEach(function (x) { ax.appendChild(x); });
    if (PROJ) { var shA = el('section', 'nq-sheet'); shA.innerHTML = '<div class="nq-sheet-in"></div>'; ax.style.cssText += ';margin:0;border:0;padding:34px 52px 46px'; shA.firstChild.appendChild(ax); app.insertBefore(shA, app.querySelector('.nq-tabs')); }
    else { var endEl = app.querySelector('.nq-end'); endEl.parentNode.insertBefore(ax, endEl); }
  }
  navNodes.forEach(function (x) { keep.appendChild(x); });
  keep.appendChild(header); app.appendChild(keep);
  B.appendChild(app); R.classList.add('nx4', PROJ ? 'nx4-projet' : 'nx4-cours');

  function onScroll() {
    var y = scrollY + innerHeight * .3, k = PROJ ? -1 : 0;
    sections.forEach(function (s, j) { if (s.el.offsetTop <= y) k = j; });
    setCur(k);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  D.addEventListener('keydown', function (e) {
    if (/input|textarea|select/i.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key === 'j' ? cur + 1 : e.key === 'k' ? cur - 1 : null;
    if (k == null) return; k = Math.max(0, Math.min(sections.length - 1, k));
    scrollTo({ top: sections[k].el.offsetTop - 10, behavior: 'smooth' });
  });
})();
