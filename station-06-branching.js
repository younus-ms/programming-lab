// المحطة 6 · التفريع: if / elif / else
// الفكرة: البرنامج بياخد طريق واحد بس؛ الشرط الأول اللي ينجح بيقفل الباقي.
// الرسم: مخطط سير بثلاث بوابات، والبوابة اللي اتنفّذت بتضيء.
LAB.def({
  num: 6, id: 'branching', category: 'loops',
  title: { ar: 'التفريع: طريق واحد بس بيتنفّذ', en: 'Branching: exactly one path runs' },
  subtitle: { ar: 'if / elif / else', en: 'if / elif / else' },
  card: { ar: 'الشروط بتتفحص بالترتيب، وأول شرط ينجح بيوقف الباقي، حتى لو التاني كان صح كمان.', en: 'Conditions are checked in order; the first that holds stops the rest,  even if a later one would also hold.' },
  fact: {
    ar: 'في سلسلة if / elif / else، البرنامج بيسأل بالترتيب وياخد أول طريق صح. الترتيب مهم: لو حطيت شرط واسع الأول (درجة >= 50) قبل الشرط الدقيق (درجة >= 90)، الطالب الشاطر هيدخل الفرع الأول ومش هيوصلك للتميّز. نفس الدرجة، ترتيب مختلف، نتيجة مختلفة.',
    en: 'In an if / elif / else chain the program asks in order and takes the first true path. Order matters: put a broad test (score >= 50) before a narrow one (score >= 90) and the top student enters the first branch, never reaching the distinction case. Same value, different order, different answer.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر درجة الطالب في السطر الأول لـ 95 وأعد التشغيل، وشوف الفرع اللي بيضيء.',
    en: '<b>Try this:</b> change the score to 95 and reset; watch which branch lights up.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> رتّب شروطك من الأضيق للأوسع، وأول شرط ناجح بيلغي اللي بعده.',
    en: '<b>Takeaway:</b> order conditions from narrowest to broadest; the first match cancels the rest.'
  },
  source: { label: 'Python tutorial, if statements', url: 'https://docs.python.org/3/tutorial/controlflow.html#if-statements' },
  ratio: 0.6,
  code: [
    'score = 87',
    'if score >= 90:',
    '    grade = "امتياز"',
    'elif score >= 75:',
    '    grade = "جيد جدًا"',
    'elif score >= 50:',
    '    grade = "ناجح"',
    'else:',
    '    grade = "راسب"',
    'print(score, grade)'
  ].join('\n'),
  metrics: [
    { key: 'score', label: { ar: 'الدرجة', en: 'score' } },
    { key: 'line', label: { ar: 'الفرع', en: 'branch line' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var score = snap.globals.score;
    LAB.viz.title(ctx, 12, 14, api.t('مخطط التفريع، البوابة المضيئة هي اللي اتنفّذت', 'flow of branches,  the lit gate is the one that ran'), '#6f8199');
    var branches = [
      { t: 'score >= 90', line: 2, label: { ar: 'امتياز', en: 'distinction' }, c: '#5bd97a' },
      { t: 'score >= 75', line: 4, label: { ar: 'جيد جدًا', en: 'very good' }, c: '#4ad2c0' },
      { t: 'score >= 50', line: 6, label: { ar: 'ناجح', en: 'pass' }, c: '#f7b23f' },
      { t: 'else', line: 8, label: { ar: 'راسب', en: 'fail' }, c: '#ef6472' }
    ];
    var taken = -1;
    for (var i = 0; i < branches.length; i++) {
      if (branches[i].line === snap.line) taken = i;
    }
    var grade = snap.globals.grade;
    var x = 20, y = 34, bw = w - 40, bh = Math.min(46, (h - 80) / 4);
    branches.forEach(function (b, i) {
      var yy = y + i * (bh + 8);
      var active = (taken === i) || (typeof grade === 'string' && LAB.pick(b.label) === grade);
      LAB.viz.box(ctx, x, yy, bw * 0.52, bh, {
        fill: active ? b.c + '22' : 'rgba(16,28,42,.9)',
        stroke: active ? b.c + 'aa' : 'rgba(40,62,86,.85)', r: 7
      });
      LAB.viz.text(ctx, x + 12, yy + bh / 2, b.t, { size: 11, color: active ? '#fff' : '#a9bad2', mono: true });
      LAB.viz.arrow(ctx, x + bw * 0.53, yy + bh / 2, x + bw * 0.66, yy + bh / 2, { color: active ? b.c : 'rgba(80,100,125,.6)' });
      LAB.viz.text(ctx, x + bw * 0.68, yy + bh / 2, LAB.pick(b.label), { size: 11, color: active ? b.c : '#6f8199', bold: active });
      if (active) {
        ctx.save(); ctx.beginPath(); ctx.arc(x + bw * 0.51, yy + bh / 2, 4, 0, Math.PI * 2); ctx.fillStyle = b.c; ctx.shadowColor = b.c; ctx.shadowBlur = 10; ctx.fill(); ctx.restore();
      }
    });
    if (typeof grade === 'string') {
      LAB.viz.box(ctx, 20, h - 34, w - 40, 24, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(74,210,192,.4)', r: 6, label: String(score) + ' → ' + grade, size: 12, color: '#bff3ea', bold: true });
    }
    if (m.score) m.score.set(typeof score === 'number' ? score : '·');
    if (m.line) m.line.set(snap.line);
  }
});
