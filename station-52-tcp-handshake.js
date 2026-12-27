// المحطة 52 · مصافحة TCP: ثلاث خطوات قبل الكلام
// الفكرة: SYN ثم SYN-ACK ثم ACK، وبعدها البيانات. الحالة بتتغيّر مع كل خطوة.
// الرسم: عميل وسيرفر، وثلاث أسهم، وحالة كل طرف.
LAB.def({
  num: 52, id: 'tcp-handshake', category: 'network',
  title: { ar: 'مصافحة TCP: ثلاث خطوات قبل الكلام', en: 'The TCP handshake: three steps before talking' },
  subtitle: { ar: 'SYN · SYN-ACK · ACK', en: 'SYN · SYN-ACK · ACK' },
  card: { ar: 'قبل أي بيانات، الطرفان بيتفقوا على أرقام البداية: SYN، SYN-ACK، ACK.', en: 'Before any data, both sides agree on starting numbers: SYN, SYN-ACK, ACK.' },
  fact: {
    ar: 'TCP بيبدأ بمصافحة ثلاثية: العميل يبعت SYN برقم بداية، السيرفر يرد SYN-ACK برقمه وبتأكيد رقم العميل، والعميل يبعت ACK. بعد كده الاتصال «مفتوح» والبيانات بتمشي. الفايدة إن الطرفين متأكدين إن التاني شايفهم، وإن لكل واحد رقم بداية للترقيم والترتيب. التكلفة: رحلة كاملة (RTT) قبل أول بايت بيانات.',
    en: 'TCP starts with a three-way handshake: the client sends SYN with its starting number, the server replies SYN-ACK with its own and an acknowledgement of the client\'s, and the client sends ACK. Then the connection is open and data flows. The point: both sides know the other can hear them, and each has a starting number for ordering. The cost: a full round trip before the first data byte.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة وشوف حالة كل طرف بتتغيّر من CLOSED لـ ESTABLISHED.',
    en: '<b>Try this:</b> step through and watch each side move from CLOSED to ESTABLISHED.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> كل اتصال TCP بيدفع رحلة كاملة قبل ما ينقل بيانات، وده اللي بيفسّر بطء أول طلب.',
    en: '<b>Takeaway:</b> every TCP connection pays a round trip before carrying data, which explains a slow first request.'
  },
  source: { label: 'RFC 9293, TCP three-way handshake', url: 'https://www.rfc-editor.org/rfc/rfc9293.html' },
  ratio: 0.6,
  code: [
    'client = "CLOSED"',
    'server = "LISTEN"',
    'steps = ["SYN", "SYN-ACK", "ACK"]',
    'for s in steps:',
    '    if s == "SYN":',
    '        client = "SYN-SENT"',
    '    elif s == "SYN-ACK":',
    '        server = "SYN-RECEIVED"',
    '    else:',
    '        client = "ESTABLISHED"',
    '        server = "ESTABLISHED"',
    'print(client, server)'
  ].join('\n'),
  metrics: [
    { key: 'client', label: { ar: 'العميل', en: 'client' } },
    { key: 'server', label: { ar: 'السيرفر', en: 'server' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('المصافحة الثلاثية', 'the three-way handshake'), '#6f8199');
    LAB.viz.box(ctx, 16, 40, 90, 54, { fill: 'rgba(74,210,192,.12)', stroke: 'rgba(74,210,192,.5)', r: 7 });
    LAB.viz.text(ctx, 61, 56, api.t('عميل', 'client'), { size: 10, color: '#bff3ea', align: 'center' });
    LAB.viz.text(ctx, 61, 78, g.client || '·', { size: 8.5, color: '#7fe0c8', align: 'center', mono: true });
    LAB.viz.box(ctx, w - 106, 40, 90, 54, { fill: 'rgba(124,140,248,.12)', stroke: 'rgba(124,140,248,.5)', r: 7 });
    LAB.viz.text(ctx, w - 61, 56, api.t('سيرفر', 'server'), { size: 10, color: '#c9d0ff', align: 'center' });
    LAB.viz.text(ctx, w - 61, 78, g.server || '·', { size: 8.5, color: '#9aa7ff', align: 'center', mono: true });
    var arrows = [
      { t: 'SYN →', dir: 1, y: 130, c: 'rgba(74,210,192,.75)' },
      { t: '← SYN-ACK', dir: -1, y: 166, c: 'rgba(247,178,63,.75)' },
      { t: 'ACK →', dir: 1, y: 202, c: 'rgba(124,140,248,.75)' }
    ];
    var done = (g.client === 'ESTABLISHED');
    arrows.forEach(function (a) {
      var x1 = a.dir === 1 ? 108 : w - 108;
      var x2 = a.dir === 1 ? w - 108 : 108;
      LAB.viz.arrow(ctx, x1, a.y, x2, a.y, { color: done || a.y < 180 ? a.c : 'rgba(90,110,135,.4)' });
      LAB.viz.text(ctx, w / 2, a.y - 10, a.t, { size: 9.5, color: a.c, align: 'center', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 42, w - 40, 26, {
      fill: done ? 'rgba(91,217,122,.12)' : 'rgba(20,34,52,.9)',
      stroke: done ? 'rgba(91,217,122,.5)' : 'rgba(45,70,98,.9)', r: 6,
      label: done ? api.t('الاتصال مفتوح: البيانات تبدأ بعد كده', 'connection open: data starts now') : api.t('المصافحة شغّالة', 'handshake in progress'),
      size: 10.5, color: done ? '#b8f0c5' : '#a9bad2'
    });
    if (m.client) m.client.set(g.client || '·');
    if (m.server) m.server.set(g.server || '·');
  }
});
