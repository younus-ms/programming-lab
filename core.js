// ==========================================================================
// مختبر البرمجة — المحرّك الأساسي (core)
// مسؤول عن: تسجيل المحطات، اللغة (عربي/إنجليزي + افتراضي قابل للضبط)،
// التنقّل، لوحة الكود مع تمييز السطر، أزرار التشغيل/الخطوة/الإعادة،
// لوحة المتغيّرات الحيّة، مكدّس الاستدعاء، المخرجات، ولوحة الرسم.
// كل محطة تسجّل نفسها بـ LAB.define، وبتستقبل كائن api لتبني واجهتها.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  LAB.define = function (s) { LAB.stations.push(s); };

  // مساعد تعريف المحطات: بيبني لوحة الرسم وبطاقات الأرقام ويوصّل إعادة الرسم
  // بحركة التنفيذ، فملف المحطة يبقى قصير: بيانات + دالة رسم واحدة.
  LAB.def = function (s) {
    var userInit = s.init;
    s.init = function (api) {
      var st = api.stage({ ratio: s.ratio || 0.6 });
      var metrics = {};
      (s.metrics || []).forEach(function (m) { metrics[m.key] = api.metric({ label: m.label, unit: m.unit }); });
      api.metrics = metrics;
      function redraw() {
        var snap = api.snap();
        if (!snap) return;
        try { s.draw(st.ctx, st.w, st.h, snap, api, metrics); } catch (e) { console.error('draw failed station ' + s.num, e); }
      }
      api.redraw = redraw;
      api.onStep(redraw);
      if (s.setup) { try { s.setup(api, redraw); } catch (e) { console.error(e); } }
      if (userInit) userInit(api, redraw);
    };
    LAB.define(s);
  };

  // ------------------------------ اللغة ---------------------------------
  var LS_LANG = 'plab.lang';
  var LS_DEF = 'plab.def';
  // الافتراضي القابل للضبط: يُقرأ من localStorage (plab.def)، وإلا العربية.
  // الطالب يقدر يغيّره من زر الإعدادات، والاختيار الحالي (?lang أو الزر) بيغلب.
  LAB.defaultLang = (function () {
    try { var d = localStorage.getItem(LS_DEF); return d === 'en' || d === 'ar' ? d : 'ar'; } catch (e) { return 'ar'; }
  })();
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || LAB.defaultLang; } catch (e) { return LAB.defaultLang; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };

  // اتجاه المستند كله يتبع اللغة: عربي = rtl، إنجليزي = ltr.
  // من غير ده، أي نص إنجليزي جوه صفحة rtl بيتقلب ترتيب ترقيمه (نقطة أو قوسين في مكان غلط).
  (function () {
    try {
      var h = document.documentElement;
      h.setAttribute('dir', LAB.lang === 'ar' ? 'rtl' : 'ltr');
      h.setAttribute('lang', LAB.lang === 'ar' ? 'ar' : 'en');
    } catch (e) {}
  })();
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  // --------------------------- التصنيفات --------------------------------
  // 18 موضوعًا من برief المهمة + تصنيف «مختلط» لمحطات الختام.
  LAB.CATS = [
    { id: 'vars', ar: 'المتغيّرات والأنواع', en: 'Variables & types', color: '#4ad2c0' },
    { id: 'loops', ar: 'الشروط والحلقات', en: 'Conditions & loops', color: '#5bd97a' },
    { id: 'funcs', ar: 'الدوال والتكرار', en: 'Functions & recursion', color: '#7c8cf8' },
    { id: 'lists', ar: 'المصفوفات والقوائم', en: 'Arrays & lists', color: '#f7b23f' },
    { id: 'dicts', ar: 'القواميس والتجزئة', en: 'Dictionaries & hashing', color: '#e07be0' },
    { id: 'memory', ar: 'المؤشرات والذاكرة', en: 'Pointers & memory', color: '#ef6472' },
    { id: 'objects', ar: 'الكائنات والوراثة', en: 'Objects & inheritance', color: '#8ed0ff' },
    { id: 'errors', ar: 'الأخطاء والاستثناءات', en: 'Errors & exceptions', color: '#ffa06b' },
    { id: 'files', ar: 'الملفات والإدخال/الإخراج', en: 'Files & I/O', color: '#b8d46a' },
    { id: 'concurrency', ar: 'التزامن', en: 'Concurrency', color: '#6ee7d7' },
    { id: 'network', ar: 'الشبكات', en: 'Networking', color: '#4aa8e0' },
    { id: 'db', ar: 'قواعد البيانات', en: 'Databases', color: '#c9a0ff' },
    { id: 'complexity', ar: 'التعقيد و Big-O', en: 'Complexity & Big-O', color: '#ffcf6b' },
    { id: 'sorting', ar: 'الترتيب والبحث', en: 'Sorting & searching', color: '#66d9c0' },
    { id: 'trees', ar: 'الأشجار والرسوم البيانية', en: 'Trees & graphs', color: '#79c0ff' },
    { id: 'crypto', ar: 'التشفير', en: 'Cryptography', color: '#ff9f7a' },
    { id: 'testing', ar: 'الاختبارات', en: 'Testing', color: '#9be36b' },
    { id: 'patterns', ar: 'أنماط التصميم', en: 'Design patterns', color: '#f2a1c0' },
    { id: 'mixed', ar: 'تركيبات ختامية', en: 'Mixed capstones', color: '#a3b6d0' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#93a6c0' };
  };

  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    step: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5v14"/><path d="M18 5l-8 7 8 7z" fill="currentColor"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 5 8.5l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10.5 4.6V4a2 2 0 1 1 4 0v.1A1.6 1.6 0 0 0 17 5.9l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>'
  };
  LAB.ICON = ICON;

  var app = document.getElementById('app');
  var rafId = null, cleanupFns = [], stageRefs = [];
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
    if (window.__plabTimer) { clearInterval(window.__plabTimer); window.__plabTimer = null; }
  }

  /* ------------------------------ أدوات الرسم ------------------------------ */
  // مساعدات رسم مشتركة: صناديق، أسهم، نصوص. الاتجاه يُضبط حسب نوع النص
  // (كود وأرقام = LTR، عربي = RTL) حتى لا يتشوّه الترتيب داخل canvas.
  var viz = {
    text: function (ctx, x, y, str, o) {
      o = o || {};
      ctx.save();
      ctx.font = (o.bold ? '700 ' : (o.weight || '500 ')) + (o.size || 11) + 'px ' + (o.mono ? '"JetBrains Mono",Consolas,monospace' : '"Noto Kufi Arabic",system-ui,sans-serif');
      ctx.fillStyle = o.color || '#a9bad2';
      ctx.textAlign = o.align || 'left';
      ctx.textBaseline = o.base || 'middle';
      ctx.direction = o.dir || (function (t) {
        var ar = (String(t).match(/[\u0600-\u06FF]/g) || []).length;
        var la = (String(t).match(/[A-Za-z]/g) || []).length;
        return ar > la ? 'rtl' : 'ltr';
      })(str);
      ctx.fillText(String(str), x, y);
      ctx.restore();
    },
    box: function (ctx, x, y, w, h, o) {
      o = o || {};
      ctx.save();
      var r = o.r == null ? 7 : o.r;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
      else ctx.rect(x, y, w, h);
      if (o.fill !== false) { ctx.fillStyle = o.fill || 'rgba(20,34,52,.9)'; ctx.fill(); }
      if (o.stroke !== false) { ctx.strokeStyle = o.stroke || 'rgba(45,70,98,.9)'; ctx.lineWidth = o.lw || 1; ctx.stroke(); }
      ctx.restore();
      if (o.label != null) viz.text(ctx, o.labelX != null ? o.labelX : x + w / 2, o.labelY != null ? o.labelY : y + h / 2, o.label, { align: o.align || 'center', size: o.size || 11, color: o.color || '#dbe8fb', mono: o.mono, bold: o.bold, dir: o.dir });
      if (o.sub != null) viz.text(ctx, x + w / 2, y + h - 8, o.sub, { align: 'center', size: o.subSize || 9.5, color: o.subColor || '#6f8199' });
    },
    line: function (ctx, x1, y1, x2, y2, color, width) {
      ctx.save();
      ctx.strokeStyle = color || 'rgba(120,160,200,.7)';
      ctx.lineWidth = width || 1.2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.restore();
    },
    arrow: function (ctx, x1, y1, x2, y2, o) {
      o = o || {};
      ctx.save();
      ctx.strokeStyle = o.color || 'rgba(120,160,200,.7)';
      ctx.lineWidth = o.lw || 1.4;
      if (o.dash) ctx.setLineDash(o.dash);
      ctx.beginPath();
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      if (o.curve) { ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx + (o.cx || 0), my + (o.cy || 0), x2, y2); }
      else { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); }
      ctx.stroke();
      ctx.setLineDash([]);
      var ang = Math.atan2(y2 - y1, x2 - x1);
      var hd = o.head || 6;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - hd * Math.cos(ang - 0.4), y2 - hd * Math.sin(ang - 0.4));
      ctx.lineTo(x2 - hd * Math.cos(ang + 0.4), y2 - hd * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fillStyle = o.color || 'rgba(120,160,200,.7)';
      ctx.fill();
      if (o.label) viz.text(ctx, mx + (o.lx || 0), my + (o.ly || -6), o.label, { align: 'center', size: o.size || 9.5, color: o.color || '#8fa7c2' });
      ctx.restore();
    },
    clear: function (ctx, w, h) {
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#070e18'); g.addColorStop(1, '#050a12');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    },
    // شريط عنوان صغير أعلى اللوحة
    title: function (ctx, x, y, str, color) {
      viz.text(ctx, x, y, str, { size: 10.5, color: color || '#6f8199', bold: true });
    }
  };
  LAB.viz = viz;

  /* ------------------------------ مكوّنات ------------------------------ */
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.56;
    var api = {
      ctx: ctx, canvas: cv,
      get w() { return W; }, get h() { return H; },
      fit: fit
    };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(280, Math.round(r.width));
      H = Math.max(160, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (o.onDraw) o.onDraw(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').textContent = LAB.pick(o.label);
    if (o.unit) unitEl.textContent = LAB.pick(o.unit);
    return {
      el: tile,
      set: function (v, unit) {
        numEl.textContent = '\u2066' + v + '\u2069';
        if (unit != null) unitEl.textContent = unit;
      },
      tone: function (c) { numEl.style.color = c || ''; }
    };
  }

  var ui = {
    slider: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      d.innerHTML = '<div class="ctl-head"><span class="ctl-label"></span><span class="ctl-val"></span></div>';
      d.querySelector('.ctl-label').textContent = LAB.pick(o.label);
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      d.appendChild(inp);
      panel.appendChild(d);
      var fmt = o.format || function (v) { return LAB.fmt(v, o.digits); };
      function show() { valEl.textContent = fmt(Number(inp.value)); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return { input: inp, set: function (v) { inp.value = v; show(); }, get value() { return Number(inp.value); } };
    },
    segmented: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var head = document.createElement('div');
      head.className = 'ctl-head';
      head.innerHTML = '<span class="ctl-label"></span>';
      head.querySelector('.ctl-label').textContent = LAB.pick(o.label);
      d.appendChild(head);
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      panel.appendChild(d);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return { select: function (v) { var k = o.options.map(function (x) { return x.value; }).indexOf(v); btns.forEach(function (x, j) { x.classList.toggle('on', j === k); }); } };
    },
    toggle: function (panel, o) {
      var state = !!o.value;
      var h = ui.segmented(panel, {
        label: o.label,
        value: state ? 'on' : 'off',
        options: [{ value: 'on', label: o.onLabel || { ar: 'مفعّل', en: 'On' } }, { value: 'off', label: o.offLabel || { ar: 'متوقف', en: 'Off' } }],
        onchange: function (v) { state = v === 'on'; if (o.onchange) o.onchange(state); }
      });
      return { get value() { return state; }, set: function (v) { state = !!v; h.select(state ? 'on' : 'off'); } };
    },
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (h) { b.innerHTML = h; } };
    },
    text: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      d.innerHTML = '<div class="ctl-head"><span class="ctl-label"></span></div>';
      d.querySelector('.ctl-label').textContent = LAB.pick(o.label);
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 60;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      panel.appendChild(d);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    }
  };

  /* ------------------------------ الصفحة الرئيسية ------------------------------ */
  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" data-cat="' + (s.category || '') + '" href="#/s' + s.num + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.spark) + '</span></div>' +
      '<h3>' + LAB.pick(s.title) + '</h3><p>' + LAB.pick(s.card) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ICON.next + '</span></a>';
  }

  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '') + ' ' + s.num).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');
    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' + LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.filter(function (c) {
        return LAB.stations.some(function (s) { return s.category === c.id; });
      }).map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' + LAB.pick(c) + '</button>';
      }).join('');
    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · الكود بيشتغل فعلًا', '100 STATIONS · THE CODE REALLY RUNS') + '</span>' +
      '<h1>' + LAB.t('مئة فكرة برمجية… <em>تشغّلها سطر سطر</em>', 'A hundred programming ideas… <em>you run line by line</em>') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'كل محطة فيها برنامج حقيقي بيتنفّذ قدامك: تضغط خطوة فينفّذ سطر واحد، وتشوف المتغيّرات ومكدّس الاستدعاء والذاكرة بيتغيّروا، مع رسم بيوضّح اللي بيحصل جوه.',
        'Every station holds a real program that runs in front of you: press step to execute one line, watch the variables, the call stack and memory change, and see a drawing of what happens inside.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div></section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده.', 'No station matches that.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر البرمجة', 'Programming Lab') + '</b> — ' +
      LAB.t('أداة تعليم، مش بديل عن كتاب.', 'a teaching tool, not a textbook.') + '</span>' +
      '<span>' + LAB.t('كل برنامج بيتنفّذ بمفسّر مدمج · الرسومات توضيحية', 'every program runs on a built-in interpreter · drawings are schematics') + '</span></div></footer></main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  /* ------------------------------ صفحة المحطة ------------------------------ */
  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');
    var c = LAB.cat(s.category);
    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + c.color + '18;border-color:' + c.color + '55;color:' + c.color + '">' + LAB.pick(c) + '</span>' +
      '<span class="pill">' + LAB.t('كود حقيقي بيتنفّذ', 'real code, really running') + '</span>' +
      '<span>' + LAB.pick(s.subtitle || { ar: '', en: '' }) + '</span></div>' +
      '<h1>' + LAB.pick(s.title) + '</h1>' +
      '<p class="fact" dir="' + (LAB.lang === 'ar' ? 'rtl' : 'ltr') + '">' + LAB.pick(s.fact) + '</p>' +
      '<div class="lab">' +
      '<section class="card">' +
      '<div class="card-h"><span class="fname">main.py</span><span>' + LAB.t('Python مصغّر', 'mini-Python') + '</span>' +
      '<span class="right"><span class="pill" id="statusPill">' + LAB.t('جاهز', 'ready') + '</span></span></div>' +
      '<div class="code" id="codeEl"></div>' +
      '<div class="runbar">' +
      '<button class="btn pri" id="runBtn">' + ICON.play + '<span>' + LAB.t('تشغيل', 'Run') + '</span></button>' +
      '<button class="btn" id="stepBtn">' + ICON.step + '<span>' + LAB.t('خطوة', 'Step') + '</span></button>' +
      '<button class="btn ghost" id="resetBtn">' + ICON.reset + '<span>' + LAB.t('إعادة', 'Reset') + '</span></button>' +
      '<span class="spd"><span>' + LAB.t('السرعة', 'Speed') + '</span><input type="range" id="spdEl" min="0" max="6" step="1" value="3"></span>' +
      '</div>' +
      '<div class="console" id="outEl"><span class="empty">' + LAB.t('المخرجات هتظهر هنا', 'output appears here') + '</span></div>' +
      '</section>' +
      '<section class="card">' +
      '<div class="card-h"><span>' + LAB.t('الرسم الحي', 'LIVE VIEW') + '</span><span class="right fname" id="lineTag"></span></div>' +
      '<div class="stage"></div>' +
      '<div class="metrics"></div>' +
      '<div class="panel"></div>' +
      '</section>' +
      '</div>' +
      '<div class="state">' +
      '<section class="card"><div class="card-h"><span>' + LAB.t('المتغيّرات', 'VARIABLES') + '</span><span class="right" id="varCount"></span></div>' +
      '<div id="varsEl" style="padding:6px 4px 10px"></div></section>' +
      '<section class="card"><div class="card-h"><span>' + LAB.t('مكدّس الاستدعاء', 'CALL STACK') + '</span><span class="right" id="depthTag"></span></div>' +
      '<div class="stackwrap" id="stackEl"></div></section>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      '<div class="station-foot"><span>' + LAB.t('المرجع', 'Reference') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.t('الكود بيتنفّذ بمفسّر LabLang المدمج · الرسم توضيحي مبسّط', 'code runs on the built-in LabLang interpreter · drawing is a simplified schematic') + '</span></div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تلوين بسيط للكود: كلمات مفتاحية، نصوص، أرقام، تعليقات
  function highlight(code) {
    var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    return code.split('\n').map(function (line) {
      var out = '';
      var i = 0;
      var kw = /^(if|elif|else|while|for|in|def|return|break|continue|pass|try|except|finally|raise|class|and|or|not|True|False|None|is|import|from|as|global)\b/;
      while (i < line.length) {
        var rest = line.slice(i);
        var m;
        if (rest[0] === '#') { out += '<span class="cmt">' + esc(rest) + '</span>'; break; }
        if ((m = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/.exec(rest))) { out += '<span class="st">' + esc(m[0]) + '</span>'; i += m[0].length; continue; }
        if ((m = /^\b\d+(?:\.\d+)?\b/.exec(rest))) { out += '<span class="nu">' + esc(m[0]) + '</span>'; i += m[0].length; continue; }
        if ((m = kw.exec(rest))) { out += '<span class="kw">' + esc(m[0]) + '</span>'; i += m[0].length; continue; }
        out += esc(rest[0]); i++;
      }
      return out;
    });
  }

  function initStation(num) {
    var s = byNum(num);
    var codeEl = document.getElementById('codeEl');
    var outEl = document.getElementById('outEl');
    var varsEl = document.getElementById('varsEl');
    var stackEl = document.getElementById('stackEl');
    var statusPill = document.getElementById('statusPill');
    var lineTag = document.getElementById('lineTag');
    var varCount = document.getElementById('varCount');
    var depthTag = document.getElementById('depthTag');
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');

    var state = {
      code: typeof s.code === 'string' ? s.code : '',
      vm: null,
      snap: null,
      playing: false,
      speed: 3,
      onStep: null,
      renderVars: null,
      renderStack: null,
      prev: {},
      fs: s.fs || null
    };

    function codeLines() {
      var lines = highlight(state.code);
      codeEl.innerHTML = lines.map(function (l, i) {
        return '<div class="ln" data-line="' + (i + 1) + '"><span class="no">' + (i + 1) + '</span><span class="tx">' + (l || ' ') + '</span></div>';
      }).join('');
    }

    function markLine(n) {
      var prev = codeEl.querySelector('.ln.hit');
      if (prev) prev.classList.remove('hit');
      var el = codeEl.querySelector('.ln[data-line="' + n + '"]');
      if (el) {
        el.classList.add('hit');
        var top = el.offsetTop - codeEl.clientHeight / 2 + el.clientHeight;
        if (top > 0 || top < codeEl.scrollHeight - codeEl.clientHeight) codeEl.scrollTop = Math.max(0, top);
      }
      lineTag.textContent = n ? 'line ' + n : '';
    }

    function valClass(v) {
      if (typeof v === 'string') return 's';
      if (typeof v === 'boolean') return 'b';
      if (typeof v === 'number') return 'n';
      return '';
    }

    function renderVarsDefault(snap) {
      var rows = [];
      var frames = snap.frames;
      var cur = frames[frames.length - 1];
      function push(scope, vars, label) {
        Object.keys(vars).forEach(function (k) {
          if (k === '__parent' || k === 'self') return;
          var v = vars[k];
          if (v && v.__fn) return;
          if (v && v.__class) return;
          var txt = window.ProgLab.repr(v);
          if (txt.length > 90) txt = txt.slice(0, 88) + '…';
          var changed = state.prev[scope + k] !== txt;
          rows.push('<tr><td class="nm">' + k + '<div class="ty">' + label + ' · ' + window.ProgLab.typeName(v) + '</div></td>' +
            '<td class="vl ' + valClass(v) + (changed ? ' new' : '') + '">' + txt.replace(/</g, '&lt;') + '</td></tr>');
          state.prev[scope + k] = txt;
        });
      }
      if (cur.vars === snap.globals) push('G.', snap.globals, 'module');
      else { push('L.', cur.vars, cur.name); push('G.', snap.globals, 'global'); }
      varsEl.innerHTML = rows.length ? '<table class="vars">' + rows.join('') + '</table>'
        : '<div style="padding:12px;color:#6f8199;font-size:12.5px">' + LAB.t('مفيش متغيّرات لسه — اضغط «خطوة».', 'No variables yet — press Step.') + '</div>';
      varCount.textContent = rows.length + ' ' + LAB.t('متغيّر', 'vars');
    }

    function renderStackDefault(snap) {
      var html = snap.frames.map(function (f, i) {
        var keys = Object.keys(f.vars).filter(function (k) { return k !== '__parent' && k !== 'self'; });
        var vals = keys.slice(0, 4).map(function (k) {
          var v = f.vars[k];
          if (v && (v.__fn || v.__class)) return '';
          var t = window.ProgLab.repr(v);
          if (t.length > 22) t = t.slice(0, 20) + '…';
          return '<span class="k">' + k + '</span>=' + t;
        }).filter(Boolean).join(' · ');
        return '<div class="frame' + (i === snap.frames.length - 1 ? ' cur' : '') + '">' +
          '<div class="fh"><span>' + (i + 1) + '. ' + f.name + '</span><span class="ln">line ' + f.line + '</span></div>' +
          '<div class="fv">' + (vals || '<span style="color:#40566f">—</span>') + '</div></div>';
      }).join('');
      stackEl.innerHTML = html || '<div style="color:#6f8199;font-size:12.5px">—</div>';
      depthTag.textContent = LAB.t('العمق', 'depth') + ' ' + (snap.frames.length - 1);
    }

    function renderConsole(snap) {
      var lines = snap.out.map(function (l) {
        return '<div class="ol"><span class="prompt">›</span> ' + l.replace(/</g, '&lt;') + '</div>';
      });
      if (snap.error) lines.push('<div class="ol err">' + snap.error.type + ': ' + String(snap.error.message).replace(/</g, '&lt;') + (snap.error.line ? ' (line ' + snap.error.line + ')' : '') + '</div>');
      outEl.innerHTML = lines.length ? lines.join('') : '<span class="empty">' + LAB.t('المخرجات هتظهر هنا', 'output appears here') + '</span>';
      outEl.scrollTop = outEl.scrollHeight;
    }

    function render() {
      var snap = state.snap;
      if (!snap) return;
      markLine(snap.line);
      (state.renderVars || renderVarsDefault)(snap);
      (state.renderStack || renderStackDefault)(snap);
      renderConsole(snap);
      if (snap.error) { statusPill.textContent = LAB.t('خطأ', 'error'); statusPill.style.color = '#ff8b96'; }
      else if (snap.done) { statusPill.textContent = LAB.t('خلص', 'finished'); statusPill.style.color = '#5bd97a'; }
      else if (state.playing) { statusPill.textContent = LAB.t('بيشتغل…', 'running…'); statusPill.style.color = '#4ad2c0'; }
      else { statusPill.textContent = LAB.t('متوقف', 'paused'); statusPill.style.color = '#a9bad2'; }
      if (state.onStep) { try { state.onStep(snap); } catch (e) { console.error(e); } }
    }

    function reset() {
      state.prev = {};
      if (window.__plabTimer) { clearInterval(window.__plabTimer); window.__plabTimer = null; }
      state.playing = false;
      var fs = {};
      if (state.fs) Object.keys(state.fs).forEach(function (k) { fs[k] = state.fs[k].slice(); });
      try {
        state.vm = window.ProgLab.VM(state.code, { fs: fs });
        state.vm.start();
        state.snap = state.vm.snapshot();
      } catch (e) {
        state.snap = { line: 0, steps: 0, done: true, error: { type: 'SyntaxError', message: String(e.message || e), line: (String(e.message).match(/line (\d+)/) || [])[1] }, frames: [], globals: {}, out: [], heap: [], notes: [] };
      }
      render();
    }

    function stepOnce() {
      if (!state.vm) reset();
    // للفحص الآلي: ?autorun=1 بينفّذ البرنامج لآخره بعد التحميل مباشرة
    try {
      if (/[?&]autorun=1/.test(location.search)) api.runToEnd(4000);
    } catch (e) {}
      if (state.snap && state.snap.done) return false;
      state.snap = state.vm.step();
      render();
      return !state.snap.done;
    }

    function setSpeed(v) {
      state.speed = v;
      // السرعة: 0 = خطوة كل 700ms ... 6 = أسرع ما يمكن تقريبًا (30ms)
      var map = [700, 420, 260, 160, 90, 45, 20];
      if (state.playing) startPlaying();
      return map[v];
    }

    function startPlaying() {
      if (window.__plabTimer) clearInterval(window.__plabTimer);
      state.playing = true;
      var map = [700, 420, 260, 160, 90, 45, 20];
      window.__plabTimer = setInterval(function () {
        if (!stepOnce()) { clearInterval(window.__plabTimer); window.__plabTimer = null; state.playing = false; render(); }
      }, map[state.speed]);
      render();
    }

    // ------------------------------ واجهة المحطة ------------------------------
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, lang: LAB.lang, num: num, station: s, ui: ui, viz: viz,
      panel: panelEl,
      stage: function (o) {
        o = o || {};
        // إعادة رسم المحطة عند تغيّر حجم اللوحة: نمرّر onDraw للمحرّك
        return makeStage(stageEl, { ratio: o.ratio, onDraw: function (ctx, w, h) {
          if (state.onStep && state.snap) { try { state.onStep(state.snap); } catch (e) {} }
          if (o.onDraw) o.onDraw(ctx, w, h);
        } });
      },
      metric: function (o) { return makeMetric(metricsEl, o); },
      setTakeaway: function (html) { takeEl.innerHTML = html; },
      code: function (txt) { state.code = txt; codeLines(); reset(); },
      get vm() { return state.vm; },
      snap: function () { return state.snap; },
      onStep: function (fn) { state.onStep = fn; if (state.snap) fn(state.snap); },
      renderVars: function (fn) { state.renderVars = fn; },
      renderStack: function (fn) { state.renderStack = fn; },
      reset: reset,
      step: stepOnce,
      run: function () { reset(); startPlaying(); },
      // تشغيل لآخر البرنامج: بنمرّر كل خطوة على دالة رسم المحطة (عشان الرسومات
      // اللي بتعتمد على لحظة معيّنة، زي عمق المكدّس)، وبعدين رسمة كاملة في الآخر.
      runToEnd: function (limit) {
        reset();
        var n = 0;
        while (!state.snap.done && n++ < (limit || 5000)) {
          state.snap = state.vm.step();
          if (state.onStep) { try { state.onStep(state.snap); } catch (e) {} }
        }
        render();
      },
      setSpeed: setSpeed,
      setFs: function (fs) { state.fs = fs; reset(); },
      // أدوات مساعدة للمحطات: الحصول على قيمة متغيّر عام بعد التنفيذ
      value: function (name) { return state.snap && state.snap.globals ? state.snap.globals[name] : undefined; }
    };

    codeLines();
    document.getElementById('runBtn').addEventListener('click', function () {
      if (state.playing) { if (window.__plabTimer) clearInterval(window.__plabTimer); window.__plabTimer = null; state.playing = false; render(); }
      else { if (!state.vm || state.snap.done) reset(); startPlaying(); }
    });
    document.getElementById('stepBtn').addEventListener('click', function () {
      if (window.__plabTimer) { clearInterval(window.__plabTimer); window.__plabTimer = null; state.playing = false; }
      stepOnce();
    });
    document.getElementById('resetBtn').addEventListener('click', reset);
    document.getElementById('spdEl').addEventListener('input', function (e) { setSpeed(Number(e.target.value)); });
    document.getElementById('prevBtn').addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
    document.getElementById('nextBtn').addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
    document.getElementById('allBtn').addEventListener('click', function () { location.hash = '#/'; });

    if (typeof s.init === 'function') {
      try { s.init(api); } catch (e) { console.error('station init failed', num, e); }
    } else {
      reset();
    }
    if (!state.vm) reset();
    // للفحص الآلي: ?autorun=1 بينفّذ البرنامج لآخره بعد التحميل مباشرة
    try {
      if (/[?&]autorun=1/.test(location.search)) api.runToEnd(4000);
    } catch (e) {}
    if (!takeEl.innerHTML) takeEl.innerHTML = LAB.pick(s.takeaway || { ar: '', en: '' });
  }

  /* ------------------------------ التنقّل ------------------------------ */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر البرمجة', 'Programming Lab') + '</span>' +
      '<span class="bs">' + LAB.t('كود حقيقي · خطوة بخطوة', 'REAL CODE · STEP BY STEP') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch"><button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button></div>' +
      '<button class="setbtn" id="setBtn" title="' + LAB.t('اللغة الافتراضية', 'Default language') + '">' +
      (LAB.defaultLang === 'ar' ? 'افتراضي: عربي' : 'default: EN') + '</button>' +
      '</div><div class="setpop" id="setPop" style="display:none"><h4>' + LAB.t('اللغة الافتراضية', 'DEFAULT LANGUAGE') + '</h4>' +
      '<label><input type="radio" name="deflang" value="ar"' + (LAB.defaultLang === 'ar' ? ' checked' : '') + '> العربية</label>' +
      '<label><input type="radio" name="deflang" value="en"' + (LAB.defaultLang === 'en' ? ' checked' : '') + '> English</label>' +
      '<div style="font-size:11px;color:#6f8199;margin-top:8px;line-height:1.6">' + LAB.t('الاختيار بيتحفظ على الجهاز ويُستخدم في أول فتح.', 'Saved on this device and used on first open.') + '</div></div></header>';
  }

  function bindChrome() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem(LS_LANG, b.getAttribute('data-lang')); } catch (e) {}
        location.reload();
      });
    });
    var setBtn = document.getElementById('setBtn');
    var pop = document.getElementById('setPop');
    if (setBtn) setBtn.addEventListener('click', function () { pop.style.display = pop.style.display === 'none' ? 'block' : 'none'; });
    document.querySelectorAll('input[name="deflang"]').forEach(function (r) {
      r.addEventListener('change', function () {
        try { localStorage.setItem(LS_DEF, r.value); localStorage.removeItem(LS_LANG); } catch (e) {}
        location.reload();
      });
    });
  }

  function route() {
    stopAll();
    var h = (location.hash || '#/').replace('#/', '');
    var m = /^s(\d+)$/.exec(h);
    app.innerHTML = headerHTML() + (m ? stationHTML(Number(m[1])) : homeHTML());
    bindChrome();
    if (m) initStation(Number(m[1]));
    else bindIndex();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  LAB.route = route;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', route);
  else route();
})();
