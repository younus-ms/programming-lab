// المحطة 94 · حلقة الأحداث: طابور مهام بترتيب
// الفكرة: مهام بتتجدول، والحلقة بتنفّذ واحدة ورا التانية · مش كله في نفس اللحظة.
// الرسم: طابور مهام وحلقة بتسحب منه.
LAB.def({
  num: 94, id: 'event-loop', category: 'mixed',
  title: { ar: 'حلقة الأحداث: طابور بيمشي بالترتيب', en: 'The event loop: a queue, in order' },
  subtitle: { ar: 'الجدولة والترتيب', en: 'scheduling and order' },
  card: { ar: 'المهام بتتحط في طابور، والحلقة بتنفّذ واحدة ورا التانية، عشان كده الترتيب مضمون.', en: 'Tasks enter a queue and the loop runs them one by one,  that is why the order is guaranteed.' },
  fact: {
    ar: 'جافاسكريبت والواجهات بتشتغل بحلقة أحداث: كودك بيجدول مهام، والحلقة بتنفّذها بالترتيب. مهمة طويلة بتوقف الطابور كله، وده سبب تجمّد الواجهة. الكود هنا بيحاكي الحلقة بطابور حقيقي ويطبع ترتيب التنفيذ الفعلي.',
    en: 'JavaScript and user interfaces run on an event loop: your code schedules tasks and the loop runs them in order. One long task blocks the whole queue, that is why interfaces freeze. The code models the loop with a real queue and prints the actual execution order.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف ترتيب التنفيذ في المخرجات: كل مهمة بتخرج من أول الطابور.',
    en: '<b>Try this:</b> the execution order: each task leaves from the front of the queue.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الترتيب مضمون، والتزامن مش مضمون. المهمة الطويلة بتأخّر اللي بعدها.',
    en: '<b>Takeaway:</b> order is guaranteed, concurrency is not. A long task delays everything behind it.'
  },
  source: { label: 'Event loop, task queue and blocking', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop' },
  ratio: 0.56,
  code: [
    'queue = []',
    'done = []',
    'queue.append("render")',
    'queue.append("fetch")',
    'queue.append("log")',
    '',
    'while len(queue) > 0:',
    '    task = queue[0]',
    '    queue.remove(task)',
    '    done.append(task)',
    '    if task == "fetch":',
    '        queue.append("parse")',
    'print(done)'
  ].join('\n'),
  metrics: [
    { key: 'q', label: { ar: 'في الطابور', en: 'queued' } },
    { key: 'd', label: { ar: 'خلص', en: 'done' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var queue = snap.globals.queue || [];
    var done = snap.globals.done || [];
    LAB.viz.title(ctx, 12, 14, api.t('الطابور والحلقة', 'the queue and the loop'), '#6f8199');
    // الطابور
    LAB.viz.text(ctx, 20, 34, api.t('الطابور', 'queue'), { size: 9.5, color: '#6f8199' });
    var cw = Math.min(90, (w - 60) / Math.max(3, queue.length));
    queue.forEach(function (t, i) {
      LAB.viz.box(ctx, 20 + i * cw + 3, 44, cw - 6, 40, { fill: 'rgba(110,231,215,.14)', stroke: 'rgba(110,231,215,.5)', r: 6, label: t, size: 10, color: '#bff3ea', mono: true });
    });
    if (!queue.length) LAB.viz.text(ctx, 24, 64, api.t('فاضي', 'empty'), { size: 10, color: '#40566f' });
    // الحلقة
    LAB.viz.box(ctx, w / 2 - 70, 104, 140, 40, { fill: 'rgba(124,140,248,.12)', stroke: 'rgba(124,140,248,.5)', r: 20, label: api.t('الحلقة', 'the loop'), size: 10.5, color: '#c9d0ff' });
    LAB.viz.arrow(ctx, w / 2, 88, w / 2, 102, { color: 'rgba(124,140,248,.6)' });
    LAB.viz.arrow(ctx, w / 2, 146, w / 2, 160, { color: 'rgba(91,217,122,.6)' });
    // المنفّذ
    LAB.viz.box(ctx, 20, 162, w - 40, h - 220, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, 178, api.t('اتنفّذ بالترتيب', 'executed in order'), { size: 9, color: '#40566f' });
    done.forEach(function (t, i) {
      LAB.viz.text(ctx, 30, 198 + i * 18, (i + 1) + '  ' + t, { size: 10, color: '#bfe6dd', mono: true });
    });
    if (m.q) m.q.set(queue.length);
    if (m.d) m.d.set(done.length);
  }
});
