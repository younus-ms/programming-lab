// المحطة 84 · التغطية: أي أجزاء الكود اتجرّبت؟
// الفكرة: التغطية بتعدّ الفروع اللي اتنفّذت، والفروع الميتة بتفضل مخفية.
// الرسم: قائمة فروع، والمُنفّذ منها مضيء.
LAB.def({
  num: 84, id: 'coverage', category: 'testing',
  title: { ar: 'التغطية: أي فروع اتجرّبت فعلًا؟', en: 'Coverage: which branches actually ran?' },
  subtitle: { ar: 'الفروع الميتة', en: 'dead branches' },
  card: { ar: '٣ اختبارات ممكن تعدّي وفرع كامل ميت. التغطية بتوريك الفرع اللي محدش لمسه.', en: 'Three tests can pass while a whole branch never runs. Coverage shows the untouched branch.' },
  fact: {
    ar: 'التغطية بتقول أي أسطر أو فروع اتنفّذت أثناء الاختبارات. تغطية ١٠٠٪ مابتضمنش صحة الكود، لكن تغطية ناقصة بتضمن إن فيه كود محدش جرّبه. الفايدة الحقيقية: بتكشف الفروع اللي بتتكتب ومحدش بيوصلها، وغالبًا فيها الغلط.',
    en: 'Coverage reports which lines or branches ran during the tests. One hundred percent does not prove correctness, but low coverage proves some code was never exercised. The real value: it exposes branches nobody reaches, which is where bugs usually sit.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف فرع «سالب» بيتنفّذ ولا لأ مع المدخلات الحالية.',
    en: '<b>Try this:</b> check whether the negative branch runs with the current inputs.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التغطية خريطة، مش شهادة. استخدمها تلاقي الفروع الميتة، مش تتطمن.',
    en: '<b>Takeaway:</b> coverage is a map, not a certificate. Use it to find dead branches, not to feel safe.'
  },
  source: { label: 'Code coverage, branch coverage and its limits', url: 'https://en.wikipedia.org/wiki/Code_coverage' },
  ratio: 0.58,
  code: [
    'def classify(n):',
    '    hit = {}',
    '    if n > 0:',
    '        hit["positive"] = True',
    '        return "pos"',
    '    if n < 0:',
    '        hit["negative"] = True',
    '        return "neg"',
    '    hit["zero"] = True',
    '    return "zero"',
    '',
    'seen = {}',
    'tests = [5, 2, 9]',
    'for t in tests:',
    '    r = classify(t)',
    'seen[r] = True',
    'covered = len(seen)',
    'print(covered, seen)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'فروع مغطّاة', en: 'covered' } },
    { key: 't', label: { ar: 'فروع الكل', en: 'total' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var seen = snap.globals.seen;
    var branches = [
      { id: 'pos', t: api.t('n > 0 (موجب)', 'n > 0 (positive)') },
      { id: 'neg', t: api.t('n < 0 (سالب)', 'n < 0 (negative)') },
      { id: 'zero', t: api.t('n = 0 (صفر)', 'n = 0 (zero)') }
    ];
    LAB.viz.title(ctx, 12, 14, api.t('الفروع الثلاثة وحالتها', 'the three branches and their state'), '#6f8199');
    var rh = Math.min(52, (h - 90) / 3);
    branches.forEach(function (b, i) {
      var y = 34 + i * rh;
      var hit = seen && seen.has ? seen.has(b.id) : false;
      LAB.viz.box(ctx, 20, y, w - 40, rh - 10, {
        fill: hit ? 'rgba(91,217,122,.14)' : 'rgba(60,20,24,.45)',
        stroke: hit ? 'rgba(91,217,122,.55)' : 'rgba(239,100,114,.45)', r: 7
      });
      LAB.viz.text(ctx, 32, y + (rh - 10) / 2, b.t, { size: 11, color: hit ? '#b8f0c5' : '#ffb3bb' });
      LAB.viz.text(ctx, w - 32, y + (rh - 10) / 2, hit ? api.t('اتجرّب ✓', 'covered ✓') : api.t('ميت، محدش وصله', 'dead,  never reached'), { size: 9.5, color: hit ? '#8fe6a3' : '#ff9aa4', align: 'right' });
    });
    var covered = seen && seen.size ? seen.size : 0;
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('تغطية الفروع: ', 'branch coverage: ') + covered + ' / 3', size: 10.5, color: '#a9bad2', mono: true });
    if (m.c) m.c.set(covered);
    if (m.t) m.t.set(3);
  }
});
