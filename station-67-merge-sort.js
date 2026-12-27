// المحطة 67 · ترتيب الدمج: فرّق ثم اجمع
// الفكرة: قسّم القائمة نصفين، رتّب كل نصف، ثم ادمجهم · والتكلفة n log n.
// الرسم: شجرة تقسيم، والدمج بيرجّع نصين مرتبين لنص واحد.
LAB.def({
  num: 67, id: 'merge-sort', category: 'sorting',
  title: { ar: 'ترتيب الدمج: فرّق ثم اجمع', en: 'Merge sort: divide, then combine' },
  subtitle: { ar: 'التقسيم والدمج', en: 'splitting and merging' },
  card: { ar: 'قسّم لحد عنصر واحد، وبعدين ادمج النصين المرتبين في نص مرتب.', en: 'Split down to single items, then merge sorted halves back into one sorted run.' },
  fact: {
    ar: 'الدمج بيقسّم المشكلة لنصين، فعمق التقسيم log n، وكل مستوى بيكلّف n عمل للدمج، يعني n log n. ده أسرع بكتير من n² على البيانات الكبيرة، والثمن مساحة إضافية للمصفوفة المؤقتة. الكود هنا بيدمج بنطاقات (بدون تقطيع) وبيعدّ المقارنات.',
    en: 'Merge sort halves the problem, so the split depth is log n and each level costs n work to merge, n log n. That is far faster than n² on large data, and the price is extra space for the temporary array. The code merges by index ranges (no slicing) and counts comparisons.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة وشوف عمق التكرار بيزيد ثم بيرجع، والدمج بيملأ النطاقات.',
    en: '<b>Try this:</b> step through: the recursion deepens, then returns as merges fill ranges.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> «فرّق ثم اجمع» أساس ترتيب البيانات الكبيرة: n log n بدل n².',
    en: '<b>Takeaway:</b> divide-and-conquer is the basis of large-scale sorting: n log n instead of n².'
  },
  source: { label: 'Merge sort, divide and conquer, O(n log n)', url: 'https://en.wikipedia.org/wiki/Merge_sort' },
  ratio: 0.6,
  code: [
    'data = [8, 3, 5, 1, 9, 2]',
    'work = data.copy()',
    'compares = 0',
    '',
    'def merge(lo, mid, hi):',
    '    left = lo',
    '    right = mid + 1',
    '    temp = []',
    '    while left <= mid and right <= hi:',
    '        compares = compares + 1',
    '        if data[left] <= data[right]:',
    '            temp.append(data[left])',
    '            left = left + 1',
    '        else:',
    '            temp.append(data[right])',
    '            right = right + 1',
    '    while left <= mid:',
    '        temp.append(data[left])',
    '        left = left + 1',
    '    while right <= hi:',
    '        temp.append(data[right])',
    '        right = right + 1',
    '    for k in range(len(temp)):',
    '        data[lo + k] = temp[k]',
    '',
    'def sort(lo, hi):',
    '    if lo >= hi:',
    '        return 0',
    '    mid = (lo + hi) // 2',
    '    sort(lo, mid)',
    '    sort(mid + 1, hi)',
    '    merge(lo, mid, hi)',
    '    return 0',
    '',
    'sort(0, len(data) - 1)',
    'print(data, compares)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'مقارنات', en: 'comparisons' } },
    { key: 'd', label: { ar: 'عمق', en: 'depth' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var lo = snap.globals.lo, hi = snap.globals.hi, mid = snap.globals.mid;
    LAB.viz.title(ctx, 12, 14, api.t('النطاق الحالي: lo · mid · hi', 'the current range: lo · mid · hi'), '#6f8199');
    var bw = Math.min(56, (w - 60) / Math.max(1, data.length));
    var x0 = (w - bw * data.length) / 2;
    data.forEach(function (v, k) {
      var x = x0 + k * bw;
      var inRange = (typeof lo === 'number' && typeof hi === 'number') ? (k >= lo && k <= hi) : false;
      var isMid = (k === mid);
      LAB.viz.box(ctx, x + 3, 40, bw - 6, 44, {
        fill: isMid ? 'rgba(247,178,63,.28)' : inRange ? 'rgba(74,210,192,.16)' : 'rgba(16,28,42,.9)',
        stroke: isMid ? 'rgba(247,178,63,.85)' : inRange ? 'rgba(74,210,192,.5)' : 'rgba(45,70,98,.8)', r: 5,
        label: String(v), size: 12, color: inRange ? '#dbe8fb' : '#4c627d', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, 96, String(k), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    // شجرة مبسطة
    var depth = snap.maxDepth || 0;
    LAB.viz.text(ctx, 20, 128, api.t('عمق التقسيم الحالي: ', 'current split depth: ') + depth, { size: 10, color: '#8fa7c2', mono: true });
    LAB.viz.box(ctx, 20, h - 42, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('مقارنات الدمج: ', 'merge comparisons: ') + (snap.globals.compares || 0), size: 10.5, color: '#a9bad2', mono: true });
    if (m.c) m.c.set(snap.globals.compares || 0);
    if (m.d) m.d.set(depth);
  }
});
