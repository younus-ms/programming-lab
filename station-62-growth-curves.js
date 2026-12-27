// المحطة 62 · منحنيات النمو: n و n² و log n
// الفكرة: نفس المدخل، دوال مختلفة، والفرق بيبان عند الأحجام الكبيرة.
// الرسم: ثلاثة منحنيات على نفس المحاور.
LAB.def({
  num: 62, id: 'growth-curves', category: 'complexity',
  title: { ar: 'منحنيات النمو: n و n² و log n', en: 'Growth curves: n, n² and log n' },
  subtitle: { ar: 'الشكل مش الرقم', en: 'the shape, not the number' },
  card: { ar: 'عند n=1000: log n ≈ 10، n = 1000، n² = مليون. الفرق مش نسبة، ده شكل مختلف.', en: 'At n = 1,000: log n ≈ 10, n = 1,000, n² = a million. Not a percentage difference,  a different shape.' },
  fact: {
    ar: 'O الكبيرة بتوصف الشكل عند الأحجام الكبيرة: log n بيكبر ببطء شديد (كل تضاعف بيضيف خطوة)، n خطي، n² تربيعي. في الأرقام الصغيرة الفروق مش واضحة، وعشان كده لازم تجرّب أحجام كبيرة قبل ما تحكم. الكود هنا بيحسب الثلاث قيم فعلًا لأحجام متزايدة.',
    en: 'Big-O describes the shape at large sizes: log n grows very slowly (each doubling adds one step), n is linear, n² is quadratic. At small sizes the differences are invisible, which is why you must test at large sizes before judging. The code computes all three for increasing sizes.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد الحجم في الكود لـ 10000 وشوف المنحنى التربيعي بيطلع برّه اللوحة.',
    en: '<b>Try this:</b> raise the size to 10,000 and watch the quadratic curve leave the panel.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اختار الخوارزمية قبل تحسين الكود: تحسين ثابت مش هينقذ خوارزمية تربيعية.',
    en: '<b>Takeaway:</b> choose the algorithm before tuning code: a constant-factor fix cannot save a quadratic one.'
  },
  source: { label: 'Big-O notation, asymptotic growth rates (CLRS ch. 3)', url: 'https://en.wikipedia.org/wiki/Big_O_notation' },
  ratio: 0.6,
  code: [
    'sizes = [10, 100, 1000]',
    'rows = []',
    'for n in sizes:',
    '    log_steps = 0',
    '    m = n',
    '    while m > 1:',
    '        m = m // 2',
    '        log_steps = log_steps + 1',
    '    rows.append([n, log_steps, n, n * n])',
    'print(rows)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'أكبر n', en: 'largest n' } },
    { key: 'sq', label: { ar: 'n²', en: 'n²' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var rows = Array.isArray(snap.globals.rows) ? snap.globals.rows : [];
    LAB.viz.title(ctx, 12, 14, api.t('ثلاثة أشكال على نفس المحاور (مقياس لوغاريتمي)', 'three shapes on one axis (log scale)'), '#6f8199');
    var x0 = 50, y0 = h - 50, ww = w - 80, hh = h - 100;
    ctx.strokeStyle = 'rgba(120,155,195,.35)';
    ctx.beginPath(); ctx.moveTo(x0, 30); ctx.lineTo(x0, y0); ctx.lineTo(x0 + ww, y0); ctx.stroke();
    var maxLog = 12;
    function yOf(v) { return y0 - (Math.log(Math.max(1, v)) / Math.log(1e7)) * hh; }
    rows.forEach(function (r, i) {
      var x = x0 + (i + 1) * (ww / (rows.length + 0.5));
      var l = r[1], n = r[2], sq = r[3];
      [[l, '#4ad2c0', 'log n'], [n, '#ffcf6b', 'n'], [sq, '#ef6472', 'n²']].forEach(function (pair) {
        var y = yOf(pair[0]);
        ctx.save(); ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fillStyle = pair[1]; ctx.fill(); ctx.restore();
        LAB.viz.text(ctx, x + 6, y, String(pair[0]), { size: 8.5, color: pair[1], mono: true });
      });
      LAB.viz.text(ctx, x, y0 + 12, 'n=' + n, { size: 9, color: '#6f8199', align: 'center', mono: true });
    });
    LAB.viz.text(ctx, x0 + 6, 36, api.t('لوغاريتمي', 'log'), { size: 9, color: '#4ad2c0' });
    LAB.viz.text(ctx, x0 + 76, 36, api.t('خطي', 'linear'), { size: 9, color: '#ffcf6b' });
    LAB.viz.text(ctx, x0 + 130, 36, api.t('تربيعي', 'quadratic'), { size: 9, color: '#ef6472' });
    if (m.n) m.n.set(rows.length ? rows[rows.length - 1][0] : 0);
    if (m.sq) m.sq.set(rows.length ? rows[rows.length - 1][3] : 0);
  }
});
