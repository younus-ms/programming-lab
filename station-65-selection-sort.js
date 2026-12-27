// المحطة 65 · ترتيب الاختيار: أصغر عنصر بيتحط في مكانه
// الفكرة: كل دورة بتدوّر على الأصغر المتبقي وتحطه في أول الجزء غير المرتّب.
// الرسم: الجزء المرتّب على الشمال، والأصغر المختار مضيء.
LAB.def({
  num: 65, id: 'selection-sort', category: 'sorting',
  title: { ar: 'ترتيب الاختيار: أصغر عنصر لمكانه', en: 'Selection sort: the smallest goes to its place' },
  subtitle: { ar: 'بحث عن الأصغر', en: 'finding the minimum' },
  card: { ar: 'كل دورة بتختار الأصغر من الباقي وتبدّله مع أول خانة غير مرتّبة.', en: 'Each pass picks the smallest of what is left and swaps it into the first unsorted slot.' },
  fact: {
    ar: 'الاختيار بيعمل مقارنات أكتر من التبديلات: n²/2 مقارنة، لكن على الأكثر n تبديل. ده مفيد لو التبديل مكلف (عناصر كبيرة) لأن الشغل الثقيل بيقل. الفرق عن الفقاعات: هنا كل عنصر بيتحط في مكانه النهائي مرة واحدة.',
    en: 'Selection does more comparisons than swaps: about n²/2 comparisons but at most n swaps. That helps when a swap is expensive (large records), because the heavy work is rare. Unlike bubble sort, each item is placed in its final position exactly once.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن عدد التبديلات (5 عناصر = 5 تبديلات كحد أقصى).',
    en: '<b>Try this:</b> check the swaps: at most one per item.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو التبديل مكلف، الاختيار أنسب من الفقاعات. لكن الاتنين تربيعي.',
    en: '<b>Takeaway:</b> when swaps are expensive, selection beats bubble. Both are still quadratic.'
  },
  source: { label: 'Selection sort, comparison and swap bounds', url: 'https://en.wikipedia.org/wiki/Selection_sort' },
  ratio: 0.58,
  code: [
    'data = [7, 3, 8, 2, 6]',
    'n = len(data)',
    'swaps = 0',
    'for i in range(n):',
    '    min_i = i',
    '    for j in range(i + 1, n):',
    '        if data[j] < data[min_i]:',
    '            min_i = j',
    '    if min_i != i:',
    '        temp = data[i]',
    '        data[i] = data[min_i]',
    '        data[min_i] = temp',
    '        swaps = swaps + 1',
    'print(data, swaps)'
  ].join('\n'),
  metrics: [
    { key: 's', label: { ar: 'تبديلات', en: 'swaps' } },
    { key: 'i', label: { ar: 'الجزء المرتّب', en: 'sorted prefix' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var i = snap.globals.i, minI = snap.globals.min_i;
    LAB.viz.title(ctx, 12, 14, api.t('الجزء المرتّب على الشمال', 'the sorted prefix on the left'), '#6f8199');
    var bw = Math.min(62, (w - 60) / Math.max(1, data.length));
    var x0 = (w - bw * data.length) / 2;
    data.forEach(function (v, k) {
      var x = x0 + k * bw;
      var sorted = (typeof i === 'number') && k < i;
      var isMin = (k === minI);
      LAB.viz.box(ctx, x + 3, 40, bw - 6, 48, {
        fill: isMin ? 'rgba(247,178,63,.30)' : sorted ? 'rgba(91,217,122,.18)' : 'rgba(16,28,42,.92)',
        stroke: isMin ? 'rgba(247,178,63,.85)' : sorted ? 'rgba(91,217,122,.55)' : 'rgba(45,70,98,.85)', r: 6,
        label: String(v), size: 13, color: isMin ? '#ffd79a' : sorted ? '#b8f0c5' : '#dbe8fb', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, 102, String(k), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    LAB.viz.text(ctx, 20, 130, api.t('الأخضر = مثبّت في مكانه النهائي · البرتقالي = أصغر المتبقي', 'green = fixed in its final place · orange = smallest remaining'), { size: 9.5, color: '#6f8199' });
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('تبديلات: ', 'swaps: ') + (snap.globals.swaps || 0) + api.t('  (أقصى عدد = عدد العناصر)', '  (at most one per item)'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.s) m.s.set(snap.globals.swaps || 0);
    if (m.i) m.i.set(typeof i === 'number' ? i : 0);
  }
});
