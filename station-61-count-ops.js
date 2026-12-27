// المحطة 61 · عدّ العمليات: إزاي نقيس التعقيد
// الفكرة: بنعدّ الخطوات الفعلية لأحجام مختلفة، والمنحنى بيبان من الأرقام.
// الرسم: أعمدة عدد العمليات لكل حجم.
LAB.def({
  num: 61, id: 'count-ops', category: 'complexity',
  title: { ar: 'عدّ العمليات: إزاي نقيس التعقيد', en: 'Counting operations: how complexity is measured' },
  subtitle: { ar: 'من الحجم للخطوات', en: 'from size to steps' },
  card: { ar: 'بدل ما نقول «بطيء»، بنعدّ: ١٠ عناصر = ٥٥ خطوة، ١٠٠ = ٥٠٥٠، ١٠٠٠ = ٥٠٠٥٠٠.', en: 'Instead of "slow", count: 10 items = 55 steps, 100 = 5,050, 1,000 = 500,500.' },
  fact: {
    ar: 'قياس التعقيد مش تخمين: بنعدّ العمليات الأساسية (مقارنة، جمع) ونشوف إزاي العدد بيكبر مع الحجم. الكود هنا بيعمل الحلقة فعلًا لكل حجم ويطبع العدّ. الأرقام دي هي أساس O(n²): كل ما الحجم يتضاعف، الشغل بيبقى ٤ أضعاف.',
    en: 'Measuring complexity is not guessing: count the basic operations (a comparison, an addition) and watch how the count grows with size. The code here runs the loop for each size and prints the count. These numbers are the basis of O(n²): double the size and the work quadruples.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن 100 و 1000: الحجم ×10، والشغل ×100، ده معنى n².',
    en: '<b>Try this:</b> compare 100 and 1,000: size ×10, work ×100, that is what n² means.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> عدّ الخطوات بيحوّل «حاسس إنه بطيء» لرقم تقدر تقارن بيه وتقرر.',
    en: '<b>Takeaway:</b> counting turns "feels slow" into a number you can compare and decide on.'
  },
  source: { label: 'CLRS, Introduction to Algorithms, counting operations and asymptotic growth', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
  ratio: 0.58,
  code: [
    'sizes = [10, 50, 100]',
    'results = []',
    'for n in sizes:',
    '    steps = 0',
    '    for i in range(n):',
    '        for j in range(i, n):',
    '            steps = steps + 1',
    '    results.append(steps)',
    'print(results)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'أكبر حجم', en: 'largest n' } },
    { key: 'steps', label: { ar: 'خطواته', en: 'its steps' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var results = Array.isArray(snap.globals.results) ? snap.globals.results : [];
    var sizes = Array.isArray(snap.globals.sizes) ? snap.globals.sizes : [10, 50, 100];
    LAB.viz.title(ctx, 12, 14, api.t('الخطوات مقابل الحجم', 'steps versus size'), '#6f8199');
    var maxV = Math.max.apply(null, results.concat([1]));
    var bw = Math.min(90, (w - 80) / Math.max(1, results.length));
    var baseY = h - 60;
    results.forEach(function (v, i) {
      var x = 40 + i * (bw + 24);
      var hgt = (baseY - 50) * (v / maxV);
      LAB.viz.box(ctx, x, baseY - hgt, bw, hgt, { fill: 'rgba(255,207,107,.22)', stroke: 'rgba(255,207,107,.6)', r: 5 });
      LAB.viz.text(ctx, x + bw / 2, baseY - hgt - 10, String(v), { size: 10, color: '#ffd79a', align: 'center', mono: true });
      LAB.viz.text(ctx, x + bw / 2, baseY + 12, 'n=' + sizes[i], { size: 9.5, color: '#6f8199', align: 'center', mono: true });
    });
    if (!results.length) LAB.viz.text(ctx, w / 2, h / 2, api.t('بيحسب…', 'counting…'), { size: 11, color: '#4c627d', align: 'center' });
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('الخطوات = n(n+1)/2، النمو تربيعي', 'steps = n(n+1)/2,  quadratic growth'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.n) m.n.set(sizes[sizes.length - 1] || 0);
    if (m.steps) m.steps.set(results.length ? results[results.length - 1] : 0);
  }
});
