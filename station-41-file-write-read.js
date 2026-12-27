// المحطة 41 · كتابة ملف وقراءته
// الفكرة: الكتابة بتعمل الملف لو مش موجود، والقراءة بترجّع اللي اتكتب بالترتيب.
// الرسم: صفحة الملف والأسطر بتظهر سطر ورا سطر.
LAB.def({
  num: 41, id: 'file-write-read', category: 'files',
  title: { ar: 'ملف: نكتب، نقفل، نقرأ', en: 'A file: write, close, read' },
  subtitle: { ar: 'الكتابة والقراءة', en: 'writing and reading' },
  card: { ar: 'الملف بيتكتب سطر ورا سطر، والقراءة بترجّعهم بنفس الترتيب.', en: 'A file is written line by line, and reading returns them in the same order.' },
  fact: {
    ar: 'فتح ملف بوضع "w" بيعمل ملف جديد (أو بيفرّغ القديم)، وكل write بتضيف سطر. لازم تقفل الملف عشان اللي في الذاكرة ينزل للقرص فعلاً. القراءة بوضع "r" بترجّع المحتوى كله كنص واحد، و readlines بترجّعه قائمة أسطر. النظام هنا وهمي في الذاكرة، لكن الترتيب والسلوك نفس اللي بيحصل مع الملفات الحقيقية.',
    en: 'Opening with "w" creates a new file (or empties the old one), and each write adds a line. You must close it so what is buffered actually lands on disk. Reading with "r" returns the whole content as one string; readlines returns a list of lines. The filesystem here is in memory, but the order and behaviour match real files.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة وشوف الأسطر بتظهر في صفحة الملف قبل ما تتقرأ.',
    en: '<b>Try this:</b> step through and watch the lines appear on the page before they are read.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اكتب ← اقفل ← اقرأ. لو قرأت قبل الإغلاق، ممكن تلاقي الملف فاضي أو ناقص.',
    en: '<b>Takeaway:</b> write, close, then read. Read before closing and you may find it empty or short.'
  },
  source: { label: 'Python tutorial, reading and writing files', url: 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files' },
  ratio: 0.6,
  code: [
    'f = open("notes.txt", "w")',
    'f.write("first line")',
    'f.write("second line")',
    'f.write("third line")',
    'f.close()',
    '',
    'g = open("notes.txt", "r")',
    'content = g.read()',
    'g.close()',
    'print(content)',
    'print(len(content))'
  ].join('\n'),
  metrics: [
    { key: 'lines', label: { ar: 'أسطر', en: 'lines' } },
    { key: 'chars', label: { ar: 'حروف', en: 'characters' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var file = g.f || g.g;
    var lines = [];
    if (file && file.__file && Array.isArray(file.buf)) lines = file.buf;
    else if (snap.fs && snap.fs['notes.txt']) lines = snap.fs['notes.txt'];
    LAB.viz.title(ctx, 12, 14, api.t('صفحة الملف: notes.txt', 'the file page: notes.txt'), '#6f8199');
    LAB.viz.box(ctx, 20, 30, w - 40, h - 96, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 8 });
    if (!lines.length) {
      LAB.viz.text(ctx, w / 2, 90, api.t('الملف فاضي لسه', 'the file is empty so far'), { size: 11, color: '#40566f', align: 'center' });
    }
    lines.forEach(function (ln, i) {
      LAB.viz.text(ctx, 32, 50 + i * 22, (i + 1) + '  ' + ln, { size: 11, color: '#bfe6dd', mono: true });
    });
    var closed = file && file.__file && file.open === false;
    LAB.viz.box(ctx, 20, h - 54, (w - 50) / 2, 34, { fill: 'rgba(20,34,52,.92)', stroke: closed ? 'rgba(74,210,192,.5)' : 'rgba(247,178,63,.5)', r: 6, label: closed ? api.t('مقفول ✓', 'closed ✓') : api.t('مفتوح', 'open'), size: 10.5, color: closed ? '#bff3ea' : '#ffd79a' });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 54, (w - 50) / 2, 34, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('مقروء: ', 'read: ') + (typeof g.content === 'string' ? g.content.length + api.t(' حرف', ' chars') : '·'), size: 10.5, color: '#a9bad2' });
    if (m.lines) m.lines.set(lines.length);
    if (m.chars) m.chars.set(typeof g.content === 'string' ? g.content.length : 0);
  }
});
