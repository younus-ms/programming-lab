// المحطة 86 · الاستراتيجية: نفس النداء، خوارزمية قابلة للتبديل
// الفكرة: نفصل «إيه المطلوب» عن «إزاي بيتعمل»، فتبدّل الخوارزمية من غير ما تلمس المستخدم.
// الرسم: كود واحد بسهم لخوارزميتين ممكن يختار بينهم.
LAB.def({
  num: 86, id: 'strategy', category: 'patterns',
  title: { ar: 'الاستراتيجية: الخوارزمية قابلة للتبديل', en: 'Strategy: the algorithm is swappable' },
  subtitle: { ar: 'نفس الواجهة', en: 'one interface' },
  card: { ar: 'الطلب واحد: احسب الخصم. الاستراتيجية بتقرر: نسبة، مبلغ ثابت، أو بدون.', en: 'The request is one: compute the discount. The strategy decides: percentage, fixed, or none.' },
  fact: {
    ar: 'نمط الاستراتيجية بيعزل الخوارزميات ورا واجهة واحدة، فالكود اللي بيستخدمها مش بيعرف تفاصيلها. الفايدة إنك تضيف استراتيجية جديدة من غير تعديل الكود القديم (مبدأ الفتح-للتوسيع)، والاختبار يبقى لكل استراتيجية لوحدها. الثمن: طبقة غير مباشرة إضافية.',
    en: 'The strategy pattern hides algorithms behind one interface, so the code using them knows no details. The win: add a new strategy without touching old code (the open-closed principle), and test each strategy on its own. The price: one extra layer of indirection.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر strategy_name لـ "fixed" وشوف نفس الكود بيحسب بطريقة تانية.',
    en: '<b>Try this:</b> set strategy_name to "fixed" and the same code computes differently.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو عندك if/elif بتختار خوارزمية، ده مكان الاستراتيجية بالظبط.',
    en: '<b>Takeaway:</b> if you have an if/elif choosing an algorithm, that is exactly where strategy belongs.'
  },
  source: { label: 'Strategy pattern, encapsulating interchangeable algorithms', url: 'https://refactoring.guru/design-patterns/strategy' },
  ratio: 0.56,
  code: [
    'def percent_discount(total):',
    '    return total * 10 // 100',
    '',
    'def fixed_discount(total):',
    '    if total < 50:',
    '        return 0',
    '    return 15',
    '',
    'def no_discount(total):',
    '    return 0',
    '',
    'strategies = {"percent": percent_discount, "fixed": fixed_discount, "none": no_discount}',
    'strategy_name = "percent"',
    'total = 200',
    'chosen = strategies[strategy_name]',
    'print(total - chosen(total))'
  ].join('\n'),
  metrics: [
    { key: 'v', label: { ar: 'الإجمالي بعد الخصم', en: 'final total' } },
    { key: 's', label: { ar: 'الاستراتيجية', en: 'strategy' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var strategies = snap.globals.strategies;
    var name = snap.globals.strategy_name;
    LAB.viz.title(ctx, 12, 14, api.t('واجهة واحدة، ثلاث استراتيجيات', 'one interface, three strategies'), '#6f8199');
    LAB.viz.box(ctx, 20, 40, w * 0.34, 56, { fill: 'rgba(242,161,192,.10)', stroke: 'rgba(242,161,192,.5)', r: 8 });
    LAB.viz.text(ctx, 32, 58, 'checkout(total)', { size: 11, color: '#f2a1c0', mono: true, bold: true });
    LAB.viz.text(ctx, 32, 80, api.t('الكود اللي بيستخدم', 'the calling code'), { size: 9.5, color: '#6f8199' });
    var names = ['percent', 'fixed', 'none'];
    names.forEach(function (n, i) {
      var y = 40 + i * 62;
      var active = (n === name);
      LAB.viz.arrow(ctx, 20 + w * 0.35, 68, w * 0.6 - 4, y + 22, { color: active ? 'rgba(242,161,192,.85)' : 'rgba(90,110,135,.35)' });
      LAB.viz.box(ctx, w * 0.62, y, w * 0.34, 44, {
        fill: active ? 'rgba(242,161,192,.16)' : 'rgba(16,28,42,.9)',
        stroke: active ? 'rgba(242,161,192,.65)' : 'rgba(45,70,98,.8)', r: 6,
        label: n + '()', size: 11, color: active ? '#ffd0e2' : '#6f8199', mono: true
      });
    });
    LAB.viz.box(ctx, 20, h - 56, w - 40, 34, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('الإجمالي بعد الخصم: ', 'final total: ') + window.ProgLab.repr(snap.globals.total === undefined ? '·' : snap.out[0]), size: 11, color: '#bff3ea', mono: true });
    if (m.v) m.v.set(snap.out.length ? String(snap.out[0]) : '·');
    if (m.s) m.s.set(name || '·');
  }
});
