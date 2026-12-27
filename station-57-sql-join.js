// المحطة 57 · الربط (JOIN): صفوف بتلتقي بمفتاح
// الفكرة: جدولان، والربط بيدوّر على المفتاح المشترك ويعمل صف مركّب.
// الرسم: جدولان بأسهم على المفتاح المشترك، والنتيجة في النص.
LAB.def({
  num: 57, id: 'sql-join', category: 'db',
  title: { ar: 'الربط: صفوف بتلتقي بمفتاح', en: 'A join: rows meeting on a key' },
  subtitle: { ar: 'المفتاح المشترك', en: 'the shared key' },
  card: { ar: 'JOIN معناه: لكل صف في الأول، دوّر على الصف اللي مفتاحه مطابق في التاني.', en: 'A join means: for each row in the first table, find the row with the matching key in the second.' },
  fact: {
    ar: 'الربط بيعتمد على عمود مشترك: رقم العميل في جدول الطلبات ورقم العميل في جدول العملاء. الطريقة البسيطة: لكل صف في الأول، لفّ على التاني وقارن، وده O(n×m). قواعد البيانات الحقيقية بتستخدم فهرس أو جدول تجزئة للربط، فبتنزل لتكلفة قريبة من O(n+m). الكود هنا بيعمل الربط البسيط فعلًا.',
    en: 'A join relies on a shared column: a customer id in the orders table and the same id in the customers table. The simple method walks the second table for each row of the first, O(n×m). Real databases use an index or a hash table for the join, bringing it near O(n+m). The code here performs the simple join for real.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الطلب بتاع العميل 3 اللي مالوش عميل، مابيظهرش في النتيجة (inner join).',
    en: '<b>Try this:</b> order for customer 3 has no matching customer, it is missing from the result (inner join).'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> نوع الربط بيحدد الصفوف اللي تختفي. inner بيخفي غير المتطابق، left بيحتفظ بصفوف الجدول الأول.',
    en: '<b>Takeaway:</b> the join type decides which rows vanish. Inner drops unmatched rows; left keeps the first table\'s rows.'
  },
  source: { label: 'PostgreSQL docs, joins and join strategies', url: 'https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN' },
  ratio: 0.6,
  code: [
    'customers = [{"id": 1, "name": "Sara"}, {"id": 2, "name": "Omar"}]',
    'orders = [{"cid": 1, "item": "pen"}, {"cid": 1, "item": "book"}, {"cid": 2, "item": "bag"}, {"cid": 3, "item": "cup"}]',
    'joined = []',
    'for o in orders:',
    '    for c in customers:',
    '        if o["cid"] == c["id"]:',
    '            joined.append(c["name"] + ":" + o["item"])',
    'print(joined)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'صفوف النتيجة', en: 'result rows' } },
    { key: 'lost', label: { ar: 'صفوف ضاعت', en: 'dropped' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var customers = snap.globals.customers || [];
    var orders = snap.globals.orders || [];
    var joined = snap.globals.joined || [];
    LAB.viz.title(ctx, 12, 14, api.t('جدولان ومفتاح مشترك', 'two tables, one shared key'), '#6f8199');
    function table(x, title, rows, keyName, valName, color) {
      LAB.viz.text(ctx, x, 32, title, { size: 10, color: color, bold: true, mono: true });
      rows.forEach(function (r, i) {
        var y = 44 + i * 28;
        var k = r instanceof Map ? r.get(keyName) : '';
        var v = r instanceof Map ? r.get(valName) : '';
        LAB.viz.box(ctx, x, y, w * 0.19, 24, { fill: 'rgba(16,28,42,.92)', stroke: color + '66', r: 4, label: String(k), size: 10, color: '#dbe8fb', mono: true });
        LAB.viz.box(ctx, x + w * 0.2, y, w * 0.19, 24, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.8)', r: 4, label: String(v), size: 10, color: '#a9bad2', mono: true });
      });
    }
    table(16, 'customers', customers, 'id', 'name', '#4ad2c0');
    table(w * 0.56, 'orders', orders, 'cid', 'item', '#7c8cf8');
    LAB.viz.text(ctx, w / 2, h * 0.42, '⨝', { size: 22, color: '#f7b23f', align: 'center', bold: true });
    // النتيجة
    LAB.viz.box(ctx, 20, h - 76, w - 40, 58, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(74,210,192,.4)', r: 7 });
    LAB.viz.text(ctx, 32, h - 62, api.t('النتيجة', 'result'), { size: 9, color: '#40566f' });
    joined.slice(0, 3).forEach(function (j, i) {
      LAB.viz.text(ctx, 32, h - 44 + i * 14, '• ' + j, { size: 10, color: '#bfe6dd', mono: true });
    });
    if (m.n) m.n.set(joined.length);
    if (m.lost) m.lost.set(Math.max(0, orders.length - joined.length));
  }
});
