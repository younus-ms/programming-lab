// المحطة 43 · ملف CSV: من سطر لصف
// الفكرة: الملف النصي بيتحوّل لجدول بتقسيم كل سطر على الفاصلة.
// الرسم: أسطر خام فوق، وجدول صفوف وأعمدة تحت.
LAB.def({
  num: 43, id: 'csv-parse', category: 'files',
  title: { ar: 'CSV: من سطر نصي لصف في جدول', en: 'CSV: from a text line to a table row' },
  subtitle: { ar: 'التقسيم والتحويل', en: 'splitting and converting' },
  card: { ar: 'كل سطر = صف، وكل فاصلة = عمود. التحويل لرقم خطوة منفصلة.', en: 'One line is a row, one comma a column. Turning text into numbers is a separate step.' },
  fact: {
    ar: 'CSV مجرد نص: السطر الأول عناوين، وكل سطر بعده صف. التقسيم على الفاصلة بيعمل الأعمدة، لكن القيم بتفضل نصوص، عشان كده لازم تحوّل الأرقام بنفسك. ولو القيمة نفسها فيها فاصلة، محتاج قواعد اقتباس، وده اللي المكتبات الجاهزة بتعمله.',
    en: 'CSV is just text: a header line, then one line per row. Splitting on the comma gives the columns, but the values stay text, which is why you convert numbers yourself. If a value contains a comma you need quoting rules, and that is what ready-made libraries handle.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الصف الأخير: عدد بيتم تحويله، ومجموع الأعمدة بيتحسب من الأرقام.',
    en: '<b>Try this:</b> the last row converts the count to a number, and the total is computed from numbers.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> افصل المسؤوليات: اقرأ، قسّم، حوّل، احسب. خلطهم في سطر واحد بيصعّب تتبّع الأخطاء.',
    en: '<b>Takeaway:</b> separate the steps: read, split, convert, compute. Merging them into one line makes errors hard to trace.'
  },
  source: { label: 'Python csv module, parsing rules and quoting', url: 'https://docs.python.org/3/library/csv.html' },
  ratio: 0.6,
  code: [
    'f = open("sales.csv", "w")',
    'f.write("item,qty")',
    'f.write("pen,3")',
    'f.write("book,2")',
    'f.close()',
    '',
    'g = open("sales.csv", "r")',
    'rows = []',
    'total = 0',
    'for line in g.readlines():',
    '    parts = line.split(",")',
    '    rows.append(parts)',
    '    if parts[1] != "qty":',
    '        total = total + int(parts[1])',
    'g.close()',
    'print(rows, total)'
  ].join('\n'),
  metrics: [
    { key: 'rows', label: { ar: 'صفوف', en: 'rows' } },
    { key: 'total', label: { ar: 'إجمالي الكمية', en: 'total qty' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var rows = snap.globals.rows;
    rows = Array.isArray(rows) ? rows : [];
    LAB.viz.title(ctx, 12, 14, api.t('كل سطر اتقسّم لصف', 'each line became a row'), '#6f8199');
    var cols = 2;
    var cw = (w - 60) / cols;
    rows.forEach(function (r, i) {
      var y = 34 + i * 30;
      (r || []).forEach(function (cell, c) {
        var isHeader = i === 0;
        LAB.viz.box(ctx, 30 + c * cw, y, cw - 8, 24, {
          fill: isHeader ? 'rgba(124,140,248,.16)' : 'rgba(74,210,192,.10)',
          stroke: isHeader ? 'rgba(124,140,248,.5)' : 'rgba(74,210,192,.4)', r: 4,
          label: cell, size: 10, color: isHeader ? '#c9d0ff' : '#bff3ea', mono: true
        });
      });
    });
    if (!rows.length) LAB.viz.text(ctx, w / 2, 80, api.t('الملف لسه بيتكتب', 'the file is still being written'), { size: 10.5, color: '#40566f', align: 'center' });
    LAB.viz.box(ctx, 30, h - 44, w - 60, 28, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6,
      label: api.t('الإجمالي محسوب من الأرقام بعد التحويل: ', 'total computed from converted numbers: ') + window.ProgLab.repr(snap.globals.total),
      size: 10.5, color: '#a9bad2', mono: true
    });
    if (m.rows) m.rows.set(rows.length);
    if (m.total) m.total.set(window.ProgLab.repr(snap.globals.total));
  }
});
