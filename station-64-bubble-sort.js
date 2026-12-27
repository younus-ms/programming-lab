// المحطة 64 · ترتيب الفقاعات: أكبر عنصر بيطلع لفوق
// الفكرة: مقارنة كل جارين وتبديلهم، فالأكبر بيزحف لآخر القائمة.
// الرسم: أعمدة بتتبدّل مكانها، والزوج المقارن مضيء.
LAB.def({
  num: 64, id: 'bubble-sort', category: 'sorting',
  title: { ar: 'ترتيب الفقاعات: الأكبر بيطلع لفوق', en: 'Bubble sort: the biggest bubbles up' },
  subtitle: { ar: 'مقارنات وتبديلات', en: 'comparisons and swaps' },
  card: { ar: 'كل دورة بتقارن الجيران وتبدّلهم لو مقلوبين. الأكبر بيوصل للنهاية.', en: 'Each pass compares neighbours and swaps them when out of order; the largest reaches the end.' },
  fact: {
    ar: 'الفقاعات أبسط ترتيب وأبطأه عمليًا: عدد المقارنات n²/2، وعدد التبديلات بيقرب من n²/4 في المتوسط. فايدته إنه واضح للتعليم، ومفيد فعليًا لو البيانات شبه مرتبة (بنسخة محسّنة بتوقف لو مفيش تبديل). الكود هنا بيعدّ المقارنات والتبديلات فعليًا.',
    en: 'Bubble sort is the simplest sort and the slowest in practice: about n²/2 comparisons and n²/4 swaps on average. Its value is clarity for teaching, and it is genuinely useful on nearly sorted data (an optimised version stops when a pass makes no swap). The code counts comparisons and swaps for real.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف عدد التبديلات في المخرجات، قارنه بعدد العناصر.',
    en: '<b>Try this:</b> look at the swap count in the output and compare it with the number of items.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الترتيب الفقاعي تعليمي مش إنتاجي. للعمل الحقيقي استخدم ترتيب مكتبي جاهز.',
    en: '<b>Takeaway:</b> bubble sort is for learning, not production. Real work uses a library sort.'
  },
  source: { label: 'Bubble sort, complexity and swap counts (CLRS ch. 2)', url: 'https://en.wikipedia.org/wiki/Bubble_sort' },
  ratio: 0.58,
  code: [
    'data = [5, 2, 9, 1, 6]',
    'n = len(data)',
    'compares = 0',
    'swaps = 0',
    'for i in range(n):',
    '    for j in range(0, n - 1 - i):',
    '        compares = compares + 1',
    '        if data[j] > data[j + 1]:',
    '            temp = data[j]',
    '            data[j] = data[j + 1]',
    '            data[j + 1] = temp',
    '            swaps = swaps + 1',
    'print(data, compares, swaps)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'مقارنات', en: 'comparisons' } },
    { key: 's', label: { ar: 'تبديلات', en: 'swaps' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var j = snap.globals.j, i = snap.globals.i;
    LAB.viz.title(ctx, 12, 14, api.t('الأعمدة: الزوج المقارن مضيء', 'bars: the compared pair is lit'), '#6f8199');
    var max = Math.max.apply(null, data.concat([1]));
    var bw = Math.min(56, (w - 60) / Math.max(1, data.length));
    var baseY = h - 60;
    data.forEach(function (v, k) {
      var x = 30 + k * bw;
      var hgt = (baseY - 60) * (v / max);
      var active = (k === j || k === j + 1);
      LAB.viz.box(ctx, x + 3, baseY - hgt, bw - 8, hgt, {
        fill: active ? 'rgba(247,178,63,.4)' : 'rgba(102,217,192,.25)',
        stroke: active ? 'rgba(247,178,63,.9)' : 'rgba(102,217,192,.6)', r: 4,
        label: String(v), size: 10, color: '#e7eefb', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, baseY + 12, String(k), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 40, (w - 50) / 2, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('مقارنات: ', 'comparisons: ') + (snap.globals.compares || 0), size: 10, color: '#a9bad2', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 40, (w - 50) / 2, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('تبديلات: ', 'swaps: ') + (snap.globals.swaps || 0), size: 10, color: '#ffd79a', mono: true });
    if (m.c) m.c.set(snap.globals.compares || 0);
    if (m.s) m.s.set(snap.globals.swaps || 0);
  }
});
