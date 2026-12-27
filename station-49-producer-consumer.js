// المحطة 49 · المنتج والمستهلك: طابور محدود
// الفكرة: المنتج بيحط في طابور محدود السعة، والمستهلك بيشيل، والاتنين بيستنوا لو الطابور فاضي أو مليان.
// الرسم: طابور بخانات، وسهمين للداخل والخارج، وعدّاد انتظار.
LAB.def({
  num: 49, id: 'producer-consumer', category: 'concurrency',
  title: { ar: 'المنتج والمستهلك: طابور بسعة', en: 'Producer and consumer: a bounded queue' },
  subtitle: { ar: 'الانتظار والتوازن', en: 'waiting and balance' },
  card: { ar: 'الطابور المحدود بيمنع المنتج السريع إنه يغرق الذاكرة، والمستهلك بيمنع القراءة من الفاضي.', en: 'A bounded queue stops a fast producer from flooding memory, and stops the consumer reading from empty.' },
  fact: {
    ar: 'الطابور المحدود هو حلقة الوصل بين طرفين بسرعتين مختلفتين. لو المنتج أسرع، الطابور بيتملي والمنتج بيستنى؛ ولو المستهلك أسرع، الطابور بيفضى والمستهلك بيستنى. الكود هنا بيمشي على أحداث محددة ويعدّ حالات الانتظار، والعدّاد ده هو المقياس اللي بتظبط بيه السعة في الأنظمة الحقيقية.',
    en: 'A bounded queue links two sides running at different speeds. If the producer is faster the queue fills and it waits; if the consumer is faster the queue empties and it waits. The code walks a fixed event list and counts the waits, that count is the measure you tune capacity by in real systems.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر max_size لـ 4 وشوف عدد حالات الانتظار بيقل.',
    en: '<b>Try this:</b> raise max_size to 4 and watch the wait count fall.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> السعة قرار: صغيرة = انتظار أكتر، كبيرة = ذاكرة أكتر وتأخير أكبر.',
    en: '<b>Takeaway:</b> capacity is a decision: small means more waiting, large means more memory and more delay.'
  },
  source: { label: 'Python queue docs, bounded queues and blocking put/get', url: 'https://docs.python.org/3/library/queue.html' },
  ratio: 0.58,
  code: [
    'queue = []',
    'max_size = 2',
    'waits = 0',
    'events = ["P:1", "P:2", "P:3", "C:get", "C:get", "C:get"]',
    'for e in events:',
    '    who = e.split(":")[0]',
    '    what = e.split(":")[1]',
    '    if who == "P":',
    '        if len(queue) >= max_size:',
    '            waits = waits + 1',
    '        else:',
    '            queue.append(what)',
    '    else:',
    '        if len(queue) == 0:',
    '            waits = waits + 1',
    '        else:',
    '            first = queue[0]',
    '            queue.remove(first)',
    'print(waits, queue)'
  ].join('\n'),
  metrics: [
    { key: 'q', label: { ar: 'في الطابور', en: 'in queue' } },
    { key: 'waits', label: { ar: 'حالات انتظار', en: 'waits' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var q = Array.isArray(g.queue) ? g.queue : [];
    var max = g.max_size || 2;
    LAB.viz.title(ctx, 12, 14, api.t('طابور محدود السعة', 'a bounded queue'), '#6f8199');
    var cw = Math.min(80, (w - 140) / max);
    var x0 = (w - cw * max) / 2;
    for (var i = 0; i < max; i++) {
      var filled = i < q.length;
      LAB.viz.box(ctx, x0 + i * cw + 3, 60, cw - 6, 56, {
        fill: filled ? 'rgba(74,210,192,.20)' : 'rgba(16,28,42,.9)',
        stroke: filled ? 'rgba(74,210,192,.65)' : 'rgba(45,70,98,.8)', r: 6,
        label: filled ? String(q[i]) : '', size: 13, color: '#bff3ea', mono: true
      });
    }
    LAB.viz.text(ctx, x0, 132, api.t('السعة = ', 'capacity = ') + max, { size: 10, color: '#6f8199', mono: true });
    // المنتج والمستهلك
    LAB.viz.box(ctx, 16, 56, 84, 40, { fill: 'rgba(247,178,63,.12)', stroke: 'rgba(247,178,63,.5)', r: 6, label: api.t('منتج', 'producer'), size: 10.5, color: '#ffd79a' });
    LAB.viz.arrow(ctx, 102, 76, x0 - 6, 76, { color: 'rgba(247,178,63,.65)' });
    LAB.viz.box(ctx, w - 100, 56, 84, 40, { fill: 'rgba(124,140,248,.12)', stroke: 'rgba(124,140,248,.5)', r: 6, label: api.t('مستهلك', 'consumer'), size: 10.5, color: '#c9d0ff' });
    LAB.viz.arrow(ctx, x0 + cw * max + 6, 76, w - 102, 76, { color: 'rgba(124,140,248,.65)' });
    LAB.viz.box(ctx, 20, h - 46, w - 40, 30, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6,
      label: api.t('حالات انتظار: ', 'wait states: ') + (g.waits || 0) + api.t('   ·   في الطابور: ', '   ·   in queue: ') + q.length,
      size: 11, color: '#a9bad2', mono: true
    });
    if (m.q) m.q.set(q.length);
    if (m.waits) m.waits.set(g.waits || 0);
  }
});
