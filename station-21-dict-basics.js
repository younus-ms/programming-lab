// المحطة 21 · القاموس: مفتاح بيوصلك للقيمة
// الفكرة: القاموس بيخزّن أزواج (مفتاح، قيمة)، والبحث بيتم بالمفتاح مش بالمكان.
// الرسم: خانات (buckets) فيها المفاتيح والقيم، والخانة اللي بيقراها الكود مضيئة.
LAB.def({
  num: 21, id: 'dict-basics', category: 'dicts',
  title: { ar: 'القاموس: بتدوّر بالمفتاح مش بالمكان', en: 'A dictionary: you look up by key, not by index' },
  subtitle: { ar: 'المفاتيح والقيم', en: 'keys and values' },
  card: { ar: 'في القائمة بتقول «العنصر رقم 3»، وفي القاموس بتقول «اللي اسمه Ahmed».', en: 'In a list you say "item 3"; in a dictionary you say "the one called Ahmed".' },
  fact: {
    ar: 'القاموس بيخزّن أزواج مفتاح/قيمة، والمفتاح لازم يكون ثابت (نص أو رقم) عشان يقدر يتحوّل لرقم خانة. الميزة إن البحث مابيعتمدش على عدد العناصر: بتدوّر على المفتاح، مش بتلف على كل العناصر. العيب إن الترتيب مش مضمون كترتيب إدخال في كل اللغات، وبياخد ذاكرة أكتر من القائمة.',
    en: 'A dictionary stores key/value pairs, and a key must be immutable (text or a number) so it can become a slot number. The win is that lookup does not depend on how many items there are: you look up the key instead of walking every item. The cost is that order is not guaranteed the way a list has order, and it uses more memory than a list.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> دوّر على مفتاح مش موجود، هتشوف إن الكود بيستخدم get مع قيمة افتراضية بدل ما يقع.',
    en: '<b>Try this:</b> look up a missing key, the code uses get with a default instead of crashing.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو بتدوّر بالمعنى (اسم، كود، رقم موظف) استخدم قاموس. لو بتدوّر بالترتيب، استخدم قائمة.',
    en: '<b>Takeaway:</b> look up by meaning (a name, a code, an id) and use a dictionary; look up by position and use a list.'
  },
  source: { label: 'Python tutorial, dictionaries', url: 'https://docs.python.org/3/tutorial/datastructures.html#dictionaries' },
  ratio: 0.58,
  code: [
    'ages = {"Ali": 31, "Mona": 27}',
    'ages["Sara"] = 24',
    'ali = ages["Ali"]',
    'missing = ages.get("Omar", 0)',
    'total = 0',
    'for name in ages.keys():',
    '    total = total + ages[name]',
    'print(len(ages), ali, missing, total)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'عدد المفاتيح', en: 'keys' } },
    { key: 'total', label: { ar: 'مجموع القيم', en: 'sum' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var d = snap.globals.ages;
    var entries = [];
    if (d instanceof Map) d.forEach(function (v, k) { entries.push([k, v]); });
    LAB.viz.title(ctx, 12, 14, api.t('خانات القاموس: مفتاح ← قيمة', 'dictionary slots: key ← value'), '#6f8199');
    var rowH = Math.min(40, (h - 60) / Math.max(1, entries.length));
    entries.forEach(function (e, i) {
      var y = 32 + i * rowH;
      var cur = snap.globals.name === e[0];
      LAB.viz.box(ctx, 20, y, w * 0.34, rowH - 6, {
        fill: cur ? 'rgba(224,123,224,.20)' : 'rgba(16,28,42,.92)',
        stroke: cur ? 'rgba(224,123,224,.75)' : 'rgba(45,70,98,.9)', r: 6,
        label: String(e[0]), size: 11.5, color: '#f2d6f2', mono: true
      });
      LAB.viz.arrow(ctx, 20 + w * 0.35, y + (rowH - 6) / 2, 20 + w * 0.44, y + (rowH - 6) / 2, { color: 'rgba(224,123,224,.6)' });
      LAB.viz.box(ctx, 20 + w * 0.45, y, w * 0.22, rowH - 6, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: String(e[1]), size: 11.5, color: '#7fe0c8', mono: true });
    });
    LAB.viz.box(ctx, w * 0.72, 32, w * 0.25, 76, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.35)', r: 7 });
    LAB.viz.text(ctx, w * 0.72 + 10, 50, api.t('بحث بمفتاح', 'lookup by key'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, w * 0.72 + 10, 72, api.t('خطوة واحدة', 'one step'), { size: 11, color: '#bff3ea', bold: true });
    LAB.viz.text(ctx, w * 0.72 + 10, 94, api.t('مهما كبر القاموس', 'however big it gets'), { size: 9.5, color: '#6f8199' });
    if (m.n) m.n.set(entries.length);
    if (m.total) m.total.set(window.ProgLab.repr(snap.globals.total));
  }
});
