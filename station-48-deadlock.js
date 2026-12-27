// المحطة 48 · الجمود: كل واحد ماسك ومستني
// الفكرة: قفلان بيتاخدوا بترتيب معاكس، فكل مهمة ماسكة واحد ومستنية التاني.
// الرسم: مهمتان، كل واحدة ماسكة قفل ومستنية التاني · دائرة مقفولة.
LAB.def({
  num: 48, id: 'deadlock', category: 'concurrency',
  title: { ar: 'الجمود: كل واحد ماسك ومستني', en: 'Deadlock: each holds one and waits for the other' },
  subtitle: { ar: 'ترتيب الأقفال', en: 'lock ordering' },
  card: { ar: 'T1 ماسكة A ومستنية B، و T2 ماسكة B ومستنية A، مفيش حد هيتحرك.', en: 'T1 holds A and waits for B; T2 holds B and waits for A,  neither will move.' },
  fact: {
    ar: 'الجمود (deadlock) بيحصل لما كل طرف ماسك مورد ومستني مورد تاني ماسكه غيره. الحل الأشهر: ترتيب ثابت للأقفال، كل المهام تاخد A قبل B دايمًا. حلول تانية: مهلة (timeout) للانتظار، أو قفل واحد بيغطي الاتنين. الكود هنا بيوري الترتيب المعاكس ونتيجته.',
    en: 'A deadlock happens when each side holds one resource and waits for another held elsewhere. The usual fix is a fixed lock order: every task takes A before B. Alternatives are a timeout on the wait, or one lock covering both. The code here shows the opposite order and its result.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر جدول T2 لياخد A قبل B، وشوف الجمود بيختفي.',
    en: '<b>Try this:</b> change T2\'s schedule to take A before B and watch the deadlock disappear.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اتفق على ترتيب واحد للأقفال في كل الكود. الترتيب مش تفصيلة، هو الحل.',
    en: '<b>Takeaway:</b> agree one lock order across the code. The order is not a detail; it is the fix.'
  },
  source: { label: 'Python threading, deadlocks and lock ordering', url: 'https://docs.python.org/3/library/threading.html#deadlock' },
  ratio: 0.6,
  code: [
    'lockA = False',
    'lockB = False',
    'blocked = 0',
    'schedule = ["T1:A", "T2:B", "T1:B", "T2:A"]',
    'for step in schedule:',
    '    who = step.split(":")[0]',
    '    which = step.split(":")[1]',
    '    if which == "A":',
    '        if lockA == False:',
    '            lockA = True',
    '        else:',
    '            blocked = blocked + 1',
    '    else:',
    '        if lockB == False:',
    '            lockB = True',
    '        else:',
    '            blocked = blocked + 1',
    'print(blocked)'
  ].join('\n'),
  metrics: [
    { key: 'blocked', label: { ar: 'مهام معلّقة', en: 'blocked tasks' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var blocked = g.blocked || 0;
    LAB.viz.title(ctx, 12, 14, api.t('دائرة الانتظار', 'the wait-for cycle'), '#6f8199');
    var cx = w / 2, cy = h / 2 - 6;
    var r = Math.min(w, h) * 0.24;
    var tasks = [{ n: 'T1', x: cx - r, y: cy, holds: 'A', wants: 'B', c: '#4ad2c0' }, { n: 'T2', x: cx + r, y: cy, holds: 'B', wants: 'A', c: '#7c8cf8' }];
    tasks.forEach(function (t) {
      LAB.viz.box(ctx, t.x - 46, t.y - 26, 92, 52, { fill: t.c + '22', stroke: t.c + '88', r: 8 });
      LAB.viz.text(ctx, t.x, t.y - 8, t.n, { size: 12, color: t.c, align: 'center', bold: true });
      LAB.viz.text(ctx, t.x, t.y + 12, api.t('ماسك ', 'holds ') + t.holds, { size: 9, color: '#bff3ea', align: 'center', mono: true });
    });
    // سهم كل واحد للتاني
    LAB.viz.arrow(ctx, tasks[0].x + 48, tasks[0].y - 12, tasks[1].x - 48, tasks[1].y - 12, { color: 'rgba(239,100,114,.75)', label: api.t('مستني B', 'wants B'), size: 9, ly: -10 });
    LAB.viz.arrow(ctx, tasks[1].x - 48, tasks[1].y + 14, tasks[0].x + 48, tasks[0].y + 14, { color: 'rgba(239,100,114,.75)', label: api.t('مستني A', 'wants A'), size: 9, ly: 12 });
    LAB.viz.box(ctx, 20, h - 44, w - 40, 28, {
      fill: blocked >= 2 ? 'rgba(60,20,24,.85)' : 'rgba(20,34,52,.9)',
      stroke: blocked >= 2 ? 'rgba(239,100,114,.55)' : 'rgba(45,70,98,.9)', r: 6,
      label: blocked >= 2 ? api.t('جمود: الاتنين مستنيين للأبد', 'deadlock: both wait forever') : api.t('مهام معلّقة: ', 'blocked tasks: ') + blocked,
      size: 11, color: blocked >= 2 ? '#ffb3bb' : '#a9bad2'
    });
    if (m.blocked) m.blocked.set(blocked);
  }
});
