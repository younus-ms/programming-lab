// المحطة 25 · قاموس ولا قائمة؟ عدّ المقارنات
// الفكرة: البحث في القائمة بيلف على العناصر، والقاموس بيروح للخانة على طول.
// الرسم: مقارنة عدد الخطوات لنفس البحث في البنيتين.
LAB.def({
  num: 25, id: 'lookup-cost', category: 'dicts',
  title: { ar: 'قاموس ولا قائمة؟ عدّ الخطوات', en: 'Dictionary or list? Count the steps' },
  subtitle: { ar: 'تكلفة البحث', en: 'lookup cost' },
  card: { ar: 'نفس البحث في قائمة 6 عناصر = 6 مقارنات في المتوسط، وفي القاموس = 1.', en: 'The same search costs six comparisons on average in a list of six, and one in a dictionary.' },
  fact: {
    ar: 'القائمة بتسأل «إنت الهدف؟» عن كل عنصر بالترتيب، فالأسوأ إن الهدف في الآخر أو مش موجود، n مقارنة. القاموس بيحسب الخانة من المفتاح ويروح لها مباشرة، فمقارنة أو اتنين. الكود هنا بيعدّ المقارنات فعليًا ويطبعها، مش بيدّعي رقم.',
    en: 'A list asks "are you the target?" of each item in turn, so the worst case (last item, or missing) is n comparisons. A dictionary computes the slot from the key and goes straight there: one or two comparisons. The code counts the comparisons for real and prints them.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الهدف لعنصر في آخر القائمة، وشوف عدّاد القائمة بيقفز.',
    en: '<b>Try this:</b> set the target to the last item and watch the list counter jump.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الفرق مش في السرعة بس، في الشكل: خطوات القائمة بتزيد مع الحجم، والقاموس ثابت تقريبًا.',
    en: '<b>Takeaway:</b> the difference is not just speed but shape: list steps grow with size, dictionary steps stay about flat.'
  },
  source: { label: 'Python wiki, time complexity of list vs dict lookup', url: 'https://wiki.python.org/moin/TimeComplexity' },
  ratio: 0.58,
  code: [
    'names = ["Sara", "Ali", "Mona", "Omar", "Hana", "Yara"]',
    'target = "Yara"',
    '',
    'list_steps = 0',
    'found_list = False',
    'for n in names:',
    '    list_steps = list_steps + 1',
    '    if n == target:',
    '        found_list = True',
    '',
    'index = {"Sara": 0, "Ali": 1, "Mona": 2, "Omar": 3, "Hana": 4, "Yara": 5}',
    'dict_steps = 1',
    'found_dict = target in index',
    'print(list_steps, dict_steps, found_list, found_dict)'
  ].join('\n'),
  metrics: [
    { key: 'l', label: { ar: 'خطوات القائمة', en: 'list steps' } },
    { key: 'd', label: { ar: 'خطوات القاموس', en: 'dict steps' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var names = snap.globals.names || [];
    var steps = snap.globals.list_steps || 0;
    LAB.viz.title(ctx, 12, 14, api.t('القائمة: كل عنصر مقارنة', 'the list: one comparison per item'), '#6f8199');
    var cw = Math.min(58, (w - 40) / Math.max(1, names.length));
    var x0 = (w - cw * names.length) / 2;
    names.forEach(function (nm, i) {
      var x = x0 + i * cw;
      var done = i < steps;
      LAB.viz.box(ctx, x + 2, 30, cw - 4, 34, {
        fill: done ? 'rgba(247,178,63,.20)' : 'rgba(16,28,42,.9)',
        stroke: done ? 'rgba(247,178,63,.7)' : 'rgba(45,70,98,.85)', r: 5, label: nm, size: 10, color: done ? '#ffd79a' : '#6f8199', mono: true
      });
      if (done) LAB.viz.text(ctx, x + cw / 2, 76, String(i + 1), { size: 9, color: '#f7b23f', align: 'center', mono: true });
    });
    // القاموس: خانة واحدة
    LAB.viz.box(ctx, 20, 100, w - 40, 44, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 7 });
    LAB.viz.text(ctx, 32, 114, api.t('القاموس: خانة واحدة محسوبة من المفتاح', 'the dictionary: one slot computed from the key'), { size: 10, color: '#8fa7c2' });
    LAB.viz.text(ctx, 32, 132, api.t('خطوة واحدة مهما كان الحجم', 'one step whatever the size'), { size: 11, color: '#bff3ea', bold: true });
    LAB.viz.box(ctx, 20, h - 42, (w - 50) / 2, 30, { fill: 'rgba(247,178,63,.10)', stroke: 'rgba(247,178,63,.45)', r: 6, label: api.t('القائمة: ', 'list: ') + steps, size: 11, color: '#ffd79a', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 42, (w - 50) / 2, 30, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 6, label: api.t('القاموس: ', 'dict: ') + (snap.globals.dict_steps || 1), size: 11, color: '#bff3ea', mono: true });
    if (m.l) m.l.set(steps);
    if (m.d) m.d.set(snap.globals.dict_steps || 1);
  }
});
