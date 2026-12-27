// المحطة 40 · قراءة الأثر: من الخطأ للسطر
// الفكرة: رسالة الخطأ + سلسلة النداءات بيوصّلوك للسطر اللي سبب المشكلة.
// الرسم: سلسلة استدعاءات وأسطرها، وآخر سطر هو مكان الخطأ.
LAB.def({
  num: 40, id: 'traceback', category: 'errors',
  title: { ar: 'قراءة الأثر: من الرسالة للسطر', en: 'Reading a trace: from the message to the line' },
  subtitle: { ar: 'تتبّع الخطأ', en: 'tracing the failure' },
  card: { ar: 'الخطأ بيقول النوع والرسالة، وسلسلة النداءات بتقول إزاي وصلت لهناك.', en: 'The error gives the type and message; the call chain shows how you got there.' },
  fact: {
    ar: 'أثر الاستدعاء (traceback) بيتقري من تحت لفوق: آخر سطر هو مكان الخطأ، واللي فوقه سلسلة النداءات اللي وصلتك له. في المثال ده، parse بتنادي to_int، و to_int بتفشل على نص مش رقم. الإصلاح مش في مكان النداء، الإصلاح في to_int أو في البيانات الداخلة.',
    en: 'A traceback reads bottom-up: the last line is where it failed, the ones above are the calls that led there. Here parse calls to_int, and to_int fails on a non-numeric string. The fix is not at the call site but inside to_int, or in the data coming in.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر النص لـ "42" وشوف السلسلة بتكمل من غير خطأ.',
    en: '<b>Try this:</b> change the text to "42" and watch the chain finish without an error.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اقرأ الأثر من تحت لفوق، وصلّح أول مكان فيه القيمة الغلط، مش آخر مكان ظهر فيه الخطأ.',
    en: '<b>Takeaway:</b> read the trace bottom-up and fix the first place the value went wrong, not the last place it complained.'
  },
  source: { label: 'Python tutorial, exceptions and tracebacks', url: 'https://docs.python.org/3/tutorial/errors.html' },
  ratio: 0.6,
  code: [
    'def to_int(text):',
    '    return int(text)',
    '',
    'def parse(raw):',
    '    value = to_int(raw)',
    '    return value * 2',
    '',
    'try:',
    '    result = parse("12x")',
    'except ValueError, e:',
    '    print("فشل:", e.message)'
  ].join('\n'),
  metrics: [
    { key: 'depth', label: { ar: 'عمق النداء', en: 'call depth' } },
    { key: 'line', label: { ar: 'سطر الخطأ', en: 'error line' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('سلسلة النداءات اللي وصلت للخطأ', 'the chain of calls that reached the error'), '#6f8199');
    var calls = snap.calls.filter(function (c) { return c.type === 'call'; });
    var err = snap.error;
    // آخر نداءات فعلية
    var chain = calls.slice(-4);
    var rh = Math.min(46, (h - 80) / Math.max(1, chain.length + 1));
    chain.forEach(function (c, i) {
      var y = 32 + i * rh;
      LAB.viz.box(ctx, 20, y, w - 40, rh - 8, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(70,90,130,.85)', r: 6 });
      LAB.viz.text(ctx, 32, y + (rh - 8) / 2, c.name + '(' + c.args.map(function (a) { return window.ProgLab.repr(a); }).join(', ') + ')', { size: 11, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, w - 32, y + (rh - 8) / 2, api.t('عمق ', 'depth ') + c.depth, { size: 9.5, color: '#40566f', align: 'right', mono: true });
    });
    // الخطأ
    var y2 = 32 + chain.length * rh + 6;
    LAB.viz.box(ctx, 20, y2, w - 40, 44, {
      fill: err ? 'rgba(60,20,24,.85)' : ((snap.notes || []).some(function (n) { return n.kind === 'except'; }) ? 'rgba(247,178,63,.14)' : 'rgba(20,34,52,.9)'),
      stroke: err ? 'rgba(239,100,114,.6)' : 'rgba(45,70,98,.8)', r: 6
    });
    var caught = (snap.notes || []).filter(function (n) { return n.kind === 'except'; })[0];
    LAB.viz.text(ctx, 32, y2 + 14, err ? err.type : (caught ? caught.text.split(':')[0] : api.t('مفيش خطأ لسه', 'no error yet')), { size: 11, color: '#ffb3bb', mono: true, bold: true });
    LAB.viz.text(ctx, 32, y2 + 32, err ? err.message : (caught ? caught.text : ''), { size: 10, color: '#cfe0f5' });
    LAB.viz.text(ctx, 20, h - 20, api.t('من تحت لفوق: آخر سطر هو مكان الفشل', 'bottom-up: the last line is where it failed'), { size: 10, color: '#8fa7c2' });
    if (m.depth) m.depth.set(snap.maxDepth || 0);
    if (m.line) m.line.set(err ? (err.line || '·') : (caught ? (caught.line || '·') : '·'));
  }
});
