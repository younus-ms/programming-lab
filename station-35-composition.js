// المحطة 35 · التركيب: كائن جوه كائن
// الفكرة: الكائن ممكن يشيل كائن تاني كحقل؛ ده التركيب، وهو أقوى من الوراثة في حالات كتير.
// الرسم: كائن السيارة، وسهم لحقل المحرّك، وكائن المحرّك بحقوله.
LAB.def({
  num: 35, id: 'composition', category: 'objects',
  title: { ar: 'التركيب: كائن جوه كائن', en: 'Composition: an object inside an object' },
  subtitle: { ar: 'has-a مش is-a', en: 'has-a, not is-a' },
  card: { ar: 'العربية عندها محرّك (has-a)، مش نوع من المحرّك (is-a).', en: 'A car has an engine, it is not a kind of engine.' },
  fact: {
    ar: 'الوراثة معناها «هو نوع من»، والتركيب معناه «عنده». العربية عندها محرّك، فالحقل engine بيشيل كائن من كلاس Engine. الميزة إنك تقدر تبدّل المحرّك من غير ما تلمس كلاس العربية، وده بيخلي التغيير أسهل من شجرة وراثة عميقة.',
    en: 'Inheritance means "is a kind of"; composition means "has a". A car has an engine, so the engine field holds an Engine object. The win: you can swap the engine without touching the Car class, which makes change easier than a deep inheritance tree.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن القوة الحصانية بتتقرأ من كائن المحرّك عبر كائن العربية.',
    en: '<b>Try this:</b> the horsepower is read from the engine object through the car object.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو العلاقة «عنده»، استخدم التركيب. الوراثة للعلاقة «هو نوع من» بس.',
    en: '<b>Takeaway:</b> if the relation is "has", use composition. Keep inheritance for "is a kind of".'
  },
  source: { label: 'Python tutorial, class composition and instance attributes', url: 'https://docs.python.org/3/tutorial/classes.html' },
  ratio: 0.56,
  code: [
    'class Engine:',
    '    def __init__(self, hp):',
    '        self.hp = hp',
    '    def describe(self):',
    '        return str(self.hp) + " hp"',
    '',
    'class Car:',
    '    def __init__(self, model, engine):',
    '        self.model = model',
    '        self.engine = engine',
    '    def spec(self):',
    '        return self.model + " / " + self.engine.describe()',
    '',
    'e = Engine(150)',
    'car = Car("Sedan", e)',
    'print(car.spec())'
  ].join('\n'),
  metrics: [
    { key: 'hp', label: { ar: 'قوة المحرّك', en: 'engine hp' } },
    { key: 'model', label: { ar: 'الموديل', en: 'model' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var car = snap.globals.car;
    var eng = snap.globals.e;
    LAB.viz.title(ctx, 12, 14, api.t('التركيب: كائن بيشيل كائن', 'composition: an object holding an object'), '#6f8199');
    // كائن العربية
    LAB.viz.box(ctx, 20, 34, w * 0.42, 90, { fill: 'rgba(142,208,255,.10)', stroke: 'rgba(142,208,255,.5)', r: 9 });
    LAB.viz.text(ctx, 32, 50, 'car: Car', { size: 11, color: '#8ed0ff', mono: true, bold: true });
    if (car && car.__inst) {
      LAB.viz.text(ctx, 32, 72, 'model = ' + window.ProgLab.repr(car.fields.model), { size: 10.5, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, 32, 92, 'engine = @' + (eng && eng.__inst ? 'Engine' : '·'), { size: 10.5, color: '#f7b23f', mono: true });
    }
    // كائن المحرّك
    LAB.viz.box(ctx, w * 0.55, 90, w * 0.4, 76, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.5)', r: 9 });
    LAB.viz.text(ctx, w * 0.55 + 12, 106, 'e: Engine', { size: 11, color: '#bff3ea', mono: true, bold: true });
    if (eng && eng.__inst) {
      LAB.viz.text(ctx, w * 0.55 + 12, 128, 'hp = ' + window.ProgLab.repr(eng.fields.hp), { size: 10.5, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, w * 0.55 + 12, 148, api.t('describe() → ', 'describe() → ') + eng.fields.hp + ' hp', { size: 9.5, color: '#6f8199', mono: true });
    }
    LAB.viz.arrow(ctx, 20 + w * 0.3, 124, w * 0.55 - 4, 120, { color: 'rgba(247,178,63,.75)', label: 'engine', size: 9 });
    // العلاقة
    LAB.viz.text(ctx, 20, h - 44, api.t('Car has-a Engine: لو غيّرت المحرّك، العربية نفسها ماتغيّرتش', 'Car has-a Engine: swap the engine and the Car class is untouched'), { size: 10.5, color: '#8fa7c2' });
    LAB.viz.box(ctx, 20, h - 32, w - 40, 22, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: car && car.__inst ? car.fields.model + ' / ' + (eng && eng.__inst ? eng.fields.hp + ' hp' : '') : '·', size: 11, color: '#bff3ea', mono: true });
    if (m.hp) m.hp.set(eng && eng.__inst ? window.ProgLab.repr(eng.fields.hp) : '·');
    if (m.model) m.model.set(car && car.__inst ? window.ProgLab.repr(car.fields.model) : '·');
  }
});
