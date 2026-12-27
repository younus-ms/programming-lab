// المحطة 34 · تعدد الأشكال: نفس النداء، سلوك مختلف
// الفكرة: الكود بينادي speak() على كائنات مختلفة، وكل كائن بينفّذ نسخته.
// الرسم: صف كائنات، وسهم من نفس النداء لكل واحد، مع نتيجة كل نداء.
LAB.def({
  num: 34, id: 'polymorphism', category: 'objects',
  title: { ar: 'تعدد الأشكال: نفس النداء، سلوك مختلف', en: 'Polymorphism: one call, different behaviour' },
  subtitle: { ar: 'النداء الموحّد', en: 'a single call site' },
  card: { ar: 'حلقة واحدة بتنادي speak() على كل الكائنات، وكل واحد بيرد بطريقته.', en: 'One loop calls speak() on every object, and each answers in its own way.' },
  fact: {
    ar: 'تعدد الأشكال معناه إن الكود اللي بيستخدم الكائنات مش محتاج يعرف نوعها بالظبط، بيعرف إنها بتفهم نفس النداء. الحلقة هنا واحدة، لكن كل كائن بينفّذ النسخة اللي في كلاسه. الميزة إنك تضيف نوع جديد من غير ما تلمس الحلقة، بشرط إنه يلتزم بنفس النداء.',
    en: 'Polymorphism means code that uses objects does not need their exact type, only that they understand the same call. The loop here is one, yet each object runs its own class\'s version. The win: add a new type without touching the loop, as long as it honours the same call.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> أضف كلاس تالت (زي Cow) بنداء speak، وشوف الحلقة نفسها بتشتغل من غير تعديل.',
    en: '<b>Try this:</b> add a third class (say Cow) with speak and watch the same loop work untouched.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> البرمجة بالكائنات مش عن الوراثة بس، عن إن الكود يتعامل مع «قدرة» مش «نوع».',
    en: '<b>Takeaway:</b> object-oriented code is not only about inheritance; it is about coding to a capability, not a type.'
  },
  source: { label: 'Python tutorial, inheritance and dynamic dispatch', url: 'https://docs.python.org/3/tutorial/classes.html#inheritance' },
  ratio: 0.58,
  code: [
    'class Animal:',
    '    def __init__(self, name):',
    '        self.name = name',
    '    def speak(self):',
    '        return "..."',
    '',
    'class Dog(Animal):',
    '    def speak(self):',
    '        return "woof"',
    '',
    'class Bird(Animal):',
    '    def speak(self):',
    '        return "tweet"',
    '',
    'zoo = [Dog("Rex"), Bird("Kiwi"), Animal("X")]',
    'for a in zoo:',
    '    print(a.name, a.speak())'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'كائنات', en: 'objects' } },
    { key: 'calls', label: { ar: 'نداءات speak', en: 'speak calls' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var zoo = snap.globals.zoo;
    zoo = Array.isArray(zoo) ? zoo : [];
    LAB.viz.title(ctx, 12, 14, api.t('نداء واحد، ردود مختلفة', 'one call site, different answers'), '#6f8199');
    var n = Math.max(1, zoo.length);
    var cw = (w - 40) / n;
    zoo.forEach(function (o, i) {
      var x = 20 + i * cw;
      var cls = o && o.__cls ? o.__cls.name : '?';
      var isCur = snap.globals.a === o;
      LAB.viz.box(ctx, x + 4, 34, cw - 10, 84, {
        fill: isCur ? 'rgba(142,208,255,.16)' : 'rgba(16,28,42,.92)',
        stroke: isCur ? 'rgba(142,208,255,.7)' : 'rgba(45,70,98,.85)', r: 8
      });
      LAB.viz.text(ctx, x + cw / 2, 50, cls, { size: 11, color: '#8ed0ff', align: 'center', mono: true, bold: true });
      LAB.viz.text(ctx, x + cw / 2, 70, o && o.__inst ? window.ProgLab.repr(o.fields.name) : '', { size: 10.5, color: '#dbe8fb', align: 'center', mono: true });
      LAB.viz.text(ctx, x + cw / 2, 98, 'speak()', { size: 9.5, color: '#6f8199', align: 'center', mono: true });
    });
    // سهم من نقطة واحدة (الحلقة) لكل كائن
    var y = 138;
    LAB.viz.box(ctx, 20, y, 96, 26, { fill: 'rgba(74,210,192,.12)', stroke: 'rgba(74,210,192,.5)', r: 6, label: 'for a in zoo', size: 9.5, color: '#bff3ea', mono: true });
    zoo.forEach(function (o, i) {
      var x = 20 + i * cw + cw / 2;
      LAB.viz.arrow(ctx, 118, y + 13, x, 120, { color: 'rgba(74,210,192,.55)', curve: true, cx: 20, cy: 10 });
    });
    // الردود من المخرجات
    var replies = snap.out.slice(0, 5);
    LAB.viz.box(ctx, 20, h - 66, w - 40, 52, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, h - 52, api.t('المخرجات الحقيقية', 'real output'), { size: 9, color: '#40566f' });
    replies.forEach(function (line, i) {
      LAB.viz.text(ctx, 30, h - 36 + i * 13, '› ' + line, { size: 10, color: '#bfe6dd', mono: true });
    });
    if (m.n) m.n.set(zoo.length);
    if (m.calls) m.calls.set(snap.calls.filter(function (c) { return c.type === 'call' && c.name === 'speak'; }).length);
  }
});
