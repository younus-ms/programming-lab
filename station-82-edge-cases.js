// المحطة 82 · حالات الحدود: الغلط بيسكن في الأطراف
// الفكرة: القائمة الفاضية، الصفر، السالب · الأطراف اللي مابتظهرش في التجربة العادية.
// الرسم: جدول حالات، والحالة اللي فشلت مضيئة بالأحمر.
LAB.def({
  num: 82, id: 'edge-cases', category: 'testing',
  title: { ar: 'حالات الحدود: الغلط بيسكن في الأطراف', en: 'Edge cases: bugs live at the edges' },
  subtitle: { ar: 'الفاضي والصفر والسالب', en: 'empty, zero, negative' },
  card: { ar: 'متوسط قائمة فاضية = قسمة على صفر. الحالة دي مش نظرية، بتحصل في الإنتاج.', en: 'The average of an empty list is a division by zero. That is not theory; it happens in production.' },
  fact: {
    ar: 'الكود اللي بيشتغل على [3,5,7] ممكن يفشل على [] أو [0] أو [-2]. الاختبار الجيد بيجرّب الأطراف: الفاضي، عنصر واحد، صفر، سالب، وأكبر قيمة ممكنة. الكود هنا بيجرّب الحالات دي فعلًا ويسجّل أي واحدة بتفشل، مش بيفترض إنها هتشتغل.',
    en: 'Code that works on [3,5,7] can fail on [], [0] or [-2]. A good test set tries the edges: empty, one item, zero, negative, and the largest value. The code here runs those cases for real and records which ones fail, it does not assume they work.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف حالة القائمة الفاضية وهي بتفشل، وبعدها الحل: تحقق قبل القسمة.',
    en: '<b>Try this:</b> the empty case fails, then the fix: check before dividing.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اكتب الاختبارات للأطراف الأول، وبعدها للحالة العادية. الأطراف هي اللي بتوقع.',
    en: '<b>Takeaway:</b> write edge tests first, normal cases second. The edges are what fall over.'
  },
  source: { label: 'Edge cases in testing, empty, single, zero, negative inputs', url: 'https://en.wikipedia.org/wiki/Edge_case' },
  ratio: 0.58,
  code: [
    'def average(nums):',
    '    total = 0',
    '    for n in nums:',
    '        total = total + n',
    '    return total / len(nums)',
    '',
    'cases = [[], [5], [0], [2, 4], [-3, 3]]',
    'passed = 0',
    'failed = 0',
    'for c in cases:',
    '    try:',
    '        v = average(c)',
    '        passed = passed + 1',
    '        print("ok", v)',
    '    except ZeroDivisionError:',
    '        failed = failed + 1',
    '        print("fail: empty list")',
    'print(passed, failed)'
  ].join('\n'),
  metrics: [
    { key: 'p', label: { ar: 'حالات عدّت', en: 'passed' } },
    { key: 'f', label: { ar: 'حالات فشلت', en: 'failed' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var cases = snap.globals.cases || [];
    var out = snap.out || [];
    LAB.viz.title(ctx, 12, 14, api.t('الحالات: الأطراف هي اللي بتوقع', 'the cases: edges are what fall over'), '#6f8199');
    var rh = Math.min(36, (h - 80) / Math.max(1, cases.length));
    cases.forEach(function (c, i) {
      var y = 34 + i * rh;
      var line = out[i] || '';
      var failed = line.indexOf('fail') === 0;
      var done = line.length > 0;
      LAB.viz.box(ctx, 20, y, w * 0.3, rh - 6, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 5, label: window.ProgLab.repr(c), size: 10, color: '#dbe8fb', mono: true });
      if (done) {
        LAB.viz.box(ctx, 30 + w * 0.3, y, w * 0.5, rh - 6, {
          fill: failed ? 'rgba(239,100,114,.16)' : 'rgba(91,217,122,.14)',
          stroke: failed ? 'rgba(239,100,114,.6)' : 'rgba(91,217,122,.5)', r: 5,
          label: line, size: 9.5, color: failed ? '#ffb3bb' : '#b8f0c5', mono: true
        });
      }
    });
    LAB.viz.box(ctx, 20, h - 34, w - 40, 22, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('عدّت: ', 'passed: ') + (snap.globals.passed || 0) + api.t('   فشلت: ', '   failed: ') + (snap.globals.failed || 0) + api.t('  ، الحل: تحقق من الفاضي قبل القسمة', '  ,  fix: check for empty before dividing'), size: 10, color: '#a9bad2', mono: true });
    if (m.p) m.p.set(snap.globals.passed || 0);
    if (m.f) m.f.set(snap.globals.failed || 0);
  }
});
