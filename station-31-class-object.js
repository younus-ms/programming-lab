// المحطة 31 · الكلاس والكائن: المخطط والنسخة
// الفكرة: الكلاس مخطط، والكائن نسخة منه بحقولها وقيمها، والدوال بتشتغل على self.
// الرسم: المخطط على الشمال، والكائنات على اليمين بحقولها.
LAB.def({
  num: 31, id: 'class-object', category: 'objects',
  title: { ar: 'الكلاس مخطط، والكائن نسخة', en: 'A class is a blueprint; an object is a copy' },
  subtitle: { ar: 'الحقول والدوال', en: 'fields and methods' },
  card: { ar: 'الكلاس بيوصف الشكل، وكل كائن بيشيل قيمه هو، مش قيم مشتركة.', en: 'The class describes the shape; each object carries its own values,  not shared ones.' },
  fact: {
    ar: 'الكلاس تعريف: الحقول اللي كل كائن هيشيلها، والدوال اللي بيشتغل بيها. الكائن نسخة حقيقية في الذاكرة بحقوله وقيمه. عشان كده اتنين كائنات من نفس الكلاس مالهمش نفس القيم، وأي تغيير في واحد مابيأثرش على التاني، إلا لو الحقل نفسه كائن مشترك.',
    en: 'A class is a definition: which fields every object carries and which methods work on them. An object is a real copy in memory with its own fields and values. Two objects of the same class do not share values, and changing one does not touch the other, unless the field itself is a shared object.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف كل كائن بيحمل اسمه وسنه لوحده، رغم إن الكلاس واحد.',
    en: '<b>Try this:</b> each object carries its own name and age even though there is one class.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الكلاس كود مش بيانات. البيانات بتتولد مع كل كائن جديد.',
    en: '<b>Takeaway:</b> the class is code, not data. Data is created with each new object.'
  },
  source: { label: 'Python tutorial, classes and instances', url: 'https://docs.python.org/3/tutorial/classes.html' },
  ratio: 0.6,
  code: [
    'class Student:',
    '    def __init__(self, name, age):',
    '        self.name = name',
    '        self.age = age',
    '    def label(self):',
    '        return self.name + " (" + str(self.age) + ")"',
    '',
    'a = Student("Sara", 20)',
    'b = Student("Omar", 22)',
    'print(a.label())',
    'print(b.label())'
  ].join('\n'),
  metrics: [
    { key: 'objs', label: { ar: 'كائنات', en: 'objects' } },
    { key: 'fields', label: { ar: 'حقول', en: 'fields' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var objs = [['a', g.a], ['b', g.b]].filter(function (o) { return o[1] && o[1].__inst; });
    LAB.viz.title(ctx, 12, 14, api.t('المخطط (كلاس) مقابل النسخ (كائنات)', 'the blueprint (class) versus the copies (objects)'), '#6f8199');
    // الكلاس
    LAB.viz.box(ctx, 16, 32, w * 0.3, 110, { fill: 'rgba(142,208,255,.08)', stroke: 'rgba(142,208,255,.45)', r: 8 });
    LAB.viz.text(ctx, 26, 48, 'class Student', { size: 11, color: '#8ed0ff', mono: true, bold: true });
    LAB.viz.text(ctx, 26, 70, api.t('الحقول:', 'fields:'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, 26, 86, 'name, age', { size: 10, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, 26, 108, api.t('الدوال:', 'methods:'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, 26, 124, '__init__, label', { size: 10, color: '#dbe8fb', mono: true });
    // الكائنات
    objs.forEach(function (o, i) {
      var x = w * 0.38 + i * (w * 0.3);
      var inst = o[1];
      LAB.viz.arrow(ctx, w * 0.32, 70 + i * 40, x - 6, 60 + i * 20, { color: 'rgba(142,208,255,.5)' });
      LAB.viz.box(ctx, x, 32, w * 0.28, 104, { fill: 'rgba(16,28,42,.94)', stroke: 'rgba(74,210,192,.5)', r: 8 });
      LAB.viz.text(ctx, x + 10, 48, o[0] + ': Student', { size: 10.5, color: '#bff3ea', mono: true, bold: true });
      var keys = Object.keys(inst.fields);
      keys.forEach(function (k, j) {
        LAB.viz.text(ctx, x + 10, 72 + j * 20, k + ' = ' + window.ProgLab.repr(inst.fields[k]), { size: 10.5, color: '#dbe8fb', mono: true });
      });
    });
    if (!objs.length) LAB.viz.text(ctx, w * 0.55, 80, api.t('لسه مفيش كائنات', 'no objects yet'), { size: 10, color: '#4c627d' });
    LAB.viz.text(ctx, 16, h - 24, api.t('كل كائن عنده حقوله الخاصة، الكلاس مجرد وصف', 'each object owns its fields,  the class is only a description'), { size: 10, color: '#8fa7c2' });
    if (m.objs) m.objs.set(objs.length);
    if (m.fields) m.fields.set(objs.length ? Object.keys(objs[0][1].fields).length : 0);
  }
});
