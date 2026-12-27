// المحطة 42 · قراءة سطر سطر: المؤشر بيتحرك
// الفكرة: readlines بترجّع الأسطر كقائمة، والحلقة بتقرأ واحد ورا التاني.
// الرسم: قائمة أسطر ومؤشر قراءة بيتحرك لتحت.
LAB.def({
  num: 42, id: 'file-lines', category: 'files',
  title: { ar: 'قراءة سطر سطر: المؤشر بيتحرك', en: 'Reading line by line: the cursor moves' },
  subtitle: { ar: 'readlines والحلقة', en: 'readlines and a loop' },
  card: { ar: 'الملف بيتقرأ سطر ورا سطر، ومكان القراءة بيتقدّم، مش بيبدأ من الأول كل مرة.', en: 'A file is read line by line and the read position advances,  it does not restart each time.' },
  fact: {
    ar: 'لما بتفتح ملف، بيبقى فيه مؤشر قراءة في أوله. كل سطر بتقراه بيحرّك المؤشر للي بعده، فالحلقة بتاخد كل سطر مرة واحدة بالظبط. عشان كده لو قريت نص الملف وبعدين استدعيت read تاني، هتاخد الباقي بس، وده مفيد في الملفات الكبيرة اللي مش عايز تحمّلها كلها.',
    en: 'Opening a file puts a read cursor at its start. Each line you read moves the cursor past it, so a loop sees every line exactly once. Read half the file and call read again and you get only the rest, which is what you want for large files you would rather not load whole.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف المؤشر بينزل سطر مع كل دورة، وعدّاد الأسطر بيزيد.',
    en: '<b>Try this:</b> the cursor drops one line per pass and the line counter rises.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الملف تيار (stream) مش كتلة واحدة. اقرأه بالتدريج لو كبير.',
    en: '<b>Takeaway:</b> a file is a stream, not a block. Read it progressively when it is big.'
  },
  source: { label: 'Python tutorial, looping over file lines', url: 'https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects' },
  ratio: 0.6,
  code: [
    'f = open("log.txt", "w")',
    'f.write("boot")',
    'f.write("load config")',
    'f.write("start service")',
    'f.close()',
    '',
    'g = open("log.txt", "r")',
    'lines = g.readlines()',
    'count = 0',
    'for line in lines:',
    '    count = count + 1',
    '    print(count, line)',
    'g.close()'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'أسطر مقروءة', en: 'lines read' } },
    { key: 'total', label: { ar: 'الكل', en: 'total' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var lines = Array.isArray(g.lines) ? g.lines : ((snap.fs && snap.fs['log.txt']) || []);
    var read = g.count || 0;
    LAB.viz.title(ctx, 12, 14, api.t('مؤشر القراءة بينزل سطر ورا سطر', 'the read cursor moves down line by line'), '#6f8199');
    var rh = Math.min(38, (h - 70) / Math.max(1, lines.length));
    lines.forEach(function (ln, i) {
      var y = 32 + i * rh;
      var done = i < read;
      LAB.viz.box(ctx, 40, y, w - 60, rh - 6, { fill: done ? 'rgba(74,210,192,.14)' : 'rgba(16,28,42,.9)', stroke: done ? 'rgba(74,210,192,.5)' : 'rgba(45,70,98,.8)', r: 5 });
      LAB.viz.text(ctx, 52, y + (rh - 6) / 2, (i + 1) + '  ' + ln, { size: 10.5, color: done ? '#bff3ea' : '#6f8199', mono: true });
      if (i === read - 1) LAB.viz.text(ctx, 24, y + (rh - 6) / 2, '▶', { size: 11, color: '#f7b23f', align: 'center' });
    });
    LAB.viz.box(ctx, 40, h - 34, w - 60, 24, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('اتقرأ ', 'read ') + read + ' / ' + lines.length, size: 10.5, color: '#a9bad2', mono: true });
    if (m.n) m.n.set(read);
    if (m.total) m.total.set(lines.length);
  }
});
