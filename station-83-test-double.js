// المحطة 83 · البديل الوهمي: اختبار من غير الاعتماد الحقيقي
// الفكرة: بنستبدل الاعتماد (شبكة، قاعدة بيانات) بدالة وهمية ترجّع رد ثابت.
// الرسم: الكود بينادي بديل، والبديل بيرجّع رد مسجّل.
LAB.def({
  num: 83, id: 'test-double', category: 'testing',
  title: { ar: 'البديل الوهمي: اختبار من غير الاعتماد', en: 'A test double: testing without the dependency' },
  subtitle: { ar: 'stub و mock', en: 'stub and mock' },
  card: { ar: 'بدل ما تكلّم سيرفر حقيقي، بتحط دالة وهمية بترجّع رد معروف، الاختبار يبقى سريع وثابت.', en: 'Instead of a real server, put a fake function returning a known answer,  tests stay fast and stable.' },
  fact: {
    ar: 'الاعتماد الخارجي (شبكة، قاعدة بيانات، ساعة) بيخلي الاختبار بطيء ومتقلب. البديل الوهمي (stub) بيرجّع رد ثابت، والـ mock بيسجّل إن الدالة اتنادت. الفايدة: الاختبار بيقيس كودك إنت، مش حالة الشبكة. الخطر: لو البديل مش بيشبه الحقيقي، الاختبار بينجح وهو غلط.',
    en: 'An external dependency (network, database, clock) makes tests slow and flaky. A stub returns a fixed answer; a mock also records that it was called. The win: the test measures your code, not the network. The risk: if the double does not behave like the real thing, the test passes while the code is wrong.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الـ mock سجّل النداء، والاختبار نجح من غير أي شبكة.',
    en: '<b>Try this:</b> the mock recorded the call and the test passed with no network at all.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> استبدل الحدود مش المنطق: الشبكة والوقت نعم، حسابك الداخلي لأ.',
    en: '<b>Takeaway:</b> replace the boundaries, not the logic: network and time yes, your own arithmetic no.'
  },
  source: { label: 'Test doubles, stubs, mocks and fakes (xUnit patterns)', url: 'https://martinfowler.com/bliki/TestDouble.html' },
  ratio: 0.56,
  code: [
    'calls = []',
    '',
    'def fake_fetch(url):',
    '    calls.append(url)',
    '    return "OK"',
    '',
    'def load_status(fetch):',
    '    body = fetch("https://example.com")',
    '    if body == "OK":',
    '        return "up"',
    '    return "down"',
    '',
    'status = load_status(fake_fetch)',
    'print(status, len(calls))'
  ].join('\n'),
  metrics: [
    { key: 'calls', label: { ar: 'نداءات مسجّلة', en: 'recorded calls' } },
    { key: 'st', label: { ar: 'النتيجة', en: 'result' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var calls = snap.globals.calls || [];
    var status = snap.globals.status;
    LAB.viz.title(ctx, 12, 14, api.t('الكود الحقيقي بينادي بديلاً', 'real code calling a stand-in'), '#6f8199');
    LAB.viz.box(ctx, 20, 40, w * 0.36, 70, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 8 });
    LAB.viz.text(ctx, 32, 58, 'load_status()', { size: 11, color: '#bff3ea', mono: true, bold: true });
    LAB.viz.text(ctx, 32, 80, api.t('الكود اللي بنختبره', 'the code under test'), { size: 9.5, color: '#6f8199' });
    LAB.viz.arrow(ctx, 20 + w * 0.37, 75, w * 0.6, 75, { color: 'rgba(247,178,63,.7)', label: api.t('بينادي', 'calls'), size: 9 });
    LAB.viz.box(ctx, w * 0.62, 40, w * 0.34, 70, { fill: 'rgba(247,178,63,.10)', stroke: 'rgba(247,178,63,.45)', r: 8 });
    LAB.viz.text(ctx, w * 0.62 + 12, 58, 'fake_fetch()', { size: 11, color: '#ffd79a', mono: true, bold: true });
    LAB.viz.text(ctx, w * 0.62 + 12, 80, api.t('بديل: بيرجّع "OK"', 'double: returns "OK"'), { size: 9.5, color: '#6f8199' });
    // السجل
    LAB.viz.box(ctx, 20, 128, w - 40, h - 196, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 7 });
    LAB.viz.text(ctx, 32, 144, api.t('سجل النداءات (mock)', 'call log (mock)'), { size: 9, color: '#40566f' });
    calls.forEach(function (c, i) {
      LAB.viz.text(ctx, 32, 166 + i * 18, '• ' + c, { size: 10, color: '#bfe6dd', mono: true });
    });
    if (!calls.length) LAB.viz.text(ctx, 32, 166, api.t('لسه مفيش نداءات', 'no calls yet'), { size: 10, color: '#40566f' });
    LAB.viz.box(ctx, 20, h - 50, w - 40, 30, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(91,217,122,.4)', r: 6, label: api.t('النتيجة: ', 'result: ') + (status || '·') + api.t('  ، من غير أي اتصال شبكة', '  ,  with no network call at all'), size: 10.5, color: '#b8f0c5', mono: true });
    if (m.calls) m.calls.set(calls.length);
    if (m.st) m.st.set(status || '·');
  }
});
