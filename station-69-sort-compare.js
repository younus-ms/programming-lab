// المحطة 69 · مقارنة الترتيبات: الأرقام بتحكم
// الفكرة: نفس البيانات، ثلاثة ترتيبات، وعدد المقارنات بيحدد الفرق.
// الرسم: ثلاثة أعمدة بعدّادات المقارنات.
LAB.def({
  num: 69, id: 'sort-compare', category: 'sorting',
  title: { ar: 'مقارنة الترتيبات: الأرقام بتحكم', en: 'Comparing sorts: the numbers decide' },
  subtitle: { ar: 'فقاعات · اختيار · إدراج', en: 'bubble · selection · insertion' },
  card: { ar: 'نفس البيانات: الفقاعات والاختيار بيعملوا مقارنات أكتر من الإدراج على بيانات شبه مرتبة.', en: 'Same data: bubble and selection compare more than insertion on nearly sorted input.' },
  fact: {
    ar: 'الأرقام هنا مش تقديرات: البرنامج بينفّذ الترتيبات الثلاثة على نسخ من نفس البيانات ويعدّ المقارنات. الفرق بيبان بوضوح على بيانات شبه مرتبة: الإدراج بيقرب من n، والاتنين التانيين بيفضلوا تربيعيين. القاعدة: اختار الترتيب حسب شكل بياناتك، مش حسب شهرته.',
    en: 'These numbers are not estimates: the program runs all three sorts on copies of the same data and counts comparisons. The gap is clearest on nearly sorted input: insertion approaches n while the other two stay quadratic. The rule: choose the sort for the shape of your data, not its fame.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر البيانات لـ [1,2,3,4,5,6] وشوف الإدراج بينزل لأقل عدد.',
    en: '<b>Try this:</b> change the data to [1,2,3,4,5,6] and watch insertion drop to the fewest comparisons.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> قِس، متخمّنش. نفس الخوارزمية بتختلف حسب ترتيب الدخل.',
    en: '<b>Takeaway:</b> measure, do not guess. The same algorithm differs with the input order.'
  },
  source: { label: 'Sorting algorithm comparison, best/average/worst cases', url: 'https://en.wikipedia.org/wiki/Sorting_algorithm' },
  ratio: 0.58,
  code: [
    'base = [6, 1, 5, 2, 4, 3]',
    '',
    'def bubble(arr):',
    '    c = 0',
    '    n = len(arr)',
    '    for i in range(n):',
    '        for j in range(0, n - 1 - i):',
    '            c = c + 1',
    '            if arr[j] > arr[j + 1]:',
    '                t = arr[j]',
    '                arr[j] = arr[j + 1]',
    '                arr[j + 1] = t',
    '    return c',
    '',
    'def selection(arr):',
    '    c = 0',
    '    n = len(arr)',
    '    for i in range(n):',
    '        m = i',
    '        for j in range(i + 1, n):',
    '            c = c + 1',
    '            if arr[j] < arr[m]:',
    '                m = j',
    '    return c',
    '',
    'def insertion(arr):',
    '    c = 0',
    '    for i in range(1, len(arr)):',
    '        key = arr[i]',
    '        j = i - 1',
    '        while j >= 0:',
    '            c = c + 1',
    '            if arr[j] > key:',
    '                arr[j + 1] = arr[j]',
    '                j = j - 1',
    '            else:',
    '                break',
    '        arr[j + 1] = key',
    '    return c',
    '',
    'a = base.copy()',
    'b = base.copy()',
    'd = base.copy()',
    'print(bubble(a), selection(b), insertion(d))'
  ].join('\n'),
  metrics: [
    { key: 'b', label: { ar: 'فقاعات', en: 'bubble' } },
    { key: 's', label: { ar: 'اختيار', en: 'selection' } },
    { key: 'i', label: { ar: 'إدراج', en: 'insertion' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var out = snap.out.length ? String(snap.out[snap.out.length - 1]).split(' ') : [];
    var vals = out.map(function (x) { return Number(x) || 0; });
    LAB.viz.title(ctx, 12, 14, api.t('عدد المقارنات لنفس البيانات', 'comparisons on the same data'), '#6f8199');
    var labels = [api.t('فقاعات', 'bubble'), api.t('اختيار', 'selection'), api.t('إدراج', 'insertion')];
    var colors = ['#ef6472', '#f7b23f', '#4ad2c0'];
    var max = Math.max.apply(null, vals.concat([1]));
    var bw = Math.min(90, (w - 100) / 3);
    var baseY = h - 70;
    for (var i = 0; i < 3; i++) {
      var x = 50 + i * (bw + 26);
      var v = vals[i] || 0;
      var hgt = Math.max(4, (baseY - 60) * (v / max));
      LAB.viz.box(ctx, x, baseY - hgt, bw, hgt, { fill: colors[i] + '33', stroke: colors[i] + 'aa', r: 5, label: v ? String(v) : '', size: 12, color: colors[i], mono: true, labelY: baseY - hgt / 2 });
      LAB.viz.text(ctx, x + bw / 2, baseY + 14, labels[i], { size: 10, color: colors[i], align: 'center' });
    }
    if (!vals.length) LAB.viz.text(ctx, w / 2, h / 2, api.t('بيحسب…', 'counting…'), { size: 11, color: '#4c627d', align: 'center' });
    LAB.viz.box(ctx, 20, h - 34, w - 40, 22, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('الإدراج بيربح على البيانات شبه المرتبة', 'insertion wins on nearly sorted data'), size: 10, color: '#8fa7c2' });
    if (m.b) m.b.set(vals[0] || 0);
    if (m.s) m.s.set(vals[1] || 0);
    if (m.i) m.i.set(vals[2] || 0);
  }
});
