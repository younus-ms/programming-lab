// المحطة 32 · الباني: الكائن بيتولد بحقوله
// الفكرة: __init__ بتشتغل مرة واحدة وقت الإنشاء، وبتملأ الحقول. من غيرها الحقول فاضية.
// الرسم: خط زمني · نداء الباني، وكل حقل وهو بيتملي.
LAB.def({
  num: 32, id: 'constructor', category: 'objects',
  title: { ar: 'الباني: الكائن بيتولد بحقوله', en: 'The constructor: an object is born with its fields' },
  subtitle: { ar: '__init__ والوسائط', en: '__init__ and arguments' },
  card: { ar: 'الباني بيشتغل مرة واحدة عند الإنشاء، وكل حقل بيتملي بالترتيب.', en: 'The constructor runs once at creation, and each field is filled in order.' },
  fact: {
    ar: 'الباني (__init__) مش دالة عادية: بيتنادى تلقائيًا لما تكتب ClassName(...)، وبياخد self أول وسيط. اللي بيعمله إنه بيربط الحقول بالقيم اللي اتبعتت. لو نسيته، الكائن بيتولد من غير حقول، وأول قراءة لحقل هترمي AttributeError، وده محطة الأخطاء بعد شوية.',
    en: 'The constructor (__init__) is not an ordinary method: it is called automatically when you write ClassName(...), and it takes self first. What it does is bind the fields to the values you passed. Skip it and the object is born without fields, so the first read of one raises AttributeError, which is the errors section later.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة في النداء الأول وشوف self.name بيتملي قبل self.age.',
    en: '<b>Try this:</b> step through the first call and watch self.name fill before self.age.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الباني عقد: لو الكائن محتاج حقل، الباني لازم يضمن إنه موجود.',
    en: '<b>Takeaway:</b> the constructor is a contract: if an object needs a field, the constructor must guarantee it exists.'
  },
  source: { label: 'Python tutorial, the __init__ method and instance attributes', url: 'https://docs.python.org/3/tutorial/classes.html#class-objects' },
  ratio: 0.56,
  code: [
    'class Account:',
    '    def __init__(self, owner, balance):',
    '        self.owner = owner',
    '        self.balance = balance',
    '    def deposit(self, amount):',
    '        self.balance = self.balance + amount',
    '        return self.balance',
    '',
    'acc = Account("Sara", 100)',
    'after = acc.deposit(50)',
    'print(acc.owner, acc.balance, after)'
  ].join('\n'),
  metrics: [
    { key: 'bal', label: { ar: 'الرصيد', en: 'balance' } },
    { key: 'owner', label: { ar: 'صاحب الحساب', en: 'owner' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var acc = snap.globals.acc;
    LAB.viz.title(ctx, 12, 14, api.t('خط حياة الكائن: إنشاء ← إيداع', 'object lifetime: created → deposit'), '#6f8199');
    var steps = [
      { t: api.t('نداء الباني', 'constructor call'), d: 'Account("Sara", 100)' },
      { t: 'self.owner', d: '"Sara"' },
      { t: 'self.balance', d: '100' },
      { t: 'deposit(50)', d: api.t('الرصيد بيزيد', 'balance grows') }
    ];
    var y0 = 34, rh = Math.min(46, (h - 70) / steps.length);
    steps.forEach(function (s, i) {
      var y = y0 + i * rh;
      var done = i === 0 ? !!acc : (acc && acc.__inst);
      LAB.viz.box(ctx, 20, y, w * 0.4, rh - 8, { fill: done ? 'rgba(142,208,255,.12)' : 'rgba(16,28,42,.9)', stroke: done ? 'rgba(142,208,255,.5)' : 'rgba(45,70,98,.8)', r: 6, label: s.t, size: 10.5, color: done ? '#cfe6ff' : '#6f8199' });
      LAB.viz.arrow(ctx, 20 + w * 0.41, y + (rh - 8) / 2, 20 + w * 0.47, y + (rh - 8) / 2, { color: 'rgba(120,160,200,.5)' });
      LAB.viz.text(ctx, 20 + w * 0.49, y + (rh - 8) / 2, s.d, { size: 10.5, color: '#7fe0c8', mono: true });
    });
    // الكائن النهائي
    if (acc && acc.__inst) {
      LAB.viz.box(ctx, 20, h - 56, w - 40, 44, { fill: 'rgba(16,28,42,.94)', stroke: 'rgba(74,210,192,.5)', r: 8 });
      LAB.viz.text(ctx, 32, h - 42, 'acc: Account', { size: 10.5, color: '#bff3ea', mono: true, bold: true });
      LAB.viz.text(ctx, 32, h - 24, 'owner=' + window.ProgLab.repr(acc.fields.owner) + '   balance=' + window.ProgLab.repr(acc.fields.balance), { size: 11, color: '#dbe8fb', mono: true });
    }
    if (m.bal) m.bal.set(acc && acc.__inst ? window.ProgLab.repr(acc.fields.balance) : '·');
    if (m.owner) m.owner.set(acc && acc.__inst ? window.ProgLab.repr(acc.fields.owner) : '·');
  }
});
