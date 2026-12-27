// المحطة 66 · ترتيب الإدراج: زي ترتيب الكوتشينة
// الفكرة: بتاخد عنصر وتدخّله في مكانه داخل الجزء المرتّب، فبتزحزح اللي أكبر منه.
// الرسم: جزء مرتّب، والعنصر الحالي بيتحرك لمكانه.
LAB.def({
  num: 66, id: 'insertion-sort', category: 'sorting',
  title: { ar: 'ترتيب الإدراج: زي ترتيب الكوتشينة', en: 'Insertion sort: like sorting a hand of cards' },
  subtitle: { ar: 'الإدراج والزحزحة', en: 'insert and shift' },
  card: { ar: 'بتشيل عنصر وتدخّله في مكانه في الجزء المرتّب، وده أسرع بكتير على بيانات شبه مرتبة.', en: 'Take an item and slot it into the sorted part,  much faster on nearly sorted data.' },
  fact: {
    ar: 'الإدراج بيبني الجزء المرتّب عنصر ورا عنصر. لو البيانات شبه مرتبة، كل عنصر بيتحرك خطوة أو خطوتين، فالتكلفة تقرب من n. ولو معكوسة تمامًا، تبقى n²/2. عشان كده الترتيب المكتبي بيستخدمه للقطع الصغيرة جوه الترتيبات الكبيرة.',
    en: 'Insertion builds the sorted part one item at a time. On nearly sorted data each item moves a step or two, so the cost approaches n. On reversed data it is n²/2. That is why library sorts use it for small runs inside larger sorts.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر البيانات لـ [1,2,3,4,5] وشوف عدد الحركات بينزل للصفر.',
    en: '<b>Try this:</b> change the data to [1,2,3,4,5] and watch the moves drop to zero.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> «الترتيب» مش دالة واحدة: البيانات شبه المرتبة بتغيّر أفضل خيار.',
    en: '<b>Takeaway:</b> sorting is not one function: nearly sorted data changes the best choice.'
  },
  source: { label: 'Insertion sort, best case linear, worst case quadratic', url: 'https://en.wikipedia.org/wiki/Insertion_sort' },
  ratio: 0.58,
  code: [
    'data = [6, 2, 9, 1, 4]',
    'moves = 0',
    'for i in range(1, len(data)):',
    '    key = data[i]',
    '    j = i - 1',
    '    while j >= 0 and data[j] > key:',
    '        data[j + 1] = data[j]',
    '        moves = moves + 1',
    '        j = j - 1',
    '    data[j + 1] = key',
    'print(data, moves)'
  ].join('\n'),
  metrics: [
    { key: 'm', label: { ar: 'حركات', en: 'moves' } },
    { key: 'i', label: { ar: 'العنصر الحالي', en: 'current i' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data || [];
    var i = snap.globals.i, j = snap.globals.j;
    var key = snap.globals.key;
    LAB.viz.title(ctx, 12, 14, api.t('الجزء المرتّب بيطول، والعنصر بيتحرك لمكانه', 'the sorted part grows as the item moves into place'), '#6f8199');
    var bw = Math.min(62, (w - 60) / Math.max(1, data.length));
    var x0 = (w - bw * data.length) / 2;
    data.forEach(function (v, k) {
      var x = x0 + k * bw;
      var sorted = (typeof i === 'number') && k <= i;
      var active = (k === j || k === j + 1);
      LAB.viz.box(ctx, x + 3, 40, bw - 6, 48, {
        fill: active ? 'rgba(247,178,63,.28)' : sorted ? 'rgba(91,217,122,.16)' : 'rgba(16,28,42,.92)',
        stroke: active ? 'rgba(247,178,63,.85)' : sorted ? 'rgba(91,217,122,.5)' : 'rgba(45,70,98,.85)', r: 6,
        label: String(v), size: 13, color: active ? '#ffd79a' : '#dbe8fb', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, 102, String(k), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    if (key != null) {
      LAB.viz.box(ctx, 20, 122, 150, 30, { fill: 'rgba(247,178,63,.12)', stroke: 'rgba(247,178,63,.5)', r: 6, label: api.t('العنصر الحالي: ', 'current key: ') + window.ProgLab.repr(key), size: 10.5, color: '#ffd79a', mono: true });
    }
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('حركات: ', 'moves: ') + (snap.globals.moves || 0) + api.t('  ·  على بيانات مرتبة = صفر', '  ·  zero on sorted data'), size: 10.5, color: '#a9bad2', mono: true });
    if (m.m) m.m.set(snap.globals.moves || 0);
    if (m.i) m.i.set(typeof i === 'number' ? i : 0);
  }
});
