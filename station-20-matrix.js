// المحطة 20 · القوائم المتداخلة: صفوف في مصفوفة
// الفكرة: المصفوفة قائمة من صفوف، وكل صف كائن مستقل. الوصول لخانة بيتم بمرحلتين.
// الرسم: شبكة خانات، مع سهمين من grid[1] للصف، وخطوة قراءة الخانة.
LAB.def({
  num: 20, id: 'matrix', category: 'lists',
  title: { ar: 'المصفوفة: قائمة من صفوف', en: 'A matrix: a list of rows' },
  subtitle: { ar: 'قوائم متداخلة', en: 'nested lists' },
  card: { ar: 'grid[1][2] خطوتان: هات الصف 1، وبعدين الخانة 2 منه.', en: 'grid[1][2] is two steps: take row 1, then its cell 2.' },
  fact: {
    ar: 'المصفوفة في بايثون مش شبكة حقيقية، هي قائمة، كل عنصر فيها قائمة تانية (صف). عشان كده grid[1][2] بتقرأ مرتين: مرة تجيب الصف، ومرة تجيب الخانة. ولو عملت نسخة سطحية (copy) للمصفوفة، الصفوف نفسها بتفضل مشتركة، وده فخ شائع.',
    en: 'A matrix in Python is not a real grid, it is a list whose items are other lists (rows). So grid[1][2] reads twice: once for the row, once for the cell. And a shallow copy of the matrix still shares the rows, which is a common trap.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن grid[1][2] = 5 غيّر خانة واحدة بس، لأن الصفوف كائنات منفصلة.',
    en: '<b>Try this:</b> grid[1][2] = 5 changes exactly one cell, because the rows are separate objects.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المصفوفة = قائمة صفوف. أي نسخة سطحية بتشارك الصفوف، والنسخة العميقة هي اللي بتفصلهم.',
    en: '<b>Takeaway:</b> a matrix is a list of rows. A shallow copy shares the rows; only a deep copy separates them.'
  },
  source: { label: 'Python docs, nested lists and shallow vs deep copy', url: 'https://docs.python.org/3/library/copy.html#copy.deepcopy' },
  ratio: 0.58,
  code: [
    'grid = [[0, 0, 0], [0, 0, 0]]',
    'grid[1][2] = 5     # الصف 1، الخانة 2',
    'row = grid[0]      # الصف نفسه، مش نسخة',
    'row[0] = 7',
    'total = 0',
    'for r in grid:',
    '    for v in r:',
    '        total = total + v',
    'print(grid, total)'
  ].join('\n'),
  metrics: [
    { key: 'total', label: { ar: 'المجموع', en: 'sum' } },
    { key: 'rows', label: { ar: 'صفوف', en: 'rows' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var grid = snap.globals.grid;
    grid = Array.isArray(grid) ? grid : [];
    LAB.viz.title(ctx, 12, 14, api.t('شبكة: كل صف كائن مستقل', 'a grid: each row is its own object'), '#6f8199');
    var cw = Math.min(64, (w - 160) / 4), ch = Math.min(44, (h - 80) / Math.max(1, grid.length));
    var x0 = w * 0.3, y0 = 40;
    grid.forEach(function (row, r) {
      row = Array.isArray(row) ? row : [];
      // عنوان الصف على الشمال
      LAB.viz.text(ctx, x0 - 12, y0 + r * (ch + 10) + ch / 2, 'grid[' + r + ']', { size: 10, color: '#9aa7ff', mono: true, align: 'right' });
      row.forEach(function (v, c) {
        var x = x0 + c * cw, y = y0 + r * (ch + 10);
        var filled = v !== 0;
        LAB.viz.box(ctx, x + 2, y + 2, cw - 4, ch - 4, {
          fill: filled ? 'rgba(74,210,192,.20)' : 'rgba(16,28,42,.92)',
          stroke: filled ? 'rgba(74,210,192,.65)' : 'rgba(45,70,98,.85)', r: 6,
          label: String(v), size: 14, color: filled ? '#bff3ea' : '#4c627d', mono: true
        });
        LAB.viz.text(ctx, x + cw / 2, y - 6, String(c), { size: 8.5, color: '#33475e', align: 'center', mono: true });
      });
    });
    LAB.viz.text(ctx, x0, y0 + grid.length * (ch + 10) + 18, api.t('grid[صف][خانة]، خطوتان لكل قراءة', 'grid[row][column],  two steps per read'), { size: 10, color: '#6f8199' });
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.35)', r: 6, label: api.t('مجموع الخانات = ', 'sum of cells = ') + window.ProgLab.repr(snap.globals.total), size: 11.5, color: '#bff3ea', mono: true });
    if (m.total) m.total.set(window.ProgLab.repr(snap.globals.total));
    if (m.rows) m.rows.set(grid.length);
  }
});
