// المحطة 13 · التكرار الذاتي: المضروب (factorial)
// الفكرة: الدالة بتنادي نفسها على مسألة أصغر، والإطارات بتتراكم لحد الحالة الأساسية.
// الرسم: برج إطارات بيطلع، وكل إطار مستني ناتج اللي تحته، ثم الرجوع بالنتايج.
LAB.def({
  num: 13, id: 'factorial', category: 'funcs',
  title: { ar: 'التكرار الذاتي: الدالة بتنادي نفسها', en: 'Recursion: a function that calls itself' },
  subtitle: { ar: 'المضروب والحالة الأساسية', en: 'factorial and the base case' },
  card: { ar: 'fact(5) بتنادي fact(4) لحد fact(1)، وبعدين النتايج بترجع واحد ورا التاني.', en: 'fact(5) calls fact(4) down to fact(1), then the results come back one by one.' },
  fact: {
    ar: 'التكرار الذاتي محتاج شرطين: حالة أساسية توقف السلسلة (n <= 1 ترجع 1)، وخطوة بتصغّر المسألة (n − 1). من غير الحالة الأساسية الإطارات بتتراكم لحد ما الذاكرة تخلص، وده اللي اسمه stack overflow. الرجوع بيحصل بالعكس: fact(1) بترجع 1، فـ fact(2) تحسب 2×1، وهكذا لحد 120.',
    en: 'Recursion needs two things: a base case that stops the chain (n <= 1 returns 1) and a step that shrinks the problem (n − 1). Without the base case the frames pile up until memory runs out, that is a stack overflow. The unwinding happens in reverse: fact(1) returns 1, so fact(2) computes 2×1, and so on up to 120.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة وشوف عمق المكدّس بيزيد لحد 5، وبعد كده بيقلّ والنتايج بترجع.',
    en: '<b>Try this:</b> step through: the stack depth climbs to 5, then falls as results return.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التكرار الذاتي = حالة أساسية + مسألة أصغر + استخدام الناتج. أي واحدة ناقصة، الدالة هتلفّ على الفاضي.',
    en: '<b>Takeaway:</b> recursion = a base case, a smaller problem, and a use for the result. Miss one and the function spins.'
  },
  source: { label: 'Python tutorial, defining functions and recursion (factorial example)', url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions' },
  ratio: 0.66,
  code: [
    'def fact(n):',
    '    if n <= 1:',
    '        return 1',
    '    return n * fact(n - 1)',
    '',
    'result = fact(5)',
    'print(result)'
  ].join('\n'),
  metrics: [
    { key: 'depth', label: { ar: 'العمق', en: 'depth' } },
    { key: 'calls', label: { ar: 'نداءات', en: 'calls' } },
    { key: 'result', label: { ar: 'الناتج', en: 'result' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('برج الإطارات: كل إطار مستني اللي تحته', 'the frame tower: each frame waits on the one below'), '#6f8199');
    var calls = snap.calls.filter(function (c) { return c.type === 'call' && c.name === 'fact'; });
    var returns = {};
    snap.calls.forEach(function (c) { if (c.type === 'return') returns[c.id] = c.value; });
    var live = snap.frames.filter(function (f) { return f.name === 'fact'; });
    var bh = Math.min(34, (h - 70) / Math.max(1, live.length || calls.length));
    var bw = w - 130;
    live.forEach(function (f, i) {
      var y = 30 + i * (bh + 6);
      var n = f.vars.n;
      var cur = i === live.length - 1;
      LAB.viz.box(ctx, 20, y, bw, bh, {
        fill: cur ? 'rgba(124,140,248,.20)' : 'rgba(16,28,42,.92)',
        stroke: cur ? 'rgba(124,140,248,.8)' : 'rgba(40,62,86,.85)', r: 7
      });
      LAB.viz.text(ctx, 32, y + bh / 2, 'fact(' + n + ')', { size: 12, color: cur ? '#dfe4ff' : '#dbe8fb', mono: true, bold: true });
      LAB.viz.text(ctx, bw - 6, y + bh / 2, n <= 1 ? api.t('حالة أساسية → 1', 'base case → 1') : 'return ' + n + ' × fact(' + (n - 1) + ')', { size: 10, color: n <= 1 ? '#7fe0c8' : '#8fa7c2', mono: true, align: 'right' });
    });
    if (!live.length) {
      LAB.viz.text(ctx, w / 2, h / 2, api.t('خلص التنفيذ، البرج اتفكّ', 'finished,  the tower has unwound'), { size: 12, color: '#4c627d', align: 'center' });
    }
    // الناتج النهائي
    var res = snap.globals.result;
    if (res !== undefined) {
      LAB.viz.box(ctx, 20, h - 34, bw, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.45)', r: 6, label: 'fact(5) = ' + window.ProgLab.repr(res), size: 13, color: '#bff3ea', mono: true, bold: true });
    }
    if (m.depth) m.depth.set(live.length);
    if (m.calls) m.calls.set(calls.length);
    if (m.result) m.result.set(window.ProgLab.repr(res));
  }
});
