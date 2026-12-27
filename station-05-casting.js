// المحطة 5 · التحويل بين الأنواع (casting)
// الفكرة: التحويل مش سحر؛ بيمشي على قاعدة، وبيفشل لو النص مش رقم.
// الرسم: ماكينة تحويل: قيمة داخلة بنوع، وقيمة خارجة بنوع تاني، وسكة الخطأ لو فشل.
LAB.def({
  num: 5, id: 'casting', category: 'vars',
  title: { ar: 'التحويل بين الأنواع: ماكينة بقواعد', en: 'Type conversion: a machine with rules' },
  subtitle: { ar: 'int · float · str', en: 'int · float · str' },
  card: { ar: 'int("42") بتنجح، int("42.5") بتفشل، و float("42.5") بتنجح. القاعدة واحدة والفشل متوقّع.', en: 'int("42") works, int("42.5") fails, float("42.5") works. The rule is fixed and the failure is predictable.' },
  fact: {
    ar: 'التحويل بين الأنواع بيتم بقاعدة صريحة، مش بتخمين. int("42") بتحوّل نص لعدد، لكن int("42.5") بترفض لأن النص فيه كسر. والتحويل الضمني (int + float) بيوسّع النوع الأصغر تلقائيًا. لما التحويل بيفشل بيرمي استثناء، والكود اللي بياخد بيانات من المستخدم لازم يتعامل مع الحالة دي.',
    en: 'Converting between types follows an explicit rule, not a guess. int("42") turns text into a number, but int("42.5") refuses because the text holds a fraction. Implicit conversion (int + float) widens the smaller type. When a conversion fails it raises an exception, and code that takes input from people has to handle that case.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن أول تحويل فاشل وقف البرنامج، والـ try/except هو اللي خلّاه يكمّل.',
    en: '<b>Try this:</b> notice the first failing conversion would stop the program; try/except is what lets it continue.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> حوّل بنفسك وبقاعدة واضحة، وغلّف تحويل بيانات المستخدم بـ try، أي إدخال خارجي ممكن يكون نص مش رقم.',
    en: '<b>Takeaway:</b> convert deliberately, and wrap user input in try, any outside input may arrive as text, not a number.'
  },
  source: { label: 'Python docs, built-in functions int(), float(), str()', url: 'https://docs.python.org/3/library/functions.html#int' },
  ratio: 0.58,
  code: [
    'a = int("42")        # نص → عدد صحيح',
    'b = float("42.5")    # نص → عدد عشري',
    'c = str(42)          # عدد → نص',
    'd = int(3.99)        # كسر → قصّ (مش تقريب)',
    'print(a, b, c, d)',
    '',
    'try:',
    '    bad = int("42.5")   # بيفشل: النص فيه نقطة',
    'except ValueError, e:',
    '    print("فشل التحويل:", e.message)',
    '',
    'total = a + b        # int + float → float',
    'print(total)'
  ].join('\n'),
  metrics: [
    { key: 'ok', label: { ar: 'تحويلات ناجحة', en: 'conversions' } },
    { key: 'bad', label: { ar: 'فشل', en: 'failures' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('ماكينة التحويل', 'the conversion machine'), '#6f8199');
    var rows = [
      { in: '"42"', out: 'int → 42', ok: true },
      { in: '"42.5"', out: 'float → 42.5', ok: true },
      { in: '42', out: 'str → "42"', ok: true },
      { in: '3.99', out: 'int → 3  (قصّ)', ok: true },
      { in: '"42.5"', out: 'int → ValueError', ok: false }
    ];
    var y0 = 30, rh = Math.min(30, (h - 50) / rows.length);
    rows.forEach(function (r, i) {
      var y = y0 + i * rh;
      var reached = snap.out.length > 0 || i === 0;
      var isBad = !r.ok;
      var active = (isBad && snap.notes && snap.notes.length > 0) || (!isBad && snap.out.length >= (isBad ? 99 : i + 1));
      LAB.viz.box(ctx, 14, y, w * 0.3, rh - 5, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(40,62,86,.9)', r: 5, label: r.in, size: 11, color: '#dbe8fb', mono: true });
      LAB.viz.arrow(ctx, 14 + w * 0.31, y + (rh - 5) / 2, 14 + w * 0.44, y + (rh - 5) / 2, { color: isBad ? 'rgba(239,100,114,.7)' : 'rgba(74,210,192,.6)' });
      // جسم الماكينة
      LAB.viz.box(ctx, 14 + w * 0.44, y + 1, w * 0.13, rh - 7, { fill: 'rgba(28,44,66,.95)', stroke: 'rgba(60,90,124,.9)', r: 4 });
      LAB.viz.text(ctx, 14 + w * 0.505, y + (rh - 5) / 2, api.t('تحويل', 'cast'), { size: 8.5, color: '#8fa7c2', align: 'center' });
      LAB.viz.arrow(ctx, 14 + w * 0.58, y + (rh - 5) / 2, 14 + w * 0.66, y + (rh - 5) / 2, { color: isBad ? 'rgba(239,100,114,.7)' : 'rgba(74,210,192,.6)' });
      LAB.viz.text(ctx, 14 + w * 0.68, y + (rh - 5) / 2, r.out, { size: 11, color: isBad ? '#ff9aa4' : '#7fe0c8', mono: true });
    });
    // نتيجة الجمع
    var total = snap.globals.total;
    if (typeof total === 'number') {
      LAB.viz.box(ctx, 14, h - 34, w - 28, 24, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(74,210,192,.45)', r: 6, label: 'int + float = float → ' + total, size: 11, color: '#bff3ea', mono: true });
    }
    var ok = 0;
    if (snap.globals.a !== undefined) ok++;
    if (snap.globals.b !== undefined) ok++;
    if (snap.globals.c !== undefined) ok++;
    if (snap.globals.d !== undefined) ok++;
    if (m.ok) m.ok.set(ok);
    if (m.bad) m.bad.set(snap.notes ? snap.notes.filter(function (n) { return n.kind === 'except'; }).length : 0);
  }
});
