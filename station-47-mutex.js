// المحطة 47 · القفل: حماية القسم الحرج
// الفكرة: القفل بيخلّي مهمة واحدة بس تدخل القسم الحرج، فالتحديثات مابتضيعش.
// الرسم: باب قفل، ومهمة جوه، والتانية مستنية.
LAB.def({
  num: 47, id: 'mutex', category: 'concurrency',
  title: { ar: 'القفل: مهمة واحدة جوه القسم الحرج', en: 'A lock: one task inside the critical section' },
  subtitle: { ar: 'mutex والقسم الحرج', en: 'mutex and critical section' },
  card: { ar: 'القفل بيحوّل القراءة والكتابة لمجموعة واحدة، فمفيش حد بيقرأ في نص التحديث.', en: 'The lock makes read-and-write one unit, so nobody reads halfway through an update.' },
  fact: {
    ar: 'القفل (mutex) بيضمن إن مهمة واحدة بس تنفّذ القسم الحرج في أي لحظة. المهمة التانية بتستنى لحد ما القفل يتحرر. الثمن: الانتظار، لو القسم الحرج طويل، الطوابير بتطول. القاعدة: خلّي القسم الحرج أصغر ما يمكن، ونظّف القفل في finally عشان مايتعلقش.',
    en: 'A mutex guarantees only one task runs the critical section at a time; the other waits until the lock is released. The price is waiting, a long critical section builds queues. The rules: keep the section as small as possible and release in finally so it never stays stuck.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> النتيجة بقت 2، نفس الجدول، لكن القفل منع التداخل.',
    en: '<b>Try this:</b> the result is now 2, same schedule, but the lock prevented the overlap.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> القفل بيصلّح الترتيب، مش السرعة. استخدمه على أقل قدر من الكود.',
    en: '<b>Takeaway:</b> a lock fixes ordering, not speed. Hold it over the smallest possible piece of code.'
  },
  source: { label: 'Python threading, Lock objects', url: 'https://docs.python.org/3/library/threading.html#lock-objects' },
  ratio: 0.6,
  code: [
    'counter = 0',
    'locked = False',
    'schedule = ["A:lock", "A:read", "A:write", "A:unlock", "B:lock", "B:read", "B:write", "B:unlock"]',
    'local = {"A": 0, "B": 0}',
    'for step in schedule:',
    '    who = step.split(":")[0]',
    '    what = step.split(":")[1]',
    '    if what == "lock" and not locked:',
    '        locked = True',
    '    elif what == "read" and locked:',
    '        local[who] = counter',
    '    elif what == "write" and locked:',
    '        counter = local[who] + 1',
    '    elif what == "unlock":',
    '        locked = False',
    'print(counter)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'العدّاد', en: 'counter' } },
    { key: 'lock', label: { ar: 'القفل', en: 'lock' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var locked = g.locked === true;
    var c = g.counter || 0;
    LAB.viz.title(ctx, 12, 14, api.t('القسم الحرج محمي بقفل', 'the critical section behind a lock'), '#6f8199');
    // القفل
    LAB.viz.box(ctx, w * 0.38, 30, w * 0.24, 44, {
      fill: locked ? 'rgba(247,178,63,.18)' : 'rgba(91,217,122,.14)',
      stroke: locked ? 'rgba(247,178,63,.7)' : 'rgba(91,217,122,.6)', r: 8,
      label: locked ? api.t('🔒 مقفول', '🔒 locked') : api.t('🔓 مفتوح', '🔓 open'), size: 12, color: locked ? '#ffd79a' : '#b8f0c5', bold: true
    });
    // المهمتان
    [['A', 0.2, '#4ad2c0'], ['B', 0.8, '#7c8cf8']].forEach(function (t) {
      var who = t[0], x = w * t[1], color = t[2];
      var inside = locked;
      LAB.viz.box(ctx, x - 46, 100, 92, 52, { fill: inside ? color + '26' : 'rgba(16,28,42,.9)', stroke: color + '77', r: 8 });
      LAB.viz.text(ctx, x, 118, api.t('مهمة ', 'task ') + who, { size: 10.5, color: color, align: 'center', bold: true });
      LAB.viz.text(ctx, x, 138, inside ? api.t('جوه القسم', 'inside') : api.t('مستنية', 'waiting'), { size: 9.5, color: inside ? '#bff3ea' : '#6f8199', align: 'center' });
      LAB.viz.arrow(ctx, x, 96, x, 152, { color: inside ? color : 'rgba(90,110,135,.35)', head: 4 });
    });
    // العدّاد
    LAB.viz.box(ctx, w * 0.36, h - 70, w * 0.28, 44, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 7 });
    LAB.viz.text(ctx, w * 0.5, h - 56, api.t('counter', 'counter'), { size: 9, color: '#6f8199', align: 'center', mono: true });
    LAB.viz.text(ctx, w * 0.5, h - 38, String(c), { size: 15, color: '#bff3ea', align: 'center', mono: true, bold: true });
    LAB.viz.text(ctx, 20, h - 14, api.t('النتيجة 2 = مفيش تحديث ضايع', 'result 2 = no lost update'), { size: 10, color: c === 2 ? '#8fe6a3' : '#6f8199' });
    if (m.c) m.c.set(c);
    if (m.lock) m.lock.set(locked ? api.t('مقفول', 'locked') : api.t('مفتوح', 'open'));
  }
});
