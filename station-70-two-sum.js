// المحطة 70 · من n² لـ n: البحث عن زوج مجموعه هدف
// الفكرة: الحل الساذج بيجرّب كل زوج (n²)؛ والحل بالقاموس بيدوّر على المكمّل (n).
// الرسم: مقارنة عدد المحاولات في الحلين.
LAB.def({
  num: 70, id: 'two-sum', category: 'sorting',
  title: { ar: 'من n² لـ n: زوج مجموعه هدف', en: 'From n² to n: a pair that adds to a target' },
  subtitle: { ar: 'الحل الساذج مقابل القاموس', en: 'naive versus dictionary' },
  card: { ar: 'بدل ما تجرّب كل زوج، خزّن اللي شفته واسأل: ناقصني كام؟', en: 'Instead of trying every pair, store what you have seen and ask what is missing.' },
  fact: {
    ar: 'الحل الساذج بيلف على كل زوج ممكن: n²/2 محاولة. الحل الذكي بيمشي مرة واحدة: لكل رقم، يحسب المكمّل (الهدف − الرقم) ويسأل القاموس إذا كان شافه قبل كده، خطوة واحدة لكل عنصر. نفس النتيجة، تكلفة مختلفة تمامًا. الكود هنا بينفّذ الاتنين ويعدّ المحاولات فعلًا.',
    en: 'The naive solution tries every possible pair: about n²/2 attempts. The clever one walks once: for each number it computes the complement (target − number) and asks the dictionary whether it was seen, one step per item. Same answer, entirely different cost. The code runs both and counts the attempts for real.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر القائمة وشوف عدّاد الحل الساذج بينفجر والقاموس بيفضل خطي.',
    en: '<b>Try this:</b> grow the list and watch the naive counter explode while the dictionary stays linear.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> كتير من مسائل n² بتتحوّل لـ n بمجرد تخزين اللي شفته. ده أهم تحسين عملي في البرمجة.',
    en: '<b>Takeaway:</b> many n² problems become n once you store what you have seen. That is the most useful optimisation in practice.'
  },
  source: { label: 'Two-sum, naive O(n²) versus hash-map O(n)', url: 'https://en.wikipedia.org/wiki/3SUM' },
  ratio: 0.56,
  code: [
    'nums = [2, 7, 11, 15, 3, 6]',
    'target = 9',
    '',
    'naive = 0',
    'pair = []',
    'for i in range(len(nums)):',
    '    for j in range(i + 1, len(nums)):',
    '        naive = naive + 1',
    '        if nums[i] + nums[j] == target:',
    '            pair = [nums[i], nums[j]]',
    '',
    'seen = {}',
    'fast = 0',
    'fast_pair = []',
    'for n in nums:',
    '    need = target - n',
    '    fast = fast + 1',
    '    if need in seen:',
    '        fast_pair = [need, n]',
    '        break',
    '    seen[n] = True',
    'print(naive, fast, pair, fast_pair)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'محاولات ساذجة', en: 'naive' } },
    { key: 'f', label: { ar: 'محاولات القاموس', en: 'fast' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var nums = snap.globals.nums || [];
    var naive = snap.globals.naive || 0;
    var fast = snap.globals.fast || 0;
    LAB.viz.title(ctx, 12, 14, api.t('نفس السؤال، طريقتان', 'the same question, two methods'), '#6f8199');
    // الصف
    var cw = Math.min(52, (w - 40) / Math.max(1, nums.length));
    var x0 = (w - cw * nums.length) / 2;
    nums.forEach(function (v, i) {
      LAB.viz.box(ctx, x0 + i * cw + 2, 32, cw - 4, 34, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 5, label: String(v), size: 11, color: '#dbe8fb', mono: true });
    });
    // المقارنة
    var barW = w - 60;
    LAB.viz.text(ctx, 20, 90, api.t('ساذج: كل زوج', 'naive: every pair'), { size: 10, color: '#ff9aa4' });
    LAB.viz.box(ctx, 20, 100, barW, 22, { fill: 'rgba(239,100,114,.10)', stroke: 'rgba(239,100,114,.4)', r: 4 });
    LAB.viz.box(ctx, 20, 100, barW * Math.min(1, naive / Math.max(1, naive)), 22, { fill: 'rgba(239,100,114,.45)', stroke: false, r: 4 });
    LAB.viz.text(ctx, 28, 111, String(naive), { size: 10.5, color: '#ffd5da', mono: true });
    LAB.viz.text(ctx, 20, 138, api.t('قاموس: مرة واحدة', 'dictionary: one pass'), { size: 10, color: '#7fe0c8' });
    LAB.viz.box(ctx, 20, 148, barW, 22, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.4)', r: 4 });
    LAB.viz.box(ctx, 20, 148, Math.max(3, barW * (fast / Math.max(1, naive))), 22, { fill: 'rgba(74,210,192,.55)', stroke: false, r: 4 });
    LAB.viz.text(ctx, 28 + Math.max(3, barW * (fast / Math.max(1, naive))) + 6, 159, String(fast), { size: 10.5, color: '#bff3ea', mono: true });
    var pair = snap.globals.pair, fastPair = snap.globals.fast_pair;
    LAB.viz.box(ctx, 20, h - 44, w - 40, 28, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('النتيجة: ', 'result: ') + window.ProgLab.repr(fastPair || pair) + api.t('  ·  نفس الإجابة بطريقتين', '  ·  the same answer, two ways'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.n) m.n.set(naive);
    if (m.f) m.f.set(fast);
  }
});
