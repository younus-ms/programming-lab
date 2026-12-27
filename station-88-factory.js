// المحطة 88 · المصنع: إنشاء الكائنات في مكان واحد
// الفكرة: بدل ما كل مكان يعرف الكلاسات، المصنع بياخد نوع ويرجّع الكائن.
// الرسم: نوع داخل، كائن خارج، وقائمة الأنواع المتاحة.
LAB.def({
  num: 88, id: 'factory', category: 'patterns',
  title: { ar: 'المصنع: الإنشاء في مكان واحد', en: 'Factory: creation in one place' },
  subtitle: { ar: 'النوع والكائن', en: 'type and object' },
  card: { ar: 'اطلب «circle» وارجع كائن دائرة، الكود المستخدم مش محتاج يعرف الكلاس.', en: 'Ask for "circle" and get a circle,  the calling code need not know the class.' },
  fact: {
    ar: 'المصنع بيجمّع منطق الإنشاء: أي تغيير في الكلاسات أو شروطها بيحصل في مكان واحد. الفايدة إن الكود المستخدم بيتعامل مع «نوع» مش «كلاس»، وده بيسهّل إضافة أنواع جديدة. الخطر إن المصنع بيكبر لحد ما يبقى هو نفسه if/elif ضخمة، ساعتها محتاج تسجيل أنواع بدل الشروط.',
    en: 'A factory gathers creation logic: any change to classes or their conditions happens in one place. The win: callers deal with a type name, not a class, so adding types is easy. The risk: the factory grows into one huge if/elif, at which point you register types instead of branching.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اطلب "square" وشوف المصنع بيرجّع كائن مختلف بنفس الواجهة.',
    en: '<b>Try this:</b> ask for "square" and the factory returns a different object with the same interface.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المصنع بيحمي الكود من تفاصيل الإنشاء، وبيخلي إضافة نوع جديد تعديل في مكان واحد.',
    en: '<b>Takeaway:</b> a factory shields code from creation details and makes a new type a one-place change.'
  },
  source: { label: 'Factory pattern, centralising object creation', url: 'https://refactoring.guru/design-patterns/factory-method' },
  ratio: 0.56,
  code: [
    'class Circle:',
    '    def __init__(self):',
    '        self.kind = "circle"',
    '    def area(self, size):',
    '        return 3 * size * size',
    '',
    'class Square:',
    '    def __init__(self):',
    '        self.kind = "square"',
    '    def area(self, size):',
    '        return size * size',
    '',
    'def make(kind):',
    '    if kind == "circle":',
    '        return Circle()',
    '    if kind == "square":',
    '        return Square()',
    '    return None',
    '',
    'shape = make("circle")',
    'print(shape.kind, shape.area(2))'
  ].join('\n'),
  metrics: [
    { key: 'kind', label: { ar: 'النوع', en: 'kind' } },
    { key: 'area', label: { ar: 'المساحة', en: 'area' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var shape = snap.globals.shape;
    LAB.viz.title(ctx, 12, 14, api.t('اطلب نوعًا، استلم كائنًا', 'ask for a type, receive an object'), '#6f8199');
    LAB.viz.box(ctx, 20, 44, w * 0.26, 44, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 6, label: 'make("circle")', size: 10, color: '#dbe8fb', mono: true });
    LAB.viz.arrow(ctx, 20 + w * 0.27, 66, w * 0.44, 66, { color: 'rgba(242,161,192,.7)' });
    LAB.viz.box(ctx, w * 0.45, 34, w * 0.2, 64, { fill: 'rgba(242,161,192,.12)', stroke: 'rgba(242,161,192,.5)', r: 8 });
    LAB.viz.text(ctx, w * 0.55, 54, api.t('المصنع', 'factory'), { size: 10.5, color: '#f2a1c0', align: 'center', bold: true });
    LAB.viz.text(ctx, w * 0.55, 76, api.t('يقرر الكلاس', 'picks the class'), { size: 9, color: '#8fa7c2', align: 'center' });
    LAB.viz.arrow(ctx, w * 0.66, 66, w * 0.78, 66, { color: 'rgba(74,210,192,.7)' });
    LAB.viz.box(ctx, w * 0.79, 44, w * 0.19, 44, {
      fill: shape && shape.__inst ? 'rgba(74,210,192,.14)' : 'rgba(16,28,42,.9)',
      stroke: 'rgba(74,210,192,.5)', r: 6,
      label: shape && shape.__inst ? shape.__cls.name + '()' : '·', size: 10.5, color: '#bff3ea', mono: true
    });
    // الأنواع المتاحة
    var kinds = ['circle', 'square'];
    kinds.forEach(function (k, i) {
      var y = 130 + i * 36;
      LAB.viz.box(ctx, 20, y, w * 0.3, 28, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.8)', r: 5, label: k, size: 10, color: '#8fa7c2', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 52, w - 40, 34, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: shape && shape.__inst ? api.t('الناتج: ', 'result: ') + shape.fields.kind + '  area = ' + window.ProgLab.repr(snap.out[0]) : api.t('لسه مفيش كائن', 'no object yet'), size: 10.5, color: '#bff3ea', mono: true });
    if (m.kind) m.kind.set(shape && shape.__inst ? shape.fields.kind : '·');
    if (m.area) m.area.set(snap.out.length ? String(snap.out[0]) : '·');
  }
});
