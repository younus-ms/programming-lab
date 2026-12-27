// المحطة 56 · استعلام: فلترة صفوف بشرط
// الفكرة: SELECT ... WHERE معناه: امشي على الصفوف واختار اللي يحقق الشرط.
// الرسم: جدول صفوف، والصفوف المختارة بتتظلل.
LAB.def({
  num: 56, id: 'sql-select', category: 'db',
  title: { ar: 'استعلام: اختيار صفوف بشرط', en: 'A query: choosing rows by a condition' },
  subtitle: { ar: 'SELECT و WHERE', en: 'SELECT and WHERE' },
  card: { ar: 'الفلترة مش سحر: قاعدة البيانات بتمشي على الصفوف وتختار اللي يحقق الشرط.', en: 'Filtering is not magic: the database walks the rows and keeps the ones meeting the condition.' },
  fact: {
    ar: 'الاستعلام SELECT * FROM t WHERE price > 100 بيتنفّذ كمرور على الصفوف (أو على فهرس). الكود هنا بيعمل نفس الشغل بحلقة على قائمة صفوف، والنتيجة الحقيقية هي اللي بتظهر. الفرق بينه وبين قاعدة بيانات حقيقية: قاعدة البيانات بتختار خطة (فهرس ولا مرور كامل) وبتحسّن الترتيب.',
    en: 'SELECT * FROM t WHERE price > 100 runs as a pass over rows (or over an index). The code here does the same work with a loop over a list of rows, and the result shown is real. What a real database adds is a plan choice (index or full scan) and optimised ordering.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الشرط لـ > 50 وشوف عدد الصفوف المختارة بيزيد.',
    en: '<b>Try this:</b> change the condition to > 50 and watch more rows survive.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> كل شرط بتكتبه هو حلقة على السيرفر. كل ما الشرط أضيق، الصفوف اللي بتتقرأ أقل.',
    en: '<b>Takeaway:</b> every condition you write is a loop on the server. Narrower conditions read fewer rows.'
  },
  source: { label: 'PostgreSQL docs, query processing and WHERE', url: 'https://www.postgresql.org/docs/current/sql-select.html' },
  ratio: 0.6,
  code: [
    'rows = [{"name": "pen", "price": 5}, {"name": "book", "price": 120}, {"name": "bag", "price": 80}]',
    'picked = []',
    'for r in rows:',
    '    if r["price"] > 50:',
    '        picked.append(r["name"])',
    'total = 0',
    'for r in rows:',
    '    if r["price"] > 50:',
    '        total = total + r["price"]',
    'print(picked, total)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'صفوف مختارة', en: 'rows picked' } },
    { key: 'sum', label: { ar: 'المجموع', en: 'sum' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var rows = snap.globals.rows;
    rows = Array.isArray(rows) ? rows : [];
    var picked = Array.isArray(snap.globals.picked) ? snap.globals.picked : [];
    LAB.viz.title(ctx, 12, 14, api.t('الجدول: الصفوف المختارة مضيئة', 'the table: selected rows are lit'), '#6f8199');
    var rh = Math.min(34, (h - 80) / Math.max(1, rows.length));
    rows.forEach(function (r, i) {
      var y = 34 + i * rh;
      var ok = r && r.__inst ? false : false;
      var price = 0, name = '';
      if (r && r.__inst) { price = r.fields.price; name = r.fields.name; }
      else if (r instanceof Map) { price = r.get('price'); name = r.get('name'); }
      var chosen = picked.indexOf(name) >= 0;
      LAB.viz.box(ctx, 20, y, w * 0.4, rh - 6, { fill: chosen ? 'rgba(74,210,192,.16)' : 'rgba(16,28,42,.9)', stroke: chosen ? 'rgba(74,210,192,.55)' : 'rgba(45,70,98,.8)', r: 5, label: name, size: 10.5, color: chosen ? '#bff3ea' : '#6f8199', mono: true });
      LAB.viz.box(ctx, 30 + w * 0.4, y, w * 0.22, rh - 6, { fill: chosen ? 'rgba(74,210,192,.10)' : 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.8)', r: 5, label: String(price), size: 10.5, color: chosen ? '#bff3ea' : '#6f8199', mono: true });
      if (chosen) LAB.viz.text(ctx, 30 + w * 0.64, y + (rh - 6) / 2, api.t('مختار', 'picked'), { size: 9.5, color: '#7fe0c8' });
    });
    LAB.viz.box(ctx, 20, h - 38, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('WHERE price > 50 → ', 'WHERE price > 50 → ') + picked.length + api.t(' صفوف', ' rows'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.n) m.n.set(picked.length);
    if (m.sum) m.sum.set(window.ProgLab.repr(snap.globals.total));
  }
});
