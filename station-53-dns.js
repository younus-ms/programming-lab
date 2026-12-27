// المحطة 53 · DNS: من الاسم للعنوان
// الفكرة: الاسم بيتحوّل لعنوان عبر سلسلة استعلامات، والكاش بيوفّر معظم الرحلات.
// الرسم: سلسلة محطات: كاش ← مُحلّل ← الجذر ← النطاق ← الخادم المسؤول.
LAB.def({
  num: 53, id: 'dns', category: 'network',
  title: { ar: 'DNS: من الاسم لعنوان IP', en: 'DNS: from a name to an IP address' },
  subtitle: { ar: 'الكاش والاستعلام', en: 'cache and queries' },
  card: { ar: 'الاسم مش عنوان: DNS هو اللي بيترجمه، والكاش بيخلّي الترجمة فورية بعد أول مرة.', en: 'A name is not an address: DNS translates it, and the cache makes later lookups instant.' },
  fact: {
    ar: 'لما تكتب اسم موقع، جهازك بيسأل مُحلّل DNS، واللي بيسأل بالترتيب: خادم الجذر، ثم خادم النطاق الأعلى، ثم الخادم المسؤول عن النطاق. الرد بيتخزّن في الكاش لمدة (TTL)، فكل استعلام بعد كده بيتم محليًا. الكود هنا بيعدّ الخطوات في الحالتين: أول استعلام وكاش دافي.',
    en: 'Type a site name and your machine asks a DNS resolver, which asks in turn the root server, the top-level domain server, then the authoritative server for the domain. The answer is cached for a TTL, so later lookups happen locally. The code counts the steps in both cases: a cold lookup and a warm cache.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن عدد الخطوات: أول مرة ٤، والمرة التانية ١ (من الكاش).',
    en: '<b>Try this:</b> compare the step counts: four the first time, one from the cache after.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> معظم «بطء الموقع» أول مرة سببه DNS، مش السيرفر.',
    en: '<b>Takeaway:</b> most first-visit slowness is DNS, not the server.'
  },
  source: { label: 'RFC 1034/1035, domain names and resolution; caching and TTL', url: 'https://www.rfc-editor.org/rfc/rfc1034.html' },
  ratio: 0.6,
  code: [
    'name = "example.com"',
    'cache = {}',
    'cold = 0',
    'warm = 0',
    'if name in cache:',
    '    warm = warm + 1',
    'else:',
    '    cold = cold + 1',
    '    cache[name] = "93.184.216.34"',
    '    cold = cold + 1',
    '    cold = cold + 1',
    '    cold = cold + 1',
    'if name in cache:',
    '    warm = warm + 1',
    'print(cold, warm, cache[name])'
  ].join('\n'),
  metrics: [
    { key: 'cold', label: { ar: 'خطوات باردة', en: 'cold steps' } },
    { key: 'warm', label: { ar: 'خطوات من الكاش', en: 'cached' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var cache = g.cache;
    var hit = cache instanceof Map ? cache.has('example.com') : false;
    LAB.viz.title(ctx, 12, 14, api.t('سلسلة الاستعلام', 'the query chain'), '#6f8199');
    var hops = [
      { t: api.t('جهازك', 'your device'), on: true },
      { t: api.t('مُحلّل', 'resolver'), on: true },
      { t: api.t('الجذر', 'root'), on: !hit || true },
      { t: api.t('نطاق .com', '.com TLD'), on: true },
      { t: api.t('الخادم المسؤول', 'authoritative'), on: true }
    ];
    var cw = (w - 40) / hops.length;
    hops.forEach(function (hp, i) {
      var x = 20 + i * cw;
      LAB.viz.box(ctx, x + 3, 40, cw - 8, 46, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 6, label: hp.t, size: 9.5, color: '#bff3ea' });
      if (i < hops.length - 1) LAB.viz.arrow(ctx, x + cw - 4, 63, x + cw + 3, 63, { color: 'rgba(120,160,200,.5)', head: 4 });
    });
    // الكاش
    LAB.viz.box(ctx, 20, 104, w - 40, 44, { fill: hit ? 'rgba(91,217,122,.12)' : 'rgba(16,28,42,.9)', stroke: hit ? 'rgba(91,217,122,.5)' : 'rgba(45,70,98,.8)', r: 7 });
    LAB.viz.text(ctx, 32, 118, api.t('كاش DNS', 'DNS cache'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, 32, 136, hit ? 'example.com → ' + (cache.get ? cache.get('example.com') : '·') : api.t('فاضي', 'empty'), { size: 10.5, color: hit ? '#b8f0c5' : '#4c627d', mono: true });
    LAB.viz.box(ctx, 20, h - 44, (w - 50) / 2, 30, { fill: 'rgba(247,178,63,.10)', stroke: 'rgba(247,178,63,.45)', r: 6, label: api.t('بارد: ', 'cold: ') + (g.cold || 0) + api.t(' خطوات', ' steps'), size: 10.5, color: '#ffd79a', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 44, (w - 50) / 2, 30, { fill: 'rgba(91,217,122,.10)', stroke: 'rgba(91,217,122,.45)', r: 6, label: api.t('من الكاش: ', 'cached: ') + (g.warm || 0) + api.t(' خطوة', ' step'), size: 10.5, color: '#b8f0c5', mono: true });
    if (m.cold) m.cold.set(g.cold || 0);
    if (m.warm) m.warm.set(g.warm || 0);
  }
});
