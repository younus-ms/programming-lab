// المحطة 36 · أنواع الأخطاء: كل خطأ وسببه
// الفكرة: الخطأ مش رسالة عامة؛ كل نوع بيقول لك نوع الغلط بالظبط.
// الرسم: قائمة أخطاء متوقعة، وكل واحد بيتفحص ويتمسك (catch).
LAB.def({
  num: 36, id: 'error-types', category: 'errors',
  title: { ar: 'أنواع الأخطاء: كل خطأ وسببه', en: 'Error types: each one names its cause' },
  subtitle: { ar: 'IndexError · KeyError · ZeroDivision', en: 'IndexError · KeyError · ZeroDivision' },
  card: { ar: 'IndexError معناها المكان غلط، KeyError معناها المفتاح مش موجود، ZeroDivision معناها قسمة على صفر.', en: 'IndexError means a bad position, KeyError a missing key, ZeroDivision a division by zero.' },
  fact: {
    ar: 'نوع الخطأ هو أول معلومة تشخيص عندك. IndexError بتقول إن المكان برّه حدود القائمة، KeyError إن المفتاح مش في القاموس، ZeroDivisionError إن المقام صفر. التعامل الصح إنك تتوقع النوع وتمسكه، بدل ما تمسك أي خطأ وتخفي السبب.',
    en: 'The error type is your first diagnostic clue. IndexError says the position is outside the list, KeyError says the key is not in the dictionary, ZeroDivisionError says the denominator is zero. The right handling catches the type you expect instead of swallowing every error and hiding the cause.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف كل نوع بيتطبع في مخرجات البرنامج، الأنواع حقيقية من المفسّر.',
    en: '<b>Try this:</b> each type is printed by the program, they are real interpreter errors.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> امسك النوع اللي تتوقعه بس. except Exception الواسعة بتخفي الأخطاء اللي مش فاهمها.',
    en: '<b>Takeaway:</b> catch the type you expect. A broad except hides the errors you do not understand.'
  },
  source: { label: 'Python docs, built-in exceptions hierarchy', url: 'https://docs.python.org/3/library/exceptions.html' },
  ratio: 0.6,
  code: [
    'data = [10, 20, 30]',
    'ages = {"Ali": 30}',
    '',
    'try:',
    '    print(data[5])',
    'except IndexError:',
    '    print("IndexError")',
    '',
    'try:',
    '    print(ages["Sara"])',
    'except KeyError:',
    '    print("KeyError")',
    '',
    'try:',
    '    print(10 / 0)',
    'except ZeroDivisionError:',
    '    print("ZeroDivisionError")'
  ].join('\n'),
  metrics: [
    { key: 'caught', label: { ar: 'أخطاء اتمسكت', en: 'caught' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var cases = [
      { t: 'data[5]', e: 'IndexError', why: { ar: 'المكان برّه الحدود', en: 'position out of range' } },
      { t: 'ages["Sara"]', e: 'KeyError', why: { ar: 'المفتاح مش موجود', en: 'key missing' } },
      { t: '10 / 0', e: 'ZeroDivisionError', why: { ar: 'قسمة على صفر', en: 'division by zero' } }
    ];
    var caught = (snap.out || []).length;
    LAB.viz.title(ctx, 12, 14, api.t('ثلاث عمليات، ثلاث أخطاء متوقعة', 'three operations, three expected errors'), '#6f8199');
    var rh = Math.min(58, (h - 60) / cases.length);
    cases.forEach(function (c, i) {
      var y = 32 + i * rh;
      var done = caught > i;
      LAB.viz.box(ctx, 18, y, w * 0.36, rh - 10, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 6, label: c.t, size: 11, color: '#dbe8fb', mono: true });
      LAB.viz.arrow(ctx, 18 + w * 0.37, y + (rh - 10) / 2, 18 + w * 0.45, y + (rh - 10) / 2, { color: done ? 'rgba(239,100,114,.8)' : 'rgba(90,110,135,.5)' });
      LAB.viz.box(ctx, 18 + w * 0.46, y, w * 0.28, rh - 10, { fill: done ? 'rgba(239,100,114,.16)' : 'rgba(16,28,42,.9)', stroke: done ? 'rgba(239,100,114,.7)' : 'rgba(45,70,98,.8)', r: 6, label: c.e, size: 10, color: done ? '#ffb3bb' : '#6f8199', mono: true });
      LAB.viz.text(ctx, 18 + w * 0.76, y + (rh - 10) / 2, LAB.pick(c.why), { size: 10, color: done ? '#cfe0f5' : '#40566f' });
      if (done) LAB.viz.text(ctx, 18 + w * 0.45 - 6, y + (rh - 10) / 2, '✓', { size: 12, color: '#5bd97a', align: 'right' });
    });
    LAB.viz.text(ctx, 18, h - 20, api.t('كل نوع اتمسك على حدة، مفيش except عامة', 'each type caught on its own,  no broad except'), { size: 10, color: '#8fa7c2' });
    if (m.caught) m.caught.set(caught);
  }
});
