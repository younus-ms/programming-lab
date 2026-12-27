// المحطة 7 · حلقة while وخطأ الحد الزائد
// الفكرة: الحلقة بتتكرر طول ما الشرط صح؛ الخطأ الشائع إنك تعدّ لحد ما تعدّي الحد.
// الرسم: سلّم خطوات، كل درجة = دورة، والدرجة اللي كسرت الشرط بتبقى حمراء.
LAB.def({
  num: 7, id: 'while-off-by-one', category: 'loops',
  title: { ar: 'حلقة while: الخطأ بيقعد على الحد', en: 'while loops: the bug sits on the boundary' },
  subtitle: { ar: 'عدّاد وحدود', en: 'counters and bounds' },
  card: { ar: 'الفرق بين < و <= هو دورة زيادة أو ناقصة، وأغلب أخطاء العدّ من هنا.', en: 'The difference between < and <= is one iteration too few or too many,  most counting bugs live here.' },
  fact: {
    ar: 'حلقة while بتسأل السؤال قبل كل دورة. لو الشرط i <= n هيعدّ من 0 لـ n = n+1 دورة، ولو i < n هيعدّ n دورة بالظبط. الكود هنا بيوري النسختين جنب بعض: الأولى بتطبع 4 قيم والثانية 3. مفيش ذكاء في اللغة، الفرق كله في المقارنة اللي كتبتها.',
    en: 'A while loop asks its question before each pass. With i <= n it counts from 0 to n, which is n+1 passes; with i < n it makes exactly n passes. The code shows both side by side: one prints four values, the other three. Nothing in the language is clever here, the whole difference is the comparison you typed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل لآخر سطر وقارن عدد الأسطر في المخرجات بين الحلقتين.',
    en: '<b>Try this:</b> run to the end and compare how many lines each loop printed.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اكتب الحد اللي تقصده بالكلام الأول (من 0 لـ 3 شامل؟)، وبعدين اختار < أو <= بناءً عليه.',
    en: '<b>Takeaway:</b> say the bound in words first (0 to 3 inclusive?), then choose < or <= to match.'
  },
  source: { label: 'Python tutorial, while loops', url: 'https://docs.python.org/3/reference/compound_stmts.html#the-while-statement' },
  ratio: 0.56,
  code: [
    'i = 0',
    'print("حلقة <= ")',
    'while i <= 3:',
    '    print("دورة", i)',
    '    i = i + 1',
    '',
    'j = 0',
    'print("حلقة < ")',
    'while j < 3:',
    '    print("دورة", j)',
    '    j = j + 1'
  ].join('\n'),
  metrics: [
    { key: 'i', label: { ar: 'عدّاد i', en: 'counter i' } },
    { key: 'j', label: { ar: 'عدّاد j', en: 'counter j' } },
    { key: 'turns', label: { ar: 'دورات', en: 'iterations' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var i = typeof snap.globals.i === 'number' ? snap.globals.i : 0;
    var j = typeof snap.globals.j === 'number' ? snap.globals.j : 0;
    LAB.viz.title(ctx, 12, 14, api.t('سلّم الدورات: كل درجة دورة كاملة', 'iteration staircase: one step per pass'), '#6f8199');
    var maxI = 4, maxJ = 3;
    var colW = (w - 40) / 2;
    function stairs(x0, label, count, max, color, limit) {
      LAB.viz.text(ctx, x0, 32, label, { size: 10.5, color: color, bold: true });
      var stepW = Math.min(34, (colW - 20) / max);
      var baseY = h - 54;
      for (var k = 0; k < max; k++) {
        var x = x0 + k * stepW;
        var done = k < count;
        var beyond = k >= limit;
        LAB.viz.box(ctx, x, baseY - (k + 1) * 16, stepW - 3, 16, {
          fill: done ? (beyond ? 'rgba(239,100,114,.35)' : color + '44') : 'rgba(18,30,44,.9)',
          stroke: done ? (beyond ? 'rgba(239,100,114,.8)' : color + 'aa') : 'rgba(40,62,86,.8)', r: 3
        });
        LAB.viz.text(ctx, x + (stepW - 3) / 2, baseY - (k + 1) * 16 + 8, String(k), { size: 9, color: done ? '#fff' : '#40566f', align: 'center', mono: true });
      }
      LAB.viz.text(ctx, x0, baseY + 14, api.t('دورات:', 'passes:') + ' ' + count, { size: 10.5, color: '#a9bad2' });
    }
    stairs(20, 'while i <= 3', Math.min(i, 6), 6, '#4ad2c0', maxI);
    stairs(30 + colW, 'while j < 3', Math.min(j, 6), 6, '#7c8cf8', maxJ);
    LAB.viz.text(ctx, 20, h - 12, api.t('الحلقة اللي فوق بتلف 4 مرات، واللي تحت 3، نفس الشغل، مقارنة مختلفة.', 'the top loop runs 4 times, the bottom 3,  same work, a different comparison.'), { size: 10, color: '#6f8199' });
    if (m.i) m.i.set(i);
    if (m.j) m.j.set(j);
    if (m.turns) m.turns.set(snap.out.length);
  }
});
