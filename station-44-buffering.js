// المحطة 44 · المخزن المؤقت: ليه لازم تقفل الملف
// الفكرة: الكتابة بتتجمّع في مخزن مؤقت، والتفريغ بيحصل عند flush أو الإغلاق.
// الرسم: مخزن مؤقت فوق، وملف تحت، وأسطر بتنتقل عند التفريغ.
LAB.def({
  num: 44, id: 'buffering', category: 'files',
  title: { ar: 'المخزن المؤقت: ليه لازم تقفل الملف', en: 'Buffering: why you must close the file' },
  subtitle: { ar: 'flush والإغلاق', en: 'flush and close' },
  card: { ar: 'الكتابة بتقع في الذاكرة الأول. لو البرنامج وقف قبل الإغلاق، البيانات ممكن تضيع.', en: 'Writes land in memory first. If the program stops before closing, the data can be lost.' },
  fact: {
    ar: 'كل عملية كتابة على القرص بطيئة، فالنظام بيجمّعها في مخزن مؤقت (buffer) وينزّلها دفعة واحدة. flush بينزّل اللي في المخزن فورًا، والإغلاق بينزّل وبيفصل الملف. عشان كده الملف اللي مش مقفول ممكن يبان فاضي لبرنامج تاني، البيانات لسه في ذاكرة برنامجك.',
    en: 'Every write to disk is slow, so the system collects them in a buffer and writes them in one go. flush pushes the buffer out now; close pushes and releases the file. That is why an unclosed file can look empty to another program, the data is still in your program\'s memory.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الأسطر في المخزن قبل التفريغ، وبعدين في الملف بعد الإغلاق.',
    en: '<b>Try this:</b> watch the lines sit in the buffer, then appear in the file after the close.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> قفل الملف مش رفاهية: هو اللحظة اللي البيانات فيها بتتحفظ فعلاً.',
    en: '<b>Takeaway:</b> closing is not a formality: it is the moment the data is really saved.'
  },
  source: { label: 'Python docs, io buffering and flush()', url: 'https://docs.python.org/3/library/io.html#io.IOBase.flush' },
  ratio: 0.6,
  code: [
    'pending = []',
    'f = open("data.txt", "w")',
    'pending.append("row one")',
    'pending.append("row two")',
    'print("in buffer:", len(pending))',
    '',
    'for row in pending:',
    '    f.write(row)',
    'pending = []',
    'f.close()',
    'print("saved")'
  ].join('\n'),
  metrics: [
    { key: 'buf', label: { ar: 'في المخزن', en: 'in buffer' } },
    { key: 'saved', label: { ar: 'محفوظ', en: 'saved' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var pending = Array.isArray(g.pending) ? g.pending : [];
    var file = g.f;
    var saved = file && file.__file ? (file.buf || []) : [];
    LAB.viz.title(ctx, 12, 14, api.t('مخزن مؤقت (ذاكرة) ← ملف (قرص)', 'buffer (memory) → file (disk)'), '#6f8199');
    // المخزن
    LAB.viz.box(ctx, 20, 30, w - 40, 66, { fill: 'rgba(247,178,63,.08)', stroke: 'rgba(247,178,63,.45)', r: 8 });
    LAB.viz.text(ctx, 32, 46, api.t('المخزن المؤقت', 'the buffer'), { size: 9.5, color: '#ffd79a' });
    if (!pending.length) LAB.viz.text(ctx, 32, 70, api.t('فاضي', 'empty'), { size: 10, color: '#4c627d' });
    pending.forEach(function (row, i) {
      LAB.viz.text(ctx, 32 + i * 120, 70, '• ' + row, { size: 10, color: '#dbe8fb', mono: true });
    });
    LAB.viz.arrow(ctx, w / 2, 98, w / 2, 124, { color: 'rgba(120,160,200,.7)', label: api.t('flush / close', 'flush / close'), size: 9 });
    // الملف
    LAB.viz.box(ctx, 20, 128, w - 40, h - 190, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(74,210,192,.45)', r: 8 });
    LAB.viz.text(ctx, 32, 144, 'data.txt', { size: 9.5, color: '#40566f', mono: true });
    saved.forEach(function (row, i) {
      LAB.viz.text(ctx, 32, 166 + i * 20, (i + 1) + '  ' + row, { size: 10.5, color: '#bfe6dd', mono: true });
    });
    if (!saved.length) LAB.viz.text(ctx, 32, 166, api.t('لسه مفيش حاجة اتحفظت', 'nothing saved yet'), { size: 10, color: '#40566f' });
    LAB.viz.box(ctx, 20, h - 34, w - 40, 24, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: file && file.__file && file.open === false ? api.t('الملف اتقفل ✓، البيانات اتحفظت', 'file closed ✓,  data saved') : api.t('الملف مفتوح، البيانات لسه في الذاكرة', 'file open,  data still in memory'), size: 10, color: file && file.__file && file.open === false ? '#bff3ea' : '#ffd79a' });
    if (m.buf) m.buf.set(pending.length);
    if (m.saved) m.saved.set(saved.length);
  }
});
