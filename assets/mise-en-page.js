/* Mise en page commune : cours en plan de ligne, projets en dossier de planches. Le contenu de la page est conservé et seulement replacé. */
(function () { try { (function () {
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

  /* icônes : les pictogrammes d'origine sont redessinés au trait, dans la palette du site */
  var IP = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cross: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    box: '<rect x="4.5" y="4.5" width="15" height="15" rx="3"/>',
    warn: '<path d="M12 3.8L2.9 19.6h18.2z"/><path d="M12 10v4.4M12 17.1v.2"/>',
    dot: '<circle cx="12" cy="12" r="6" fill="currentColor"/>',
    ring: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
    shield: '<path d="M12 3l7.5 3v5.6c0 4.5-3.1 8-7.5 9.4-4.4-1.4-7.5-4.9-7.5-9.4V6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.6a4 4 0 018 0v2.9M12 14.5v2.2"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.9 12.1L19 4M15.5 7.5l2.5 2.5"/>',
    alarm: '<path d="M6.5 17v-5a5.5 5.5 0 0111 0v5M4.5 17h15v3h-15zM12 2.8v1.7M4.2 6.2l1.2 1.2M19.8 6.2l-1.2 1.2"/>',
    bolt: '<path d="M13.5 2.8L5.5 13.6h6l-1 7.6 8-10.8h-6z"/>',
    cycle: '<path d="M19.6 13a7.8 7.8 0 01-14 3.7M4.4 11A7.8 7.8 0 0118.4 7.3M18.8 3.6v4h-4M5.2 20.4v-4h4"/>',
    chart: '<path d="M4 20.2h16M7.5 16.5v-5M12 16.5V6.5M16.5 16.5V9.5"/>',
    book: '<path d="M5 18.5V5.6A1.6 1.6 0 016.6 4H19v13H6.6A1.6 1.6 0 005 18.6 1.6 1.6 0 006.6 20.2H19"/><path d="M9 8h6"/>',
    building: '<path d="M3.5 20.5h17M6 20.5V8.2L12 4l6 4.2v12.3M10 20.5v-4.8h4v4.8M9.5 11h.1M14.5 11h.1"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.6M12 18.4V21M3 12h2.6M18.4 12H21M5.6 5.6l1.9 1.9M16.5 16.5l1.9 1.9M5.6 18.4l1.9-1.9M16.5 7.5l1.9-1.9"/><circle cx="12" cy="12" r="6.4"/>',
    tool: '<path d="M14.8 4.2a4.3 4.3 0 00-5.3 5.5L3.8 15.4a1.9 1.9 0 002.8 2.8l5.7-5.7a4.3 4.3 0 005.5-5.3l-2.6 2.6-2.4-.4-.4-2.4z"/>',
    bulb: '<path d="M9.3 17.8h5.4M10.2 20.8h3.6M12 3.2a6 6 0 00-3.6 10.8c.7.6 1 1.3 1 2.1h5.2c0-.8.3-1.5 1-2.1A6 6 0 0012 3.2z"/>',
    ask: '<circle cx="12" cy="12" r="8.8"/><path d="M9.6 9.6a2.5 2.5 0 114 2c-.9.6-1.6 1.1-1.6 2.2M12 16.8v.2"/>',
    layers: '<path d="M12 3.5l8.5 4.6L12 12.7 3.5 8.1z"/><path d="M3.5 12.2l8.5 4.6 8.5-4.6M3.5 16.1l8.5 4.6 8.5-4.6"/>',
    pin: '<path d="M12 21s-6.4-5.9-6.4-11a6.4 6.4 0 0112.8 0c0 5.1-6.4 11-6.4 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clip: '<rect x="5" y="4.8" width="14" height="16" rx="2"/><path d="M9.3 3.2h5.4v3.2H9.3zM8.8 11h6.4M8.8 15h4.2"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3A4 4 0 0013 5.3l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    phone: '<path d="M5.2 4h3.6l1.9 4.6-2.3 1.5a10.6 10.6 0 005.5 5.5l1.5-2.3 4.6 1.9v3.6a1.8 1.8 0 01-1.9 1.8A15.7 15.7 0 013.4 5.9 1.8 1.8 0 015.2 4z"/>',
    flame: '<path d="M12 21a6 6 0 006-6c0-3.8-2.6-5.9-3.8-9-1 2.6-2.4 3.6-2.4 3.6S10.9 8 11 5.6C8.6 7.6 6 10.7 6 15a6 6 0 006 6z"/>',
    pack: '<path d="M12 3.2l8 4.4v8.8L12 20.8l-8-4.4V7.6z"/><path d="M4 7.6l8 4.4 8-4.4M12 12v8.8"/>',
    doc: '<path d="M6 3.2h8.2L18 7v13.8H6z"/><path d="M14 3.2V7h4M9 12h6M9 16h6"/>',
    folder: '<path d="M3.2 6.6A1.6 1.6 0 014.8 5h4.4l2 2.2h8a1.6 1.6 0 011.6 1.6v9.6a1.6 1.6 0 01-1.6 1.6H4.8a1.6 1.6 0 01-1.6-1.6z"/>',
    arrow: '<path d="M5.5 18.5l13-13M9 5.5h9.5V15"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16.2 14.1c2.7.4 4.8 2.7 4.8 5.6"/>',
    globe: '<circle cx="12" cy="12" r="8.8"/><path d="M3.2 12h17.6M12 3.2c2.4 2.4 3.6 5.4 3.6 8.8s-1.2 6.4-3.6 8.8c-2.4-2.4-3.6-5.4-3.6-8.8S9.6 5.6 12 3.2z"/>',
    plug: '<path d="M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 01-11 0zM12 16.5V21"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2L20.5 20.5"/>',
    server: '<rect x="3.5" y="4" width="17" height="6.4" rx="1.5"/><rect x="3.5" y="13.6" width="17" height="6.4" rx="1.5"/><path d="M7 7.2h.1M7 16.8h.1M11 7.2h6M11 16.8h6"/>',
    star: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    heart: '<path d="M12 20s-7.6-4.6-7.6-10.1A4.3 4.3 0 0112 7.3a4.3 4.3 0 017.6 2.6C19.6 15.4 12 20 12 20z"/>',
    door: '<path d="M6 20.5V3.5h12v17M3.5 20.5h17M14.5 12.2v.2"/>',
    mail: '<rect x="3" y="5.2" width="18" height="13.6" rx="2"/><path d="M3.6 6.6l8.4 6.8 8.4-6.8"/>',
    clock: '<circle cx="12" cy="12" r="8.8"/><path d="M12 7v5l3.2 2"/>',
    flag: '<path d="M5.5 21V3.8M5.5 4.2h12l-2.4 4 2.4 4h-12"/>',
    truck: '<path d="M2.8 6.8h10.6v9.6H2.8zM13.4 10h4l3 3.2v3.2h-7"/><circle cx="6.6" cy="17.6" r="1.8"/><circle cx="16.8" cy="17.6" r="1.8"/>',
    route: '<path d="M7 21L10.2 3M17 21L13.8 3M12 7v2M12 12.5v2M12 18v2"/>',
    case: '<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.2h6v2.3M3 12.6h18"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M8.5 20.2h7M12 16v4.2"/>',
    diamond: '<path d="M12 4.5l7.5 7.5-7.5 7.5L4.5 12z"/>'
  };
  var OK = '#16a34a', KO = '#ef4444', OR = '#f97316', YE = '#ca8a04', CY = '#0891b2', VI = '#a855f7';
  var EM = {
    '✅': ['check', OK], '✓': ['check', OK], '✔': ['check', OK], '☑': ['check', OK], '💚': ['heart', OK],
    '❌': ['cross', KO], '✗': ['cross', KO], '✘': ['cross', KO], '❎': ['cross', KO], '⛔': ['cross', KO], '🚫': ['cross', KO],
    '☐': ['box'], '⚠': ['warn', OR], '🚧': ['warn', OR], '❗': ['warn', KO], '❓': ['ask', CY], '❔': ['ask', CY],
    '🟢': ['dot', '#22c55e'], '🔴': ['dot', KO], '🟠': ['dot', OR], '🟡': ['dot', '#eab308'], '🔵': ['dot', CY], '⚫': ['dot', '#0d0d1e'], '⚪': ['ring'], '🟣': ['dot', VI],
    '🔘': ['ring'], '🔹': ['diamond', CY], '🔶': ['diamond', OR], '🔸': ['diamond', OR], '🔷': ['diamond', CY],
    '🎯': ['target', '#ec4899'], '🏁': ['flag'], '🚩': ['flag', KO], '📌': ['pin', KO], '📍': ['pin', KO],
    '🛡': ['shield', VI], '⚔': ['shield', VI], '🔐': ['lock', VI], '🔒': ['lock', VI], '🔓': ['lock', OR], '🔑': ['key', VI], '🗝': ['key', VI],
    '🚨': ['alarm', KO], '🔔': ['alarm', OR], '⚡': ['bolt', YE], '🔥': ['flame', OR], '💡': ['bulb', YE], '⭐': ['star', YE], '🌟': ['star', YE],
    '🔄': ['cycle'], '🔁': ['cycle'], '♻': ['cycle', OK], '📊': ['chart'], '📈': ['chart', OK], '📉': ['chart', KO],
    '📚': ['book'], '📖': ['book'], '📘': ['book'], '📋': ['clip'], '📝': ['doc'], '📜': ['doc'], '📄': ['doc'], '📑': ['doc'],
    '📂': ['folder'], '📁': ['folder'], '🗄': ['folder'], '🗂': ['folder'], '📦': ['pack'], '🧩': ['layers'], '🧠': ['layers'], '🗺': ['globe'],
    '🏗': ['building'], '🏛': ['building'], '🏭': ['building'], '🏢': ['building'], '🏪': ['building'], '🏰': ['building'], '🏘': ['building'], '🏙': ['building'], '🏠': ['building'],
    '👁': ['eye'], '👀': ['eye'], '🔍': ['search'], '🔎': ['search'], '🔬': ['search'], '🔦': ['search'], '🕵': ['search'],
    '⚙': ['gear'], '🛠': ['tool'], '🔧': ['tool'], '🔨': ['tool'], '🔗': ['link'], '🔌': ['plug'], '📞': ['phone'], '☎': ['phone'], '📠': ['phone'],
    '🖥': ['monitor'], '💻': ['monitor'], '🖨': ['server'], '📀': ['server'], '💾': ['server'], '🗃': ['server'],
    '🌐': ['globe'], '📡': ['globe'], '👥': ['users'], '👤': ['users'], '👩': ['users'], '👨': ['users'], '👮': ['users'], '🧑': ['users'],
    '💼': ['case'], '🚪': ['door'], '📧': ['mail'], '📥': ['mail'], '📤': ['mail'], '✉': ['mail'], '📨': ['mail'], '🕐': ['clock'], '⏱': ['clock'], '⏰': ['clock'], '⌛': ['clock'], '⏳': ['clock'],
    '🚀': ['arrow'], '✈': ['arrow'], '🚛': ['truck'], '🚗': ['truck'], '🚖': ['truck'], '🚲': ['truck'], '🚚': ['truck'], '🛣': ['route'], '🚦': ['route'],
    '➕': ['plus', OK], '➖': ['minus', KO]
  };
  var PAL = ['#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#9333ea', '#0d9488', '#db2777'], NAMES = Object.keys(IP);
  function ic(name, col, cls) {
    if (!col && !cls && name !== 'box' && name !== 'ring') col = PAL[NAMES.indexOf(name) % PAL.length];
    return '<span class="nq-ic' + (cls ? ' ' + cls : '') + '"' + (col ? ' style="--ic:' + col + '"' : '') + ' aria-hidden="true"><svg class="nq-i" viewBox="0 0 24 24">' + IP[name] + '</svg></span>';
  }
  var ONE = /([0-9#*])️?⃣|((?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}])(?:️|‍[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]️?|[\u{1F3FB}-\u{1F3FF}])*)|[\u{1F1E6}-\u{1F1FF}]{2}|️/gu;
  var KEEP = /^[➔-➿]$/;
  function iconize(root) {
    var tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, list = [];
    while ((t = tw.nextNode())) if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{20E3}\u{1F1E6}-\u{1F1FF}]/u.test(t.nodeValue)) list.push(t);
    list.forEach(function (t) {
      var p = t.parentNode; if (!p || !p.closest) return;
      if (p.closest('script,style,textarea,title,svg,option')) return;
      var src = p.closest('.mermaid,[class*="mermaid"]');
      var html = '', v = t.nodeValue, last = 0, m, hit = false;
      ONE.lastIndex = 0;
      while ((m = ONE.exec(v))) {
        var ch = m[2] ? String.fromCodePoint(m[2].codePointAt(0)) : '';
        if (ch && KEEP.test(ch) && !EM[ch]) continue;
        hit = true;
        html += esc(v.slice(last, m.index));
        if (!src) {
          if (m[1]) html += '<span class="nq-kc">' + esc(m[1]) + '</span>';
          else if (ch) { var e = EM[ch] || ['diamond']; html += ic(e[0], e[1]); }
        }
        last = m.index + m[0].length;
      }
      if (!hit) return;
      html += esc(v.slice(last));
      if (src) { t.nodeValue = v.replace(ONE, function (x, k, e) { var c = e ? String.fromCodePoint(e.codePointAt(0)) : ''; return c && KEEP.test(c) ? x : k ? k + '.' : ''; }); return; }
      var tmp = D.createElement('span'); tmp.innerHTML = html;
      var f = D.createDocumentFragment(); while (tmp.firstChild) f.appendChild(tmp.firstChild);
      p.replaceChild(f, t);
    });
  }
  function secIcon(name) {
    var k = [[/analogie/i, 'bulb'], [/vue d.ensemble|carte des concepts|sch[ée]ma/i, 'layers'], [/architecture|topologie/i, 'building'], [/fonctionnement|m[ée]canisme/i, 'gear'],
      [/protocole|standard|outil|service|commande/i, 'link'], [/id[ée]es? re[çc]ues|erreur|pi[èe]ge/i, 'warn'], [/d[ée]marche|d[ée]pannage|diagnostic|sc[ée]nario/i, 'search'],
      [/synth[èe]se|fiche|retenir|r[ée]sum[ée]/i, 'doc'], [/aller plus loin|extension/i, 'arrow'], [/objectif/i, 'target'], [/r[èe]gle|loi|s[ée]curit[ée]/i, 'shield'],
      [/exercice|lab|validation|quiz|question/i, 'ask'], [/[ée]quation|calcul|adress/i, 'chart'], [/introduction|pr[ée]ambule|d[ée]part|contexte/i, 'flag']];
    for (var i = 0; i < k.length; i++) if (k[i][0].test(name)) return k[i][1];
    return 'diamond';
  }
  iconize(B);
  /* sources des schémas, pour redessiner ceux qui étaient repliés au chargement */
  var MSRC = [];
  Array.prototype.forEach.call(D.querySelectorAll('.mermaid'), function (m) { MSRC.push([m, m.innerHTML]); });
  Array.prototype.forEach.call(D.querySelectorAll('li .nq-ic'), function (x) {
    var li = x.closest('li'), r = D.createRange(); r.setStart(li, 0); r.setEndBefore(x);
    if (!r.toString().trim()) li.classList.add('nq-lic');
  });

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
    '.nq-ic,html .nx-body .nq-ic{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em;margin:0 .32em 0 .05em;color:var(--ic,var(--zt,#0d0d1e))!important;background:none!important;padding:0!important;flex:none}.nq-ic svg{display:block;width:100%!important;height:100%!important;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;overflow:visible}',
    '.nx-body ul>li.nq-lic:not(svg *){padding-left:2px!important}.nx-body ul>li.nq-lic::before{display:none!important}',
    '.nx-body [class*="version-content"]:not(svg *){display:block!important}.nx-body [class*="version-tab"]{cursor:pointer}',
    'pre .nq-ic,[class*="code-block"] .nq-ic,[class*="terminal"] .nq-ic{--zt:#4af2c8}',
    '.nq-sign .nq-sic{width:.9em;height:.9em;margin-right:.45em;color:var(--z);vertical-align:-.1em}',
    '.nq-kc{display:inline-grid;place-items:center;min-width:1.35em;height:1.35em;padding:0 .2em;margin-right:.35em;border-radius:4px;background:var(--ink,#0d0d1e);color:#4af2c8;font:700 .72em/1 "JetBrains Mono",monospace;vertical-align:.08em}',
    ':root{--bg:#f5f6fa;--bg2:#ffffff;--bg3:#eceef5;--ln:rgba(13,13,30,.10);--ln2:rgba(13,13,30,.22);--p:#4af2c8;--pd:#0b8f72;--tx:#2b3544;--tx2:#5c6878;--tx3:#8892a2;--txb:#0d0d1e;--ink:#0d0d1e;--zt:color-mix(in srgb,var(--z,#4af2c8) 62%,#0d0d1e)}',
    '#nx4 [style*="--z"],#nx4 .nx-body{--zt:color-mix(in srgb,var(--z) 62%,#0d0d1e)}',
    'html.nx4 body>*:not(#nx4):not([class*="modal"]):not([class*="overlay"]):not([class*="fullscreen"]):not([class*="lightbox"]):not([class*="popup"]):not(svg):not(:has(>svg)):not(:has(>iframe[id^="i"])){display:none!important}',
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
    '.nq-tools{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 24px 10px}.nq-tools button{all:unset;cursor:pointer;text-align:center;padding:9px 6px;border:1px solid var(--ln2);border-radius:4px;font:600 13px/1.2 Rajdhani,sans-serif;color:var(--tx)}.nq-tools button:hover{border-color:var(--ink);color:var(--txb)}.nq-tools b{font:400 10px "JetBrains Mono",monospace;color:var(--tx3);margin-left:4px}',
    '.nq-due{margin:0 24px 12px;padding:9px 12px;border-radius:4px;background:#fff7ed;border:1px solid #fed7aa;font:400 11px/1.45 "JetBrains Mono",monospace;color:#9a3412;cursor:pointer}.nq-due:empty{display:none}',
    '.nq-st .nq-dueb{display:inline-block;margin-left:6px;font-style:normal;padding:0 5px;border-radius:3px;background:#f97316;color:#fff;font:700 9px/15px "JetBrains Mono",monospace;vertical-align:1px}',
    '.nq-acq .nq-sch{flex:1;text-align:right}.nq-acq .nq-sch b{color:var(--txb);font-weight:600}.nq-acq a{color:var(--tx3);cursor:pointer;text-decoration:underline;margin-left:10px}',
    '.nq-steps{display:inline-flex;gap:3px;margin-left:8px;vertical-align:middle}.nq-steps i{width:16px;height:5px;border-radius:2px;background:var(--ln2)}.nq-steps i.on{background:var(--z)}',
    'html.nq-rev .nq-sta.nq-shown .nx-body .nq-gap:not(.nq-open){color:transparent!important;background:repeating-linear-gradient(-45deg,var(--zl),var(--zl) 4px,color-mix(in srgb,var(--z) 30%,transparent) 4px,color-mix(in srgb,var(--z) 30%,transparent) 8px)!important;border-radius:3px;cursor:pointer;user-select:none}',
    'html.nq-rev .nq-sta.nq-shown .nx-body .nq-gap:not(.nq-open) *{visibility:hidden}',
    'html.nq-rev .nq-sta.nq-shown .nx-body .nq-gap.nq-open{outline:2px solid var(--z);outline-offset:1px}',
    '.nq-gapbar{display:none;margin:0 0 14px;padding:10px 14px;border:1px dashed var(--z);border-radius:6px;font:400 12px/1.4 "JetBrains Mono",monospace;color:var(--tx2)}html.nq-rev .nq-sta.nq-shown .nq-gapbar{display:flex;gap:14px;align-items:center}.nq-gapbar b{color:var(--txb)}.nq-gapbar button{all:unset;cursor:pointer;margin-left:auto;text-decoration:underline;color:var(--tx2)}',
    '.nq-mm{margin:26px 0 0;border:1px solid var(--ln);border-radius:8px;background:var(--bg2);overflow:hidden}.nq-mm-h{display:flex;align-items:center;padding:12px 18px;border-bottom:1px solid var(--ln);font:600 11px/1 "JetBrains Mono",monospace;letter-spacing:2px;text-transform:uppercase;color:var(--tx2)}.nq-mm-h button{all:unset;cursor:pointer;margin-left:auto;letter-spacing:0;text-transform:none;text-decoration:underline}',
    '.nq-mm.nq-closed .nq-mm-b{display:none}.nq-mm-b{position:relative;display:grid;grid-template-columns:170px minmax(0,1fr);gap:0 46px;padding:22px 22px 22px 18px;align-items:center}',
    '.nq-mm-b>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.nq-mm-b>svg path{fill:none;stroke-width:2;stroke-linecap:round}',
    '.nq-mm-root{align-self:center;padding:16px 14px;border-radius:8px;background:var(--ink);color:#eef4ff;font:700 15px/1.25 Rajdhani,sans-serif;text-align:center;position:relative;z-index:1}.nq-mm-root small{display:block;font:400 10px "JetBrains Mono",monospace;color:#4af2c8;margin-bottom:6px;letter-spacing:1px}',
    '.nq-mm-col{display:flex;flex-direction:column;gap:10px;position:relative;z-index:1}.nq-mm-row{display:grid;grid-template-columns:220px minmax(0,1fr);gap:0 34px;align-items:center}',
    '.nq-mm-n{cursor:pointer;padding:8px 12px;border-radius:6px;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);font:700 14px/1.2 Rajdhani,sans-serif;color:var(--txb);display:flex;gap:8px;align-items:center}.nq-mm-n em{font:700 10px "JetBrains Mono",monospace;font-style:normal;color:color-mix(in srgb,var(--c) 70%,#0d0d1e)}',
    '.nq-mm-l{display:flex;flex-wrap:wrap;gap:5px}.nq-mm-l span{cursor:pointer;padding:3px 9px;border-radius:12px;background:var(--bg3);border-left:3px solid var(--c);font:500 13px/1.35 Rajdhani,sans-serif;color:var(--tx)}.nq-mm-l span:hover,.nq-mm-n:hover{filter:brightness(.95);color:var(--txb)}',
    '@media(max-width:1100px){.nq-mm-b{grid-template-columns:1fr;gap:16px}.nq-mm-row{grid-template-columns:1fr;gap:6px}.nq-mm-b>svg{display:none}}',
    '.nq-fc{position:fixed;inset:0;z-index:9999;background:rgba(8,8,18,.96);display:none;place-items:center;padding:16px}.nq-fc.on{display:grid}',
    '.nq-fc-in{width:min(640px,100%);display:flex;flex-direction:column;gap:14px}.nq-fc-top{display:flex;justify-content:space-between;font:400 11px "JetBrains Mono",monospace;color:#8899aa}.nq-fc-top button{all:unset;cursor:pointer;color:#c8d5e0}',
    '.nq-card{min-height:280px;perspective:1400px;cursor:pointer}.nq-card-i{position:relative;min-height:280px;transition:transform .45s;transform-style:preserve-3d}.nq-card.flip .nq-card-i{transform:rotateY(180deg)}',
    '.nq-card-f,.nq-card-b{position:absolute;inset:0;backface-visibility:hidden;border-radius:10px;padding:30px 32px;display:flex;flex-direction:column;justify-content:center;gap:12px;overflow:auto}',
    '.nq-card-f{background:#fff;border-top:6px solid var(--c)}.nq-card-b{background:#12122a;color:#e6edf5;transform:rotateY(180deg);border-top:6px solid var(--c)}',
    '.nq-card small{font:400 10px "JetBrains Mono",monospace;letter-spacing:1.5px;text-transform:uppercase;color:#8892a2}.nq-card-f b{font:700 30px/1.15 Rajdhani,sans-serif;color:#0d0d1e}.nq-card-b p{margin:0;font:500 19px/1.55 Rajdhani,sans-serif}',
    '.nq-fc-act{display:flex;gap:10px}.nq-fc-act button{all:unset;cursor:pointer;flex:1;text-align:center;padding:12px;border-radius:6px;font:600 15px/1 Rajdhani,sans-serif}.nq-fc-act .nq-fc-ko{background:#ef4444;color:#fff}.nq-fc-act .nq-fc-ok{background:#4af2c8;color:#080812}.nq-fc-hint{text-align:center;font:400 11px "JetBrains Mono",monospace;color:#8899aa}',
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
    s.t = body.querySelectorAll('table').length; s.f = body.querySelectorAll('img,svg:not(.nq-i),.mermaid').length; s.cb = body.querySelectorAll('pre,[class*="code-block"]').length;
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
      sta.innerHTML = '<div class="nq-sign"><div class="nq-num">' + s.n + '</div><div class="nq-nm">' + ic(secIcon(s.name), null, 'nq-sic') + esc(s.name) + '</div><div class="nq-tm"></div></div><div class="nq-dir">' + (next ? 'Prochaine station : <b>' + esc(next.name) + '</b>' : 'Terminus') + '</div>';
      var body = el('div', 'nx-body'); sta.appendChild(body); fill(s, body); inn.appendChild(sta); s.el = sta;
      sta.querySelector('.nq-tm').innerHTML = Math.max(1, Math.round(s.w / 200)) + ' min<br>' + s.h3.length + ' arrêt' + (s.h3.length > 1 ? 's' : '');
      var rc = el('div', 'nq-recall', '<p>Avant de relire : restitue de mémoire ce que tu sais sur ' + (s.h3.length ? 'chacun de ces points.' : 'cette station.') + '</p>' + (s.h3.length ? '<ol>' + s.h3.map(function (h) { return '<li>' + esc(clean(h.textContent)) + '</li>'; }).join('') + '</ol>' : '') + '<button>Vérifier avec le cours</button>');
      rc.querySelector('button').onclick = function () { sta.classList.add('nq-shown'); };
      body.before(rc);
      var acq = el('div', 'nq-acq', '<button></button><span>Station ' + s.n + ' · ' + s.w + ' mots</span><span class="nq-sch"></span>');
      acq.querySelector('button').onclick = function () { press(k); }; sta.appendChild(acq);
      var st = el('div', 'nq-st', '<i></i><span><small>' + s.n + '</small>' + esc(s.name) + '<ol></ol></span>'); st.style.setProperty('--c', s.c);
      var ol = st.querySelector('ol');
      s.h3.forEach(function (h) { var li = el('li', null, esc(clean(h.textContent))); li.onclick = function (e) { e.stopPropagation(); scrollTo({ top: h.getBoundingClientRect().top + scrollY - 30, behavior: 'smooth' }); }; ol.appendChild(li); });
      st.onclick = function () { scrollTo({ top: sta.offsetTop - 10, behavior: 'smooth' }); };
      map.appendChild(st); s.st = st;
      var a = el('a', null, '<em>' + s.n + '</em>'); a.style.setProperty('--c', s.c); a.title = s.name; a.onclick = st.onclick; strip.appendChild(a);
    });
    var KEY = 'nx4-acquis-' + repo, done = {}, DAY = 864e5, IV = [1, 3, 7];
    try { done = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
    Object.keys(done).forEach(function (k) { if (typeof done[k] !== 'object') done[k] = { t: Date.now(), s: 0 }; });
    function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} paint(); }
    function mark(k, v) { if (v) done[k] = { t: Date.now(), s: 0 }; else delete done[k]; save(); }
    function dueAt(d) { return d.s >= IV.length ? Infinity : d.t + IV[d.s] * DAY; }
    function isDue(d) { return d && Date.now() >= dueAt(d) - 6 * 36e5; }
    function fdate(t) { var x = new Date(t); return pad(x.getDate()) + '/' + pad(x.getMonth() + 1); }
    function paint() {
      var due = [];
      sections.forEach(function (s, j) {
        var d = done[j], b = s.el.querySelector('.nq-acq button'), sch = s.el.querySelector('.nq-sch');
        s.st.classList.toggle('nq-ok', !!d); s.el.classList.toggle('nq-ok', !!d);
        var old = s.st.querySelector('.nq-dueb'); if (old) old.remove();
        var steps = '<span class="nq-steps">' + IV.map(function (v, i) { return '<i class="' + (d && d.s > i ? 'on' : '') + '" title="J+' + v + '"></i>'; }).join('') + '</span>';
        if (!d) { b.textContent = 'Marquer comme acquise'; sch.innerHTML = ''; return; }
        if (d.s >= IV.length) { b.textContent = 'Station ancrée'; sch.innerHTML = 'Révisions J+1, J+3 et J+7 faites' + steps + '<a>retirer</a>'; }
        else if (isDue(d)) {
          due.push(s); b.textContent = 'Révision J+' + IV[d.s] + ' faite';
          sch.innerHTML = '<b>À revoir aujourd\'hui</b> : mode révision, puis valide' + steps + '<a>retirer</a>';
          s.st.querySelector('small').insertAdjacentHTML('beforeend', '<em class="nq-dueb">J+' + IV[d.s] + '</em>');
        } else { b.textContent = 'Station acquise'; sch.innerHTML = 'Prochaine révision : <b>J+' + IV[d.s] + '</b>, le ' + fdate(dueAt(d)) + steps + '<a>retirer</a>'; }
        sch.querySelector('a').onclick = function () { mark(j, false); };
      });
      app.querySelector('.nq-nacq').textContent = Object.keys(done).length;
      var bx = app.querySelector('.nq-due');
      bx.innerHTML = due.length ? 'À revoir aujourd\'hui : station' + (due.length > 1 ? 's ' : ' ') + due.map(function (s) { return s.n; }).join(', ') : '';
      bx.onclick = function () { if (due.length) scrollTo({ top: due[0].el.offsetTop - 10, behavior: 'smooth' }); };
    }
    function press(k) {
      var d = done[k];
      if (!d) mark(k, true);
      else if (isDue(d)) { d.s++; d.t = Date.now(); save(); }
    }
    var rt = el('button', 'nq-rev-t', 'Mode révision'); app.querySelector('.nq-rail-bot').before(rt);
    rt.before(el('div', 'nq-due'));
    rt.onclick = function () { R.classList.toggle('nq-rev'); sections.forEach(function (s) { s.el.classList.remove('nq-shown'); }); rt.textContent = R.classList.contains('nq-rev') ? 'Quitter la révision' : 'Mode révision'; };
    var meta = app.querySelector('.nq-meta');
    var mm = metas.slice(0, 4).concat([['Stations', String(nb)], ['Lecture', '≈ ' + Math.max(1, Math.round(stats.w / 200)) + ' min']]);
    meta.innerHTML = mm.map(function (m) { return '<div>' + esc(m[0]) + '<b>' + esc(m[1]) + '</b></div>'; }).join('');
    var MEMO = function () {
      var SVGNS = 'http://www.w3.org/2000/svg';
      function txt(n) { return clean(n.textContent); }
      function before(root, node) { var r = D.createRange(); r.setStart(root, 0); r.setEndBefore(node); return clean(r.toString()); }
      /* 1. texte à trous : les mots en gras deviennent des zones à retrouver en révision */
      sections.forEach(function (s) {
        var body = s.el.querySelector('.nx-body');
        var gaps = Array.prototype.filter.call(body.querySelectorAll('strong,b'), function (g) {
          var t = txt(g); return t.length > 1 && t.length < 70 && !g.closest('pre,code,th,a,h1,h2,h3,h4,svg,.mermaid,[class*="mermaid"],.nq-chip') && !g.querySelector('strong,b');
        });
        if (!gaps.length) return;
        var bar = el('div', 'nq-gapbar', '<span>Retrouve chaque terme masqué avant de cliquer dessus</span><span>révélés <b class="nq-gn">0</b> / ' + gaps.length + '</span><button>Tout révéler</button>');
        body.before(bar);
        function count() { bar.querySelector('.nq-gn').textContent = body.querySelectorAll('.nq-gap.nq-open').length; }
        gaps.forEach(function (g) {
          g.classList.add('nq-gap');
          g.addEventListener('click', function (e) {
            if (!R.classList.contains('nq-rev') || !s.el.classList.contains('nq-shown') || g.classList.contains('nq-open')) return;
            e.preventDefault(); e.stopPropagation(); g.classList.add('nq-open'); count();
          }, true);
        });
        bar.querySelector('button').onclick = function () { gaps.forEach(function (g) { g.classList.add('nq-open'); }); count(); };
        s.resetGaps = function () { gaps.forEach(function (g) { g.classList.remove('nq-open'); }); count(); };
      });
      rt.addEventListener('click', function () { sections.forEach(function (s) { if (s.resetGaps) s.resetGaps(); }); });

      /* 2. cartes question / réponse tirées des couples « terme : définition » */
      var cards = [], seen = {};
      var GEN = /^(ex(emple)?|objectifs?|origine|causes?|cons[ée]quences?|solutions?|r[ée]sultats?|sympt[ôo]mes?|notes?|attention|astuces?|conseils?|important|remarques?|pens[ée]e correcte|mod[èe]le correct|r[ée]alit[ée]|mythe|illusion|v[ée]rit[ée]|cas d.usage( typique)?|(hypoth[èe]se|[ée]tape|phase|cas|sc[ée]nario) ?\d*|questions?|r[ée]ponses?|pourquoi|comment|avantages?|inconv[ée]nients?|limites?|risques?|pi[èe]ges?|erreurs?|corrections?|r[ée]flexe( senior)?|impact|diagnostic|v[ée]rification|action)$/i;
      function add(s, term, def, kind) {
        term = term.replace(/\s*[:：]\s*$/, '').trim(); def = def.replace(/^[\s:：\-–—→=]+/, '').trim();
        var key = term.toLowerCase();
        if (term.length < 2 || term.length > 140 || def.length < 12 || def.length > 340 || seen[key]) return;
        seen[key] = 1; cards.push({ s: s, t: term, d: def, k: kind });
      }
      sections.forEach(function (s) {
        var body = s.el.querySelector('.nx-body');
        Array.prototype.forEach.call(body.querySelectorAll('li,p'), function (n) {
          if (n.closest('pre,table,.nq-recall,.nq-gapbar,[class*="quiz"]')) return;
          var f = n.querySelector('strong,b'); if (!f || f.closest('li,p') !== n || before(n, f)) return;
          var c = n.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('ul,ol,.nq-ic'), function (x) { x.remove(); });
          var all = clean(c.textContent), term = txt(f);
          if (all.indexOf(term) !== 0) return;
          var rest = all.slice(term.length);
          if (!/[:：]\s*$/.test(term) && !/^\s*[:：\-–—→=]/.test(rest)) return;
          if (GEN.test(term.replace(/\s*[:：]\s*$/, ''))) {
            var hh = null; s.h3.forEach(function (h) { if (h.compareDocumentPosition(n) & 4) hh = h; });
            if (!hh) return; term = clean(hh.textContent) + ' · ' + term;
          }
          add(s, term, rest, '');
        });
        Array.prototype.forEach.call(body.querySelectorAll('table'), function (tb) {
          if (tb.closest('pre')) return;
          var rows = Array.prototype.slice.call(tb.rows); if (rows.length < 2 || rows[0].cells.length < 2) return;
          var head = Array.prototype.map.call(rows[0].cells, txt);
          rows.slice(1).forEach(function (r) {
            if (r.cells.length < 2) return;
            var c = Array.prototype.map.call(r.cells, txt);
            add(s, c[0], c.slice(1).map(function (v, i) { return head[i + 1] && head[i + 1] !== v ? head[i + 1] + ' : ' + v : v; }).join(' · '), head[0]);
          });
        });
      });
      var tools = el('div', 'nq-tools'); rt.before(tools);
      if (cards.length) {
        var fb = el('button', null, 'Flashcards<b>' + cards.length + '</b>'); tools.appendChild(fb);
        var fc = el('div', 'nq-fc', '<div class="nq-fc-in"><div class="nq-fc-top"><span class="nq-fc-p"></span><button>Fermer · Échap</button></div>' +
          '<div class="nq-card"><div class="nq-card-i"><div class="nq-card-f"><small></small><b></b></div><div class="nq-card-b"><small></small><p></p></div></div></div>' +
          '<div class="nq-fc-act"><button class="nq-fc-ko">À revoir · 1</button><button class="nq-fc-ok">Je savais · 2</button></div><div class="nq-fc-hint">Espace pour retourner la carte</div></div>');
        app.appendChild(fc);
        var q = [], ok = 0, card = fc.querySelector('.nq-card');
        function show() {
          if (!q.length) { card.classList.remove('flip'); card.style.setProperty('--c', '#4af2c8'); fc.querySelector('.nq-card-f small').textContent = 'Paquet terminé'; fc.querySelector('.nq-card-f b').textContent = ok + ' carte' + (ok > 1 ? 's' : '') + ' sue' + (ok > 1 ? 's' : '') + ' du premier coup sur ' + cards.length; fc.querySelector('.nq-fc-p').textContent = ''; return; }
          var c = cards[q[0]]; card.classList.remove('flip'); card.style.setProperty('--c', c.s.c);
          fc.querySelector('.nq-card-f small').textContent = 'Station ' + c.s.n + ' · ' + c.s.name + (c.k ? ' · ' + c.k : '');
          fc.querySelector('.nq-card-f b').textContent = c.t;
          fc.querySelector('.nq-card-b small').textContent = c.t; fc.querySelector('.nq-card-b p').textContent = c.d;
          fc.querySelector('.nq-fc-p').textContent = 'Reste ' + q.length + ' · sues ' + ok;
        }
        function open() { q = cards.map(function (c, i) { return i; }); for (var i = q.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = q[i]; q[i] = q[j]; q[j] = t; } ok = 0; fc.classList.add('on'); show(); }
        function close() { fc.classList.remove('on'); }
        function next(know) { if (!q.length) return close(); var c = q.shift(); if (know) { if (!cards[c].miss) ok++; } else { cards[c].miss = 1; q.splice(Math.min(q.length, 3), 0, c); } show(); }
        fb.onclick = function () { cards.forEach(function (c) { delete c.miss; }); open(); };
        card.onclick = function () { card.classList.toggle('flip'); };
        fc.querySelector('.nq-fc-top button').onclick = close;
        fc.querySelector('.nq-fc-ko').onclick = function () { next(false); };
        fc.querySelector('.nq-fc-ok').onclick = function () { next(true); };
        fc.addEventListener('click', function (e) { if (e.target === fc) close(); });
        D.addEventListener('keydown', function (e) {
          if (!fc.classList.contains('on')) return;
          e.stopImmediatePropagation();
          if (e.key === 'Escape') close(); else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); card.classList.toggle('flip'); }
          else if (e.key === '1') next(false); else if (e.key === '2') next(true);
        }, true);
      }

      /* 3. carte du module : stations et arrêts sur une seule vue */
      var mm = el('div', 'nq-mm', '<div class="nq-mm-h">Carte du module<button>Masquer</button></div><div class="nq-mm-b"><div class="nq-mm-root"><small>LIGNE ' + esc(line) + '</small>' + esc(title.length > 70 ? title.slice(0, 68) + '…' : title) + '</div><div class="nq-mm-col"></div></div>');
      var col = mm.querySelector('.nq-mm-col'), mb = mm.querySelector('.nq-mm-b'), rows = [];
      sections.forEach(function (s) {
        var row = el('div', 'nq-mm-row'); row.style.setProperty('--c', s.c);
        var n = el('div', 'nq-mm-n', '<em>' + s.n + '</em>' + esc(s.name)); n.onclick = function () { scrollTo({ top: s.el.offsetTop - 10, behavior: 'smooth' }); };
        var l = el('div', 'nq-mm-l');
        s.h3.forEach(function (h) { var c = el('span', null, esc(clean(h.textContent))); c.onclick = function () { scrollTo({ top: h.getBoundingClientRect().top + scrollY - 30, behavior: 'smooth' }); }; l.appendChild(c); });
        row.appendChild(n); row.appendChild(l); col.appendChild(row); rows.push([s, n, l]);
      });
      app.querySelector('.nq-meta').after(mm);
      var mkey = 'nx4-carte-' + repo, btn = mm.querySelector('.nq-mm-h button');
      try { if (localStorage.getItem(mkey) === '0') { mm.classList.add('nq-closed'); btn.textContent = 'Afficher'; } } catch (e) {}
      btn.onclick = function () { var c = mm.classList.toggle('nq-closed'); btn.textContent = c ? 'Afficher' : 'Masquer'; try { localStorage.setItem(mkey, c ? '0' : '1'); } catch (e) {} draw(); };
      var mt = el('button', null, 'Carte du module'); tools.appendChild(mt);
      mt.onclick = function () { if (mm.classList.contains('nq-closed')) btn.onclick(); scrollTo({ top: mm.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); };
      function draw() {
        var old = mb.querySelector('svg'); if (old) old.remove();
        if (mm.classList.contains('nq-closed') || getComputedStyle(mb).gridTemplateColumns.split(' ').length < 2) return;
        var sv = D.createElementNS(SVGNS, 'svg'), B0 = mb.getBoundingClientRect(), root = mb.querySelector('.nq-mm-root').getBoundingClientRect();
        function P(d, c) { var p = D.createElementNS(SVGNS, 'path'); p.setAttribute('d', d); p.setAttribute('stroke', c); sv.appendChild(p); }
        var x0 = root.right - B0.left, y0 = root.top + root.height / 2 - B0.top;
        rows.forEach(function (r) {
          var a = r[1].getBoundingClientRect(), x1 = a.left - B0.left, y1 = a.top + a.height / 2 - B0.top, mx = (x0 + x1) / 2;
          P('M' + x0 + ' ' + y0 + ' C' + mx + ' ' + y0 + ' ' + mx + ' ' + y1 + ' ' + x1 + ' ' + y1, r[0].c);
          if (!r[2].children.length) return;
          var b2 = r[2].getBoundingClientRect(), x2 = a.right - B0.left, x3 = b2.left - B0.left - 2, y3 = b2.top + b2.height / 2 - B0.top, m2 = (x2 + x3) / 2;
          P('M' + x2 + ' ' + y1 + ' C' + m2 + ' ' + y1 + ' ' + m2 + ' ' + y3 + ' ' + x3 + ' ' + y3, r[0].c);
        });
        mb.insertBefore(sv, mb.firstChild);
      }
      draw(); addEventListener('resize', draw); addEventListener('load', draw);
      if (D.fonts && D.fonts.ready) D.fonts.ready.then(draw);
    };
    paint();
    MEMO();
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
  /* plusieurs versions dans la même page : toutes restent lisibles, les onglets servent de renvoi */
  Array.prototype.forEach.call(app.querySelectorAll('[onclick*="Version("]'), function (t) {
    var m = t.getAttribute('onclick').match(/Version\(\s*['"]([\w-]+)['"]/), g = m && D.getElementById(m[1]);
    if (g) t.addEventListener('click', function () { setTimeout(function () { g.scrollIntoView({ behavior: 'smooth' }); }, 30); });
  });
  /* un schéma rendu deux fois laisse un encart d'erreur sous le bon dessin : on ne garde que le dessin */
  function purge() {
    Array.prototype.forEach.call(D.querySelectorAll('.mermaid svg[aria-roledescription="error"]'), function (e) {
      var m = e.closest('.mermaid');
      if (m && m.querySelector('svg:not([aria-roledescription="error"])')) e.remove();
    });
  }
  var nheal = 0;
  function heal() {
    if (!window.mermaid || !mermaid.render) return;
    MSRC.forEach(function (x) {
      var m = x[0];
      if (m.nxHeal || !m.offsetParent || !/Syntax error/.test(m.textContent)) return;
      m.nxHeal = 1;
      var t = D.createElement('textarea'); t.innerHTML = x[1];
      Promise.resolve(mermaid.render('nx-schema-' + (++nheal), t.value)).then(function (r) { m.innerHTML = r.svg || r; }).catch(function () {});
    });
  }
  D.addEventListener('click', function () { setTimeout(heal, 80); });
  addEventListener('load', function () { setTimeout(heal, 1500); });
  if (window.MutationObserver) new MutationObserver(function () { clearTimeout(purge.t); purge.t = setTimeout(purge, 60); }).observe(B, { childList: true, subtree: true });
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
})(); } finally { var w = document.getElementById('nx-wait'); if (w) w.remove(); } })();
