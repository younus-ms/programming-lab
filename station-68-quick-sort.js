// المحطة 68 · الترتيب السريع: محور بيقسّم
// الفكرة: اختار محور، وحط الأصغر على شماله والأكبر على يمينه، وكرّر على الجانبين.
// الرسم: صف والقسمة حول المحور، مع مؤشرات الفحص.
LAB.def({
  num: 68, id: 'quick-sort', category: 'sorting',
  title: { ar: 'الترتيب السريع: محور بيقسّم', en: 'Quicksort: a pivot that splits' },
  subtitle: { ar: 'التقسيم حول المحور', en: 'partitioning around a pivot' },
  card: { ar: 'اختار محور، ورتّب الأصغر شماله والأكبر يمينه، وبعدها كل جانب لوحده.', en: 'Pick a pivot, put smaller items left and larger right, then sort each side.' },
  fact: {
    ar: 'الترتيب السريع أسرع عمليًا في الغالب لأنه بيشتغل في المكان (بدون مصفوفة إضافية) وبيقسّم بسرعة. متوسط تكلفته n log n، لكن لو اختار محور سيئ كل مرة (أصغر أو أكبر عنصر) بيقع لـ n². عشان كده التطبيقات الحقيقية بتختار المحور عشوائيًا أو بالوسيط.',
    en: 'Quicksort is usually fastest in practice because it works in place (no extra array) and partitions quickly. Its average cost is n log n, but a consistently bad pivot (smallest or largest item) degrades it to n². That is why real implementations pick the pivot at random or use a median.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف المحور في كل قسمة، والأصغر بيتجمّع على شماله.',
    en: '<b>Try this:</b> watch the pivot at each partition as smaller items gather to its left.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اختيار المحور مش تفصيلة: هو الفرق بين n log n و n².',
    en: '<b>Takeaway:</b> pivot choice is not a detail: it is the difference between n log n and n².'
  },
  source: { label: 'Quicksort, average and worst-case behaviour', url: 'https://en.wikipedia.org/wiki/Quicksort' },
  ratio: 0.58,
  code: [
    'data = [7, 2, 9, 4, 3, 8]',
    'compares = 0',
    '',
    'def partition(lo, hi):',
    '    pivot = data[hi]',
    '    i = lo - 1',
    '    for j in range(lo, hi):',
    '        compares = compares + 1',
    '        if data[j] <= pivot:',
    '            i = i + 1',
    '            temp = data[i]',
    '            data[i] = data[j]',
    '            data[j] = temp',
    '    temp = data[i + 1]',
    '    data[i + 1] = data[hi]',
    '    data[hi] = temp',
    '    return i + 1',
    '',
    'def quick(lo, hi):',
    '    if lo >= hi:',
    '        return 0',
    '    p = partition(lo, hi)',
    '    quick(lo, p - 1)',
    '    quick(p + 1, hi)',
    '    return p',
    '',
    'quick(0, len(data) - 1)',
    'print(data, compares)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'مقارنات', en: 'comparisons' } },
    { key: 'p', label: { ar: 'المحور', en: 'pivot index' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var p = snap.globals.p;
    var lo = snap.globals.lo, hi = snap.globals.hi, j = snap.globals.j;
    LAB.viz.title(ctx, 12, 14, api.t('القسمة: المحور بين الأصغر والأكبر', 'partition: the pivot between smaller and larger'), '#6f8199');
    var bw = Math.min(58, (w - 60) / Math.max(1, data.length));
    var x0 = (w - bw * data.length) / 2;
    data.forEach(function (v, k) {
      var x = x0 + k * bw;
      var isPivot = (k === p);
      var scanning = (k === j);
      LAB.viz.box(ctx, x + 3, 40, bw - 6, 44, {
        fill: isPivot ? 'rgba(247,178,63,.30)' : scanning ? 'rgba(124,140,248,.22)' : 'rgba(16,28,42,.92)',
        stroke: isPivot ? 'rgba(247,178,63,.9)' : scanning ? 'rgba(124,140,248,.7)' : 'rgba(45,70,98,.85)', r: 5,
        label: String(v), size: 12, color: isPivot ? '#ffd79a' : '#dbe8fb', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, 96, String(k), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    if (typeof p === 'number') {
      LAB.viz.arrow(ctx, x0 + p * bw + bw / 2, 118, x0 + p * bw + bw / 2, 108, { color: 'rgba(247,178,63,.8)', head: 5 });
      LAB.viz.text(ctx, x0 + p * bw + bw / 2, 130, api.t('المحور', 'pivot'), { size: 9, color: '#ffd79a', align: 'center' });
    }
    LAB.viz.box(ctx, 20, h - 42, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('مقارنات: ', 'comparisons: ') + (snap.globals.compares || 0), size: 10.5, color: '#a9bad2', mono: true });
    if (m.c) m.c.set(snap.globals.compares || 0);
    if (m.p) m.p.set(typeof p === 'number' ? p : '·');
  }
});
