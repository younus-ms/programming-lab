// المحطة 81 · الاختبار: الكود بيثبت نفسه
// الفكرة: اختبار = نداء الدالة بقيمة معروفة ومقارنة الناتج بالمتوقع.
// الرسم: قائمة اختبارات بحالة كل واحد (نجح/فشل).
LAB.def({
  num: 81, id: 'unit-test', category: 'testing',
  title: { ar: 'الاختبار: الكود بيثبت نفسه', en: 'Testing: the code proves itself' },
  subtitle: { ar: 'المتوقع مقابل الفعلي', en: 'expected versus actual' },
  card: { ar: 'كل اختبار بيسأل سؤال واحد: الناتج = المتوقع؟ والرد لازم يكون آلي.', en: 'Each test asks one question: does the result equal the expected value? And the answer must be automatic.' },
  fact: {
    ar: 'الاختبار مش «جربت وشغّال»: هو كود بيثبت السلوك. كل اختبار بياخد مدخل، بينادي الدالة، ويقارن الناتج بقيمة متوقعة. لو الفرق ظهر، الاختبار بيفشل وبيقول الفرق. الفايدة الحقيقية إن الاختبارات بتشتغل تاني بعد كل تعديل، وده اللي بيمنع الرجوع للخلف.',
    en: 'A test is not "I tried it and it worked": it is code that proves behaviour. Each test takes an input, calls the function, and compares the result with an expected value. If they differ, the test fails and reports the gap. The real value is that tests run again after every change, that is what prevents regressions.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الدالة عمدًا (return 0) وشوف الاختبارات بتفشل فورًا.',
    en: '<b>Try this:</b> break the function on purpose (return 0) and watch the tests fail at once.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اختبار واحد مكتوب أحسن من عشرة تجارب يدوية بتتنسى.',
    en: '<b>Takeaway:</b> one written test beats ten manual checks you will forget.'
  },
  source: { label: 'Python unittest, assertions and test cases', url: 'https://docs.python.org/3/library/unittest.html' },
  ratio: 0.58,
  code: [
    'def add(a, b):',
    '    return a + b',
    '',
    'cases = [[2, 3, 5], [0, 0, 0], [-1, 1, 0], [10, 5, 15]]',
    'passed = 0',
    'failed = 0',
    'for c in cases:',
    '    got = add(c[0], c[1])',
    '    if got == c[2]:',
    '        passed = passed + 1',
    '        print("PASS", c[0], c[1])',
    '    else:',
    '        failed = failed + 1',
    '        print("FAIL", c[0], c[1], got)',
    'print(passed, failed)'
  ].join('\n'),
  metrics: [
    { key: 'p', label: { ar: 'نجح', en: 'passed' } },
    { key: 'f', label: { ar: 'فشل', en: 'failed' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var cases = snap.globals.cases || [];
    var out = snap.out || [];
    LAB.viz.title(ctx, 12, 14, api.t('اختبارات: متوقع مقابل فعلي', 'tests: expected versus actual'), '#6f8199');
    var rh = Math.min(38, (h - 70) / Math.max(1, cases.length));
    cases.forEach(function (c, i) {
      var y = 34 + i * rh;
      var line = out[i] || '';
      var ok = line.indexOf('PASS') === 0;
      var done = line.length > 0;
      LAB.viz.box(ctx, 20, y, w * 0.32, rh - 6, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 5, label: 'add(' + c[0] + ', ' + c[1] + ')', size: 10, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, 30 + w * 0.33, y + (rh - 6) / 2, api.t('متوقع: ', 'expected: ') + c[2], { size: 10, color: '#8fa7c2', mono: true });
      if (done) {
        LAB.viz.box(ctx, w * 0.66, y, w * 0.2, rh - 6, {
          fill: ok ? 'rgba(91,217,122,.18)' : 'rgba(239,100,114,.18)',
          stroke: ok ? 'rgba(91,217,122,.6)' : 'rgba(239,100,114,.6)', r: 5,
          label: ok ? api.t('نجح', 'pass') : api.t('فشل', 'fail'), size: 10, color: ok ? '#b8f0c5' : '#ffb3bb'
        });
      }
    });
    LAB.viz.box(ctx, 20, h - 34, w - 40, 22, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('نجح: ', 'passed: ') + (snap.globals.passed || 0) + api.t('   فشل: ', '   failed: ') + (snap.globals.failed || 0), size: 10, color: '#a9bad2', mono: true });
    if (m.p) m.p.set(snap.globals.passed || 0);
    if (m.f) m.f.set(snap.globals.failed || 0);
  }
});
