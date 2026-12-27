// المحطة 9 · الحلقات المتداخلة
// الفكرة: حلقة جوه حلقة = عدد الدورات حاصل ضرب، والوقت بيكبر بسرعة.
// الرسم: جدول بيتعبّى خانة خانة؛ الخانة المضيئة هي اللي بتتحسب دلوقتي.
LAB.def({
  num: 9, id: 'nested-loops', category: 'loops',
  title: { ar: 'حلقة جوه حلقة: الشغل بيتضاعف', en: 'A loop inside a loop: the work multiplies' },
  subtitle: { ar: 'جداول الضرب', en: 'multiplication tables' },
  card: { ar: '3 × 4 = 12 دورة. كبر الأبعاد شوية، والعدد بيقفز بسرعة.', en: '3 × 4 = 12 passes. Grow the dimensions a little and the count jumps fast.' },
  fact: {
    ar: 'الحلقة الخارجية بتلف n مرة، والداخلية m مرة في كل لفة، فالمجموع n × m. المشكلة إن ده بيكبر بسرعة: 10 × 10 = 100، لكن 1000 × 1000 = مليون. الحلقات المتداخلة هي أول مكان بيظهر فيه فرق الأداء الحقيقي، وده اللي بنسميه O(n²).',
    en: 'The outer loop runs n times and the inner loop m times per outer pass, so the total is n × m. That grows quickly: 10 × 10 = 100, but 1000 × 1000 = a million. Nested loops are the first place real performance differences appear, and that is what we call O(n²).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عدّل الحدّين في الكود لـ 6 و 6، وأعد التشغيل، عدد الخانات بيكبر 3 أضعاف.',
    en: '<b>Try this:</b> change the two bounds to 6 and 6 and reset, the number of cells triples.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> قبل ما تكتب حلقتين متداخلتين، اسأل: فيه طريقة توصل لنفس النتيجة بحلقة واحدة أو بمعادلة؟',
    en: '<b>Takeaway:</b> before nesting two loops, ask whether one loop or a formula reaches the same answer.'
  },
  source: { label: 'Python tutorial, nested loops; complexity of nested iteration', url: 'https://docs.python.org/3/tutorial/controlflow.html#for-statements' },
  ratio: 0.62,
  code: [
    'table = []',
    'for i in range(1, 4):',
    '    row = []',
    '    for j in range(1, 5):',
    '        row.append(i * j)',
    '    table.append(row)',
    'print(table)'
  ].join('\n'),
  metrics: [
    { key: 'i', label: { ar: 'الصف', en: 'row i' } },
    { key: 'j', label: { ar: 'العمود', en: 'column j' } },
    { key: 'cells', label: { ar: 'خانات محسوبة', en: 'cells done' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var table = snap.globals.table;
    table = Array.isArray(table) ? table : [];
    var i = snap.globals.i, j = snap.globals.j;
    LAB.viz.title(ctx, 12, 14, api.t('جدول بيتعبّى صف صف، خانة خانة', 'the table fills row by row, cell by cell'), '#6f8199');
    var cols = 4, rows = 3;
    var cw = Math.min(66, (w - 60) / cols), ch = Math.min(38, (h - 70) / rows);
    var x0 = (w - cw * cols) / 2, y0 = 34;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = x0 + c * cw, y = y0 + r * ch;
        var row = table[r];
        var filled = Array.isArray(row) && row.length > c;
        var active = !snap.done && (typeof i === 'number' && typeof j === 'number' && (r + 1) === i && (c + 1) === j);
        LAB.viz.box(ctx, x + 2, y + 2, cw - 4, ch - 4, {
          fill: active ? 'rgba(124,140,248,.28)' : (filled ? 'rgba(74,210,192,.12)' : 'rgba(16,28,42,.9)'),
          stroke: active ? 'rgba(124,140,248,.9)' : (filled ? 'rgba(74,210,192,.4)' : 'rgba(40,62,86,.8)'), r: 5
        });
        LAB.viz.text(ctx, x + cw / 2, y + ch / 2, filled ? String(row[c]) : (r + 1) + '×' + (c + 1), { size: filled ? 13 : 9.5, color: filled ? '#bff3ea' : '#40566f', align: 'center', mono: true, bold: filled });
      }
    }
    var cells = 0;
    table.forEach(function (row) { if (Array.isArray(row)) cells += row.length; });
    LAB.viz.text(ctx, 20, h - 18, api.t('الخارجية: ' + rows + ' صفوف · الداخلية: ' + cols + ' أعمدة · المجموع ' + (rows * cols) + ' دورة', 'outer: ' + rows + ' rows · inner: ' + cols + ' columns · ' + (rows * cols) + ' passes in total'), { size: 10.5, color: '#6f8199' });
    if (m.i) m.i.set(typeof i === 'number' ? i : '·');
    if (m.j) m.j.set(typeof j === 'number' ? j : '·');
    if (m.cells) m.cells.set(cells);
  }
});
