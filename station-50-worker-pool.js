// المحطة 50 · مجمع العمال: تسلسلي مقابل متوازي
// الفكرة: 8 مهام على 4 عمال بتخلص في ربع الوقت مقارنة بعامل واحد.
// الرسم: مخطط جانت · صفوف العمال وشرائح الوقت.
LAB.def({
  num: 50, id: 'worker-pool', category: 'concurrency',
  title: { ar: 'مجمع العمال: تسلسلي ولا متوازي؟', en: 'A worker pool: serial or parallel?' },
  subtitle: { ar: 'التوازي والتكلفة', en: 'parallelism and its cost' },
  card: { ar: '٨ مهام × ٣ وحدات وقت = ٢٤ تسلسليًا، لكن على ٤ عمال = ٦.', en: 'Eight tasks of three time units cost 24 serially, but only six on four workers.' },
  fact: {
    ar: 'التوازي بيقسّم الوقت لما المهام مستقلة. الحد الأعلى للفايدة هو عدد العمال: ٨ مهام على ٤ عمال = دورتان. لكن التوازي مش مجاني: تنسيق، وذاكرة، وتعقيد. ولو المهام بتستنى مورد واحد (قرص، قاعدة بيانات)، الزيادة في العمال مش بتزوّد السرعة.',
    en: 'Parallelism divides the time when tasks are independent. The ceiling is the number of workers: eight tasks on four workers is two rounds. But parallelism is not free: coordination, memory and complexity. And if the tasks contend for one resource (a disk, a database), more workers do not add speed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر workers لـ 2 وشوف عدد الدورات بيزيد، السقف هو عدد العمال.',
    en: '<b>Try this:</b> set workers to 2 and watch the rounds double, the ceiling is the worker count.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> زوّد العمال لحد ما المورد المشترك يبقى هو العنق، بعد كده الزيادة بتزوّد تعقيد مش سرعة.',
    en: '<b>Takeaway:</b> add workers until the shared resource is the bottleneck; past that you add complexity, not speed.'
  },
  source: { label: 'Python concurrent.futures, thread and process pools', url: 'https://docs.python.org/3/library/concurrent.futures.html' },
  ratio: 0.6,
  code: [
    'tasks = 8',
    'workers = 4',
    'duration = 3',
    'sequential = tasks * duration',
    '',
    'parallel = 0',
    'done = 0',
    'rounds = 0',
    'while done < tasks:',
    '    batch = workers',
    '    if tasks - done < workers:',
    '        batch = tasks - done',
    '    done = done + batch',
    '    parallel = parallel + duration',
    '    rounds = rounds + 1',
    'print(sequential, parallel, rounds)'
  ].join('\n'),
  metrics: [
    { key: 'seq', label: { ar: 'تسلسلي', en: 'serial' } },
    { key: 'par', label: { ar: 'متوازي', en: 'parallel' } },
    { key: 'gain', label: { ar: 'التسريع', en: 'speed-up' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var tasks = g.tasks || 8, workers = g.workers || 4, dur = g.duration || 3;
    var rounds = g.rounds || 0;
    LAB.viz.title(ctx, 12, 14, api.t('مخطط جانت: كل صف عامل، كل شريحة مهمة', 'Gantt: one row per worker, one block per task'), '#6f8199');
    var labelW = 54;
    var cellW = (w - labelW - 30) / (tasks * dur / workers + 1);
    var rh = Math.min(26, (h - 90) / workers);
    for (var wk = 0; wk < workers; wk++) {
      var y = 32 + wk * (rh + 6);
      LAB.viz.text(ctx, 20, y + rh / 2, 'W' + (wk + 1), { size: 9.5, color: '#6f8199', mono: true });
      for (var r = 0; r < rounds; r++) {
        var idx = r * workers + wk;
        if (idx >= tasks) continue;
        var x = labelW + r * (dur * cellW) + 6;
        LAB.viz.box(ctx, x, y, dur * cellW - 8, rh, { fill: 'rgba(74,210,192,.18)', stroke: 'rgba(74,210,192,.55)', r: 4, label: 'T' + (idx + 1), size: 8.5, color: '#bff3ea', mono: true });
      }
    }
    // محور الوقت
    var totalW = rounds * dur * cellW;
    LAB.viz.text(ctx, labelW, h - 52, api.t('الوقت →', 'time →'), { size: 9, color: '#40566f' });
    LAB.viz.text(ctx, labelW + totalW, h - 52, String(g.parallel || 0) + api.t(' وحدة', ' units'), { size: 9.5, color: '#7fe0c8', align: 'right', mono: true });
    LAB.viz.box(ctx, 20, h - 44, (w - 50) / 2, 30, { fill: 'rgba(247,178,63,.10)', stroke: 'rgba(247,178,63,.45)', r: 6, label: api.t('تسلسلي: ', 'serial: ') + (g.sequential || 0), size: 11, color: '#ffd79a', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 44, (w - 50) / 2, 30, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 6, label: api.t('متوازي: ', 'parallel: ') + (g.parallel || 0) + api.t('  في ', '  in ') + rounds + api.t(' دورات', ' rounds'), size: 11, color: '#bff3ea', mono: true });
    if (m.seq) m.seq.set(g.sequential || 0);
    if (m.par) m.par.set(g.parallel || 0);
    if (m.gain) m.gain.set((g.sequential && g.parallel) ? (g.sequential / g.parallel).toFixed(1) + '×' : '·');
  }
});
