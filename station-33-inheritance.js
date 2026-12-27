// المحطة 33 · الوراثة: الكلاس الابن بياخد من الأب
// الفكرة: الابن بيرث الحقول والدوال، ويقدر يعيد تعريف دالة بنفس الاسم.
// الرسم: شجرة كلاسات، والدالة المعاد تعريفها معلّمة.
LAB.def({
  num: 33, id: 'inheritance', category: 'objects',
  title: { ar: 'الوراثة: الابن بياخد من الأب', en: 'Inheritance: the child takes from the parent' },
  subtitle: { ar: 'إعادة التعريف', en: 'overriding' },
  card: { ar: 'الابن بيرث كل الدوال، ويقدر يغيّر واحدة بس.', en: 'The child inherits every method and can replace just one.' },
  fact: {
    ar: 'الوراثة بتخلّي الكلاس الابن يشيل دوال الأب من غير ما تكرّرها. لما الابن يعرّف دالة بنفس الاسم، دي بتحل محل الأب في الكائنات من نوع الابن بس، وده اللي اسمه overriding. الأب نفسه مابيتغيّرش، فكائنات الأب بتفضل بتتصرف زي الأول.',
    en: 'Inheritance lets the child class carry the parent\'s methods without repeating them. When the child defines a method with the same name, it replaces the parent for child objects only, that is overriding. The parent itself does not change, so parent objects keep behaving as before.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف Dog استخدمت speak بتاعتها، و Cat ورثت speak بتاعة Animal زي ما هي.',
    en: '<b>Try this:</b> Dog used its own speak, while Cat inherited Animal\'s unchanged.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> ورّث لما يكون فيه «هو نوع من» فعلاً، وخلّي إعادة التعريف للاختلاف الحقيقي بس.',
    en: '<b>Takeaway:</b> inherit only for a real "is a kind of", and override only the genuine difference.'
  },
  source: { label: 'Python tutorial, inheritance and method overriding', url: 'https://docs.python.org/3/tutorial/classes.html#inheritance' },
  ratio: 0.6,
  code: [
    'class Animal:',
    '    def __init__(self, name):',
    '        self.name = name',
    '    def speak(self):',
    '        return self.name + ": ..."',
    '',
    'class Dog(Animal):',
    '    def speak(self):',
    '        return self.name + ": woof"',
    '',
    'class Cat(Animal):',
    '    pass',
    '',
    'd = Dog("Rex")',
    'c = Cat("Mimi")',
    'print(d.speak())',
    'print(c.speak())'
  ].join('\n'),
  metrics: [
    { key: 'inherited', label: { ar: 'دوال موروثة', en: 'inherited' } },
    { key: 'over', label: { ar: 'معاد تعريفها', en: 'overridden' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('شجرة الكلاسات: الابن بيورث ويعدّل', 'class tree: the child inherits and replaces'), '#6f8199');
    var cx = w / 2;
    // الأب
    LAB.viz.box(ctx, cx - 90, 32, 180, 60, { fill: 'rgba(142,208,255,.10)', stroke: 'rgba(142,208,255,.5)', r: 8 });
    LAB.viz.text(ctx, cx, 48, 'Animal', { size: 12, color: '#8ed0ff', align: 'center', mono: true, bold: true });
    LAB.viz.text(ctx, cx, 68, '__init__ · speak', { size: 9.5, color: '#8fa7c2', align: 'center', mono: true });
    LAB.viz.text(ctx, cx, 82, api.t('(الأصل)', '(base)'), { size: 8.5, color: '#4c627d', align: 'center' });
    // الأبناء
    var kids = [{ n: 'Dog', over: true }, { n: 'Cat', over: false }];
    kids.forEach(function (k, i) {
      var x = cx + (i === 0 ? -1 : 1) * 120 - 80;
      LAB.viz.box(ctx, x, 150, 160, 62, { fill: k.over ? 'rgba(74,210,192,.12)' : 'rgba(16,28,42,.92)', stroke: k.over ? 'rgba(74,210,192,.55)' : 'rgba(45,70,98,.85)', r: 8 });
      LAB.viz.text(ctx, x + 80, 166, k.n + '(Animal)', { size: 11, color: k.over ? '#bff3ea' : '#dbe8fb', align: 'center', mono: true, bold: true });
      LAB.viz.text(ctx, x + 80, 186, k.over ? api.t('speak: معاد تعريفها', 'speak: overridden') : api.t('pass: يورث كل حاجة', 'pass: inherits all'), { size: 9.5, color: k.over ? '#f7b23f' : '#6f8199', align: 'center' });
      LAB.viz.arrow(ctx, cx, 94, x + 80, 148, { color: 'rgba(120,160,200,.6)' });
    });
    // النتائج الحقيقية
    var g = snap.globals;
    var lines = [];
    if (g.d && g.d.__inst) lines.push('d: ' + (g.d.__cls.name));
    if (g.c && g.c.__inst) lines.push('c: ' + (g.c.__cls.name));
    LAB.viz.box(ctx, 20, h - 40, w - 40, 28, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: lines.join('   ·   ') || api.t('لسه مفيش كائنات', 'no objects yet'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.inherited) m.inherited.set(2);
    if (m.over) m.over.set(1);
  }
});
