// المحطة 60 · المفتاح الأساسي: منع التكرار
// الفكرة: المفتاح الأساسي لازم يكون فريد، فالإدخال المكرر بيترفض.
// الرسم: جدول إدخالات ومحاولة مكررة بترتد.
LAB.def({
  num: 60, id: 'primary-key', category: 'db',
  title: { ar: 'المفتاح الأساسي: منع التكرار', en: 'A primary key: duplicates rejected' },
  subtitle: { ar: 'القيود والتحقق', en: 'constraints and checks' },
  card: { ar: 'لو رقم الطلب مفتاح أساسي، إدخال نفس الرقم تاني بيترفض، مش بيعدّي بصمت.', en: 'If the order id is a primary key, inserting the same id again is refused,  not silently accepted.' },
  fact: {
    ar: 'القيد (constraint) قاعدة بيفرضها الجدول نفسه، مش الكود اللي بيستخدمه. المفتاح الأساسي بيمنع التكرار ويضمن وجود قيمة، والمفتاح الأجنبي بيمنع إشارة لصف مش موجود. الفايدة إن البيانات الغلط بتترفض عند الباب، مش بعد ما تنتشر في تقارير ولوحات.',
    en: 'A constraint is a rule the table enforces itself, not the code using it. A primary key forbids duplicates and requires a value; a foreign key forbids pointing at a row that does not exist. The win: bad data is refused at the door, not after it spreads into reports and dashboards.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف المحاولة التالتة اترفضت، الإدخال المكرر مش هيعدي.',
    en: '<b>Try this:</b> the third attempt is rejected, the duplicate does not get through.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> حط القيود في قاعدة البيانات، مش بس في الكود. الكود بيتغيّر، والقيد بيفضل.',
    en: '<b>Takeaway:</b> put constraints in the database, not only in code. Code changes; the constraint stays.'
  },
  source: { label: 'PostgreSQL docs, constraints (primary key, unique)', url: 'https://www.postgresql.org/docs/current/ddl-constraints.html' },
  ratio: 0.58,
  code: [
    'orders = []',
    'attempts = [[1, "pen"], [2, "book"], [1, "cup"]]',
    'rejected = 0',
    'for a in attempts:',
    '    oid = a[0]',
    '    dup = False',
    '    for o in orders:',
    '        if o[0] == oid:',
    '            dup = True',
    '    if dup:',
    '        rejected = rejected + 1',
    '    else:',
    '        orders.append(a)',
    'print(orders, rejected)'
  ].join('\n'),
  metrics: [
    { key: 'rows', label: { ar: 'صفوف مقبولة', en: 'accepted' } },
    { key: 'rej', label: { ar: 'مرفوضة', en: 'rejected' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var orders = snap.globals.orders || [];
    var rejected = snap.globals.rejected || 0;
    LAB.viz.title(ctx, 12, 14, api.t('جدول الطلبات: المفتاح id', 'the orders table: id is the key'), '#6f8199');
    LAB.viz.text(ctx, 20, 34, 'id', { size: 9.5, color: '#6f8199', mono: true });
    LAB.viz.text(ctx, 110, 34, api.t('العنصر', 'item'), { size: 9.5, color: '#6f8199' });
    orders.forEach(function (row, i) {
      var y = 46 + i * 32;
      var id = Array.isArray(row) ? row[0] : '';
      var item = Array.isArray(row) ? row[1] : '';
      LAB.viz.box(ctx, 20, y, 70, 26, { fill: 'rgba(74,210,192,.14)', stroke: 'rgba(74,210,192,.5)', r: 5, label: String(id), size: 11, color: '#bff3ea', mono: true });
      LAB.viz.box(ctx, 100, y, w - 140, 26, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.8)', r: 5, label: item, size: 10.5, color: '#dbe8fb' });
    });
    if (rejected > 0) {
      LAB.viz.box(ctx, 20, h - 70, w - 40, 30, { fill: 'rgba(60,20,24,.85)', stroke: 'rgba(239,100,114,.55)', r: 6, label: api.t('محاولة مكررة اترفضت: id موجود بالفعل', 'duplicate refused: id already exists'), size: 10.5, color: '#ffb3bb' });
    }
    LAB.viz.box(ctx, 20, h - 32, w - 40, 22, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('مقبول: ', 'accepted: ') + orders.length + api.t('   ·   مرفوض: ', '   ·   rejected: ') + rejected, size: 10, color: '#a9bad2', mono: true });
    if (m.rows) m.rows.set(orders.length);
    if (m.rej) m.rej.set(rejected);
  }
});
