// المحطة 85 · الانحدار: الاختبار اللي بيمنع الرجوع
// الفكرة: اختبار بيفشل قبل الإصلاح وينجح بعده · ده اللي بيحمي التعديلات الجاية.
// الرسم: نفس الاختبار قبل الإصلاح وبعده.
LAB.def({
  num: 85, id: 'regression', category: 'testing',
  title: { ar: 'الانحدار: اختبار بيمنع الرجوع', en: 'Regression: a test that stops you going back' },
  subtitle: { ar: 'قبل الإصلاح وبعده', en: 'before and after the fix' },
  card: { ar: 'اكتب الاختبار اللي بيفشل أولًا، وبعدها صلّح. الاختبار بيفضل حارس على الإصلاح.', en: 'Write the failing test first, then fix. The test stays as a guard on the fix.' },
  fact: {
    ar: 'الانحدار (regression) هو رجوع خطأ قديم بعد تعديل جديد. الحل: اختبار بيثبت السلوك الصح، فلو حد كسره بعدين، الاختبار بيفشل فورًا. الترتيب المهم: اختبار فاشل أولًا (يثبت إنك فهمت المشكلة)، بعدها إصلاح، بعدها اختبار ناجح. الكود هنا بيشغّل الحالتين ويقارن.',
    en: 'A regression is an old bug coming back after a new change. The fix: a test that pins the correct behaviour, so if someone breaks it later the test fails at once. The order matters: a failing test first (proving you understood the problem), then the fix, then a passing test. The code runs both cases and compares.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف نفس الاختبار فشل قبل وبعد، والفرق هو سطر الإصلاح.',
    en: '<b>Try this:</b> the same test fails then passes; the difference is the one-line fix.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الإصلاح من غير اختبار بيمسح نفسه مع أول تعديل. الاختبار هو اللي بيثبّت الإصلاح.',
    en: '<b>Takeaway:</b> a fix without a test erases itself on the next change. The test is what makes the fix stick.'
  },
  source: { label: 'Regression testing, protecting fixed behaviour', url: 'https://en.wikipedia.org/wiki/Regression_testing' },
  ratio: 0.56,
  code: [
    'def max_of(nums):',
    '    best = 0              # الخطأ: البداية غلط',
    '    for n in nums:',
    '        if n > best:',
    '            best = n',
    '    return best',
    '',
    'def max_fixed(nums):',
    '    best = nums[0]        # الإصلاح: ابدأ من أول عنصر',
    '    for n in nums:',
    '        if n > best:',
    '            best = n',
    '    return best',
    '',
    'before = max_of([-5, -2, -9])',
    'after = max_fixed([-5, -2, -9])',
    'ok_before = before == -2',
    'ok_after = after == -2',
    'print(before, after, ok_before, ok_after)'
  ].join('\n'),
  metrics: [
    { key: 'b', label: { ar: 'قبل الإصلاح', en: 'before' } },
    { key: 'a', label: { ar: 'بعد الإصلاح', en: 'after' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('نفس الاختبار: قبل وبعد', 'the same test: before and after'), '#6f8199');
    function panel(x, label, value, ok, color) {
      LAB.viz.box(ctx, x, 36, (w - 60) / 2, 120, { fill: 'rgba(16,28,42,.92)', stroke: color + '55', r: 8 });
      LAB.viz.text(ctx, x + 12, 54, label, { size: 10.5, color: color, bold: true });
      LAB.viz.text(ctx, x + 12, 82, api.t('الناتج: ', 'result: ') + window.ProgLab.repr(value), { size: 13, color: '#dbe8fb', mono: true, bold: true });
      LAB.viz.text(ctx, x + 12, 108, api.t('المتوقع: -2', 'expected: -2'), { size: 10, color: '#8fa7c2', mono: true });
      LAB.viz.box(ctx, x + 12, 122, 90, 24, {
        fill: ok ? 'rgba(91,217,122,.18)' : 'rgba(239,100,114,.18)',
        stroke: ok ? 'rgba(91,217,122,.6)' : 'rgba(239,100,114,.6)', r: 5,
        label: ok ? api.t('نجح', 'pass') : api.t('فشل', 'fail'), size: 10, color: ok ? '#b8f0c5' : '#ffb3bb'
      });
    }
    panel(20, api.t('قبل الإصلاح: best = 0', 'before: best = 0'), g.before, g.ok_before === true, '#ef6472');
    panel(40 + (w - 60) / 2, api.t('بعد الإصلاح: best = nums[0]', 'after: best = nums[0]'), g.after, g.ok_after === true, '#5bd97a');
    LAB.viz.box(ctx, 20, h - 60, w - 40, 40, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('الخطأ: البدء من صفر يفشل مع الأرقام السالبة كلها، الإصلاح: ابدأ من أول عنصر', 'the bug: starting at zero fails on all-negative input,  the fix: start from the first item'), size: 10, color: '#a9bad2' });
    if (m.b) m.b.set(window.ProgLab.repr(g.before));
    if (m.a) m.a.set(window.ProgLab.repr(g.after));
  }
});
