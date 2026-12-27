// المحطة 18 · الإضافة والحذف: الزحزحة
// الفكرة: الإضافة في النص أو الحذف منه بتزحزح العناصر، والوصول بالمكان مابيحتاجش زحزحة.
// الرسم: صف خانات، مع أسهم بتوضّح مين اتحرك فين.
LAB.def({
  num: 18, id: 'insert-shift', category: 'lists',
  title: { ar: 'الإضافة في النص: مين اتحرك؟', en: 'Inserting in the middle: who moved?' },
  subtitle: { ar: 'الزحزحة والتكلفة', en: 'shifting and its cost' },
  card: { ar: 'إضافة عنصر في أول قائمة من 1000 عنصر بتزحزح 1000 عنصر. الإضافة في الآخر مجانية.', en: 'Inserting at the front of a 1000-item list shifts 1000 items. Appending at the end is free.' },
  fact: {
    ar: 'القائمة شريط متصل، فمفيش مكان فاضي في النص. عشان تضيف عنصر في المكان 1، لازم كل عنصر من 1 لآخر القائمة يتحرك خطوة لليمين. الحذف بالعكس: اللي بعده بيتحرك خطوة للشمال. عشان كده insert(0, x) مكلفة، وappend(x) رخيصة، وdeque بتُستخدم للطوابير.',
    en: 'A list is one contiguous strip, so there is no free space in the middle. To insert at index 1, every element from 1 to the end must move one step right. Deleting works the other way: the rest move left. That is why insert(0, x) is costly, append(x) is cheap, and a deque is used for queues.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف العنصر X وهو داخل في المكان 1، وكل اللي بعده بيتحرك خطوة.',
    en: '<b>Try this:</b> watch X land at index 1 while everything after it moves one step.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اختار المكان اللي تضيف فيه بعناية: الآخر رخيص، الأول مكلف. ولو محتاج الاتنين، استخدم بنية مصممة لكده.',
    en: '<b>Takeaway:</b> choose where you insert: the end is cheap, the front is not. If you need both ends, use a structure built for it.'
  },
  source: { label: 'Python docs, list.insert / list.pop shift elements; deque for ends', url: 'https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-queues' },
  ratio: 0.54,
  code: [
    'queue = ["A", "B", "C", "D"]',
    'queue.insert(1, "X")   # كل اللي بعد المكان 1 يتحرك',
    'print(queue)',
    'queue.remove("C")      # الحذف كمان بيزحزح',
    'print(queue)',
    'front = queue[0]       # الوصول بالمكان: مفيش زحزحة',
    'print(front)'
  ].join('\n'),
  metrics: [
    { key: 'len', label: { ar: 'الطول', en: 'length' } },
    { key: 'moves', label: { ar: 'عناصر اتحركت', en: 'items moved' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var arr = snap.globals.queue;
    arr = Array.isArray(arr) ? arr : [];
    LAB.viz.title(ctx, 12, 14, api.t('الصف بعد كل عملية، X دخل في المكان 1', 'the row after each operation,  X landed at index 1'), '#6f8199');
    var cw = Math.min(70, (w - 50) / Math.max(1, arr.length));
    var x0 = (w - cw * arr.length) / 2;
    arr.forEach(function (v, i) {
      var x = x0 + i * cw;
      var isX = v === 'X';
      LAB.viz.box(ctx, x + 3, 40, cw - 6, 52, {
        fill: isX ? 'rgba(247,178,63,.18)' : 'rgba(16,28,42,.92)',
        stroke: isX ? 'rgba(247,178,63,.75)' : 'rgba(45,70,98,.9)', r: 7
      });
      LAB.viz.text(ctx, x + cw / 2, 54, String(i), { size: 9, color: '#40566f', align: 'center', mono: true });
      LAB.viz.text(ctx, x + cw / 2, 76, v, { size: 16, color: isX ? '#ffd79a' : '#dbe8fb', align: 'center', mono: true, bold: true });
    });
    // أسهم الزحزحة: من المكان 1 لآخر الصف
    var moved = arr.length > 4 ? arr.length - 1 : 0;
    for (var i = 1; i < arr.length; i++) {
      var x = x0 + i * cw + cw / 2;
      LAB.viz.arrow(ctx, x, 106, x, 118, { color: 'rgba(239,100,114,.55)', head: 5 });
    }
    if (arr.length) LAB.viz.text(ctx, w / 2, 132, api.t('كل عنصر بعد المكان 1 اتحرك خطوة لليمين', 'every item after index 1 moved one step right'), { size: 10, color: '#ff9aa4', align: 'center' });
    // تكلفة
    LAB.viz.box(ctx, 20, h - 46, w - 40, 30, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6,
      label: api.t('insert(0) في قائمة 1000 عنصر = 1000 حركة · append = حركة واحدة', 'insert(0) on 1000 items = 1000 moves · append = one move'),
      size: 10.5, color: '#a9bad2'
    });
    if (m.len) m.len.set(arr.length);
    if (m.moves) m.moves.set(moved);
  }
});
