// المحطة 15 · الإغلاق (closure): دالة بتشيل معاها ذاكرتها
// الفكرة: الدالة الداخلية بتفضل شايفة متغيّر الدالة الخارجية بعد ما الخارجية تخلص.
// الرسم: صندوق النطاق المحفوظ، ودالّتان بيشاركوا نفس الذاكرة.
LAB.def({
  num: 15, id: 'closures', category: 'funcs',
  title: { ar: 'الإغلاق: الدالة بتشيل ذاكرتها معاها', en: 'A closure carries its memory with it' },
  subtitle: { ar: 'دوال بتفتكر', en: 'functions that remember' },
  card: { ar: 'دالة جوه دالة بتفضل شايفة متغيّرات الخارجية، وكل نسخة ليها ذاكرتها.', en: 'A function defined inside another keeps seeing the outer variables, and each copy has its own memory.' },
  fact: {
    ar: 'الإغلاق (closure) = دالة + النطاق اللي اتولدت فيه. لما make_counter بترجع next، اللي بيرجع مش الدالة لوحدها، لكن الدالة ومعاها count. كل نداء لـ make_counter بينشئ count جديد مستقل، فـ c1 و c2 بيعدّوا لوحدهم من غير ما يتلخبطوا.',
    en: 'A closure is a function plus the scope it was born in. When make_counter returns next, what comes back is not the function alone but the function with count attached. Each call to make_counter creates a fresh count, so c1 and c2 count independently without interfering.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن c1 وصل 3 و c2 وصل 2، نفس الكود، ذاكرة مختلفة لكل نسخة.',
    en: '<b>Try this:</b> notice c1 reached 3 while c2 reached 2, same code, a separate memory per copy.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الإغلاق بيسمح بحالة خاصة لكل نسخة دالة من غير كلاسات، وده أساس الـ decorators والـ callbacks.',
    en: '<b>Takeaway:</b> closures give each function copy private state without classes, the basis of decorators and callbacks.'
  },
  source: { label: 'Python reference, closures and free variables', url: 'https://docs.python.org/3/reference/executionmodel.html#binding-of-names' },
  ratio: 0.6,
  code: [
    'def make_counter(start):',
    '    count = start',
    '    def step():',
    '        count = count + 1',
    '        return count',
    '    return step',
    '',
    'c1 = make_counter(0)',
    'c2 = make_counter(10)',
    'a = c1()',
    'b = c1()',
    'c = c2()',
    'print(a, b, c)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'c1 الأول', en: 'c1 first' } },
    { key: 'b', label: { ar: 'c1 التاني', en: 'c1 second' } },
    { key: 'c', label: { ar: 'c2', en: 'c2' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('كل نسخة من العدّاد عندها خانتها', 'each counter copy owns its slot'), '#6f8199');
    // النسختان: صندوقان، كل واحد فيه count
    var bw = (w - 50) / 2;
    function counterBox(x, name, fn, last) {
      LAB.viz.box(ctx, x, 34, bw, h - 96, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.9)', r: 9 });
      LAB.viz.text(ctx, x + 12, 52, name, { size: 12, color: '#dbe8fb', mono: true, bold: true });
      LAB.viz.text(ctx, x + 12, 72, api.t('دالة + ذاكرة محفوظة', 'function + saved memory'), { size: 9.5, color: '#6f8199' });
      // خانة count المحفوظة في الإغلاق
      var boxY = 90;
      LAB.viz.box(ctx, x + 12, boxY, bw - 24, 46, { fill: 'rgba(124,140,248,.14)', stroke: 'rgba(124,140,248,.55)', r: 7 });
      LAB.viz.text(ctx, x + 22, boxY + 16, 'count', { size: 10.5, color: '#9aa7ff', mono: true });
      LAB.viz.text(ctx, x + 22, boxY + 34, last == null ? '·' : String(last), { size: 17, color: '#dfe4ff', mono: true, bold: true });
      // حالة الدالة
      LAB.viz.text(ctx, x + 12, h - 40, api.t('آخر ناتج: ', 'last result: ') + window.ProgLab.repr(last), { size: 10.5, color: '#7fe0c8', mono: true });
    }
    counterBox(16, 'c1 = make_counter(0)', g.c1, g.a !== undefined ? g.b : g.a);
    counterBox(34 + bw, 'c2 = make_counter(10)', g.c2, g.c);
    LAB.viz.text(ctx, w / 2, h - 18, api.t('c1 عدّ من 0، و c2 عدّ من 10، مفيش خلط بينهم', 'c1 counted from 0 and c2 from 10,  no mixing'), { size: 10, color: '#6f8199', align: 'center' });
    if (m.a) m.a.set(window.ProgLab.repr(g.a));
    if (m.b) m.b.set(window.ProgLab.repr(g.b));
    if (m.c) m.c.set(window.ProgLab.repr(g.c));
  }
});
