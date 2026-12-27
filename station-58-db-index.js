// المحطة 58 · الفهرس: من مرور كامل لوصول مباشر
// الفكرة: بدون فهرس، البحث بيلف على كل صف؛ ومع الفهرس بيروح للصف على طول.
// الرسم: مقارنة عدد المقارنات بين المرور والفهرس.
LAB.def({
  num: 58, id: 'db-index', category: 'db',
  title: { ar: 'الفهرس: من مرور كامل لوصول مباشر', en: 'An index: from a full scan to a direct hit' },
  subtitle: { ar: 'تكلفة البحث', en: 'lookup cost' },
  card: { ar: 'بحث في ١٠٠٠٠ صف: ١٠٠٠٠ مقارنة بدون فهرس، وقرابة ١٤ مع فهرس شجري.', en: 'Searching 10,000 rows: 10,000 comparisons without an index, about 14 with a tree index.' },
  fact: {
    ar: 'الفهرس بنية إضافية (شجرة أو جدول تجزئة) بترتّب قيم العمود، فالبحث بيقفز للنطاق المطلوب بدل ما يقرأ الكل. التكلفة: مساحة إضافية، وبطء في الكتابة لأن الفهرس لازم يتحدّث. عشان كده مش كل عمود محتاج فهرس: الأعمدة اللي بتتقرأ كتير وتتكتب قليل هي المرشحة.',
    en: 'An index is an extra structure (a tree or hash) ordering the column values, so a lookup jumps to the range instead of reading everything. The price: extra space and slower writes, because the index must be maintained. That is why not every column needs one: columns read often and written rarely are the candidates.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن 10,000 مقارنة بـ 14، الفرق مش نسبة، ده فرق في الشكل.',
    en: '<b>Try this:</b> compare 10,000 with 14, not a percentage difference, a difference in shape.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الفهرس بيقلّل القراءة ويزوّد الكتابة. القرار بيعتمد على نسبة القراءة للكتابة.',
    en: '<b>Takeaway:</b> an index cuts reads and adds write cost. The decision depends on the read-to-write ratio.'
  },
  source: { label: 'PostgreSQL docs, indexes and index-only scans', url: 'https://www.postgresql.org/docs/current/indexes.html' },
  ratio: 0.56,
  code: [
    'rows = 10000',
    'scan_steps = 0',
    'i = 0',
    'while i < rows:',
    '    scan_steps = scan_steps + 1',
    '    i = i + 1',
    '',
    'index_steps = 0',
    'size = rows',
    'while size > 1:',
    '    size = size // 2',
    '    index_steps = index_steps + 1',
    'print(scan_steps, index_steps)'
  ].join('\n'),
  metrics: [
    { key: 'scan', label: { ar: 'بدون فهرس', en: 'no index' } },
    { key: 'idx', label: { ar: 'مع فهرس', en: 'indexed' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var scan = g.scan_steps || 0;
    var idx = g.index_steps || 0;
    LAB.viz.title(ctx, 12, 14, api.t('عدد المقارنات لنفس البحث', 'comparisons for the same lookup'), '#6f8199');
    // شريط المرور الكامل
    var barW = w - 60;
    LAB.viz.text(ctx, 20, 34, api.t('بدون فهرس: مرور على كل الصفوف', 'no index: full scan'), { size: 10, color: '#ff9aa4' });
    LAB.viz.box(ctx, 20, 44, barW, 26, { fill: 'rgba(239,100,114,.12)', stroke: 'rgba(239,100,114,.4)', r: 5 });
    LAB.viz.box(ctx, 20, 44, barW * Math.min(1, scan / Math.max(1, g.rows || 1)), 26, { fill: 'rgba(239,100,114,.45)', stroke: false, r: 5 });
    LAB.viz.text(ctx, barW + 24, 57, String(scan), { size: 11, color: '#ffb3bb', mono: true, align: 'right' });
    // شريط الفهرس
    LAB.viz.text(ctx, 20, 84, api.t('مع فهرس: قفزات في الشجرة', 'indexed: tree hops'), { size: 10, color: '#7fe0c8' });
    LAB.viz.box(ctx, 20, 94, barW, 26, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.4)', r: 5 });
    LAB.viz.box(ctx, 20, 94, Math.max(3, barW * Math.min(1, idx / Math.max(1, g.rows || 1))), 26, { fill: 'rgba(74,210,192,.55)', stroke: false, r: 5 });
    LAB.viz.text(ctx, barW + 24, 107, String(idx), { size: 11, color: '#bff3ea', mono: true, align: 'right' });
    // شرح الشجرة
    var levels = idx;
    LAB.viz.text(ctx, 20, 144, api.t('الشجرة بتنصّف النطاق كل خطوة: 10000 → 5000 → … → 1', 'the tree halves the range each step: 10000 → 5000 → … → 1'), { size: 10, color: '#6f8199' });
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('الفرق: ', 'difference: ') + (scan - idx) + api.t(' مقارنة أقل', ' fewer comparisons'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.scan) m.scan.set(scan);
    if (m.idx) m.idx.set(idx);
  }
});
