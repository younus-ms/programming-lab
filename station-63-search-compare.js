// المحطة 63 · البحث الخطي والثنائي
// الفكرة: البحث الخطي بيلف على الكل، والثنائي بينصّف النطاق · بشرط الترتيب.
// الرسم: صف عناصر، ونطاق البحث بيتقلّص في الثنائي.
LAB.def({
  num: 63, id: 'search-compare', category: 'complexity',
  title: { ar: 'البحث الخطي والثنائي: نطاق بيتقلّص', en: 'Linear and binary search: a shrinking range' },
  subtitle: { ar: 'الشرط: الترتيب', en: 'the precondition: sorted' },
  card: { ar: 'خطي: ٣٢ مقارنة لـ ٣٢ عنصر. ثنائي: ٥ مقارنات، بس لازم القائمة مرتبة.', en: 'Linear: 32 comparisons for 32 items. Binary: five,  but the list must be sorted.' },
  fact: {
    ar: 'البحث الثنائي بيقارن بالعنصر الأوسط ويستبعد نص النطاق كل خطوة، فعدد الخطوات = log₂(n). الشرط المسبق إن القائمة مرتبة؛ لو مش مرتبة، النتيجة غلط ولو الكود «صح». الكود هنا بيعمل البحثين ويعدّ المقارنات فعليًا، والفرق بيظهر في العدّاد.',
    en: 'Binary search compares with the middle element and discards half the range each step, so steps = log₂(n). The precondition is a sorted list; if it is not sorted the answer is wrong even when the code "looks right". The code runs both searches and counts comparisons for real, and the gap shows in the counters.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن عدّادي المقارنات في المخرجات.',
    en: '<b>Try this:</b> compare the two comparison counters in the output.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الترتيب تكلفة بتدفعها مرة، والبحث الثنائي بيرجّعها كل مرة بتدوّر.',
    en: '<b>Takeaway:</b> sorting is a cost you pay once, and binary search pays it back on every lookup.'
  },
  source: { label: 'Binary search, algorithm and preconditions (CLRS ch. 2)', url: 'https://en.wikipedia.org/wiki/Binary_search_algorithm' },
  ratio: 0.58,
  code: [
    'data = [3, 8, 12, 17, 21, 25, 29, 33, 38, 41, 46, 50, 55, 60, 66, 71]',
    'target = 66',
    '',
    'linear = 0',
    'found_at = -1',
    'for i in range(len(data)):',
    '    linear = linear + 1',
    '    if data[i] == target:',
    '        found_at = i',
    '        break',
    '',
    'lo = 0',
    'hi = len(data) - 1',
    'binary = 0',
    'while lo <= hi:',
    '    mid = (lo + hi) // 2',
    '    binary = binary + 1',
    '    if data[mid] == target:',
    '        break',
    '    if data[mid] < target:',
    '        lo = mid + 1',
    '    else:',
    '        hi = mid - 1',
    'print(linear, binary, found_at)'
  ].join('\n'),
  metrics: [
    { key: 'lin', label: { ar: 'مقارنات خطية', en: 'linear' } },
    { key: 'bin', label: { ar: 'مقارنات ثنائية', en: 'binary' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var lo = snap.globals.lo, hi = snap.globals.hi, mid = snap.globals.mid;
    var target = snap.globals.target;
    LAB.viz.title(ctx, 12, 14, api.t('الصف: النطاق الحالي للبحث الثنائي مضيء', 'the row: the current binary-search range is lit'), '#6f8199');
    var cw = Math.min(46, (w - 40) / Math.max(1, data.length));
    var x0 = (w - cw * data.length) / 2;
    data.forEach(function (v, i) {
      var x = x0 + i * cw;
      var inRange = (typeof lo === 'number' && typeof hi === 'number') ? (i >= lo && i <= hi) : true;
      var isMid = (i === mid);
      LAB.viz.box(ctx, x + 1, 34, cw - 3, 34, {
        fill: isMid ? 'rgba(247,178,63,.28)' : inRange ? 'rgba(74,210,192,.14)' : 'rgba(16,28,42,.7)',
        stroke: isMid ? 'rgba(247,178,63,.85)' : inRange ? 'rgba(74,210,192,.45)' : 'rgba(40,60,84,.6)', r: 4,
        label: String(v), size: Math.min(10, cw * 0.32), color: v === target ? '#ffd79a' : (inRange ? '#dbe8fb' : '#4c627d'), mono: true
      });
    });
    LAB.viz.text(ctx, x0, 86, api.t('العناصر المظللة = النطاق المتبقي', 'lit cells = remaining range'), { size: 9.5, color: '#6f8199' });
    LAB.viz.box(ctx, 20, h - 74, (w - 50) / 2, 34, { fill: 'rgba(239,100,114,.10)', stroke: 'rgba(239,100,114,.4)', r: 6, label: api.t('خطي: ', 'linear: ') + (snap.globals.linear || 0), size: 11, color: '#ffb3bb', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 74, (w - 50) / 2, 34, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.4)', r: 6, label: api.t('ثنائي: ', 'binary: ') + (snap.globals.binary || 0), size: 11, color: '#bff3ea', mono: true });
    LAB.viz.text(ctx, 20, h - 26, api.t('الثنائي بينصّف النطاق كل خطوة، بس القائمة لازم تكون مرتبة', 'binary halves the range each step,  but the list must be sorted'), { size: 10, color: '#8fa7c2' });
    if (m.lin) m.lin.set(snap.globals.linear || 0);
    if (m.bin) m.bin.set(snap.globals.binary || 0);
  }
});
