// المحطة 14 · شجرة النداءات: فيبوناتشي
// الفكرة: نفس المسألة بتتحسب مرات كثيرة، فالنداءات بتبني شجرة بتتكرر فيها الفروع.
// الرسم: شجرة النداءات الفعلية من سجل المحرّك، مع عدد النداءات الكلي.
LAB.def({
  num: 14, id: 'fib-tree', category: 'funcs',
  title: { ar: 'شجرة النداءات: الشغل المكرّر في فيبوناتشي', en: 'The call tree: repeated work in Fibonacci' },
  subtitle: { ar: 'شجرة التكرار', en: 'recursion tree' },
  card: { ar: 'fib(6) بينادي fib(4) مرتين و fib(3) ثلاث مرات، نفس الحساب بيتكرر.', en: 'fib(6) calls fib(4) twice and fib(3) three times,  the same work, repeated.' },
  fact: {
    ar: 'التكرار الذاتي الساذج لفيبوناتشي بيرسم شجرة: كل نداء بيتفرّع لنداءين. عدد النداءات بيكبر أُسّيًا (حوالي 1.6^n)، مع إن القيم نفسها بتتكرر. الحل: حفظ النتايج المحسوبة (memoization) أو التحويل لحلقة. الكود هنا بيوري الشجرة الحقيقية اللي حصلت فعلًا، عدد النداءات مش تقدير.',
    en: 'Naive recursive Fibonacci draws a tree: each call branches into two. The number of calls grows exponentially (about 1.6^n) even though the same values repeat. The fixes are memoization or a loop. The code here shows the real tree that actually happened, the call count is measured, not estimated.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الرقم لـ 8 وشوف عدد النداءات بيقفز من 25 لـ 67، نفس الشغل مكرر أكثر.',
    en: '<b>Try this:</b> change the input to 8 and watch calls jump from 25 to 67, the same work, repeated more.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التكرار الذاتي جميل في الوصف، لكن لازم تحسب تكلفته. لو الشجرة بتتكرر، خزّن النتايج.',
    en: '<b>Takeaway:</b> recursion describes problems beautifully, but count its cost. If the tree repeats, store the results.'
  },
  source: { label: 'Python docs, recursion and the Fibonacci sequence (classic exponential example)', url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions' },
  ratio: 0.66,
  code: [
    'def fib(n):',
    '    if n < 2:',
    '        return n',
    '    return fib(n - 1) + fib(n - 2)',
    '',
    'value = fib(6)',
    'print(value)'
  ].join('\n'),
  metrics: [
    { key: 'calls', label: { ar: 'نداءات', en: 'calls' } },
    { key: 'depth', label: { ar: 'أقصى عمق', en: 'max depth' } },
    { key: 'value', label: { ar: 'القيمة', en: 'value' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('شجرة النداءات الحقيقية', 'the real call tree'), '#6f8199');
    var calls = snap.calls.filter(function (c) { return c.type === 'call' && c.name === 'fib'; });
    // نبني الشجرة من سجل النداءات: الأب معروف لكل نداء
    var nodes = {};
    var roots = [];
    calls.forEach(function (c) {
      nodes[c.id] = { id: c.id, n: c.args[0], depth: c.depth, children: [], parent: c.parent };
      if (c.parent == null || !nodes[c.parent]) roots.push(c.id);
      else nodes[c.parent].children.push(c.id);
    });
    var maxDepth = 0;
    calls.forEach(function (c) { maxDepth = Math.max(maxDepth, c.depth); });
    var levels = maxDepth + 1;
    // تخطيط بسيط: كل مستوى صف، والعقد موزّعة على العرض
    var byLevel = {};
    calls.forEach(function (c) {
      (byLevel[c.depth] = byLevel[c.depth] || []).push(nodes[c.id]);
    });
    var rowH = Math.min(46, (h - 60) / Math.max(1, levels));
    var pos = {};
    Object.keys(byLevel).forEach(function (d) {
      var row = byLevel[d];
      var cw = (w - 40) / Math.max(1, row.length);
      row.forEach(function (nd, i) {
        pos[nd.id] = { x: 20 + cw * (i + 0.5), y: 34 + Number(d) * rowH };
      });
    });
    // الخطوط
    calls.forEach(function (c) {
      var a = pos[c.id], p = pos[c.parent];
      if (a && p) {
        ctx.strokeStyle = 'rgba(90,120,150,.45)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p.x, p.y + 12); ctx.lineTo(a.x, a.y - 12); ctx.stroke();
      }
    });
    // العقد
    calls.forEach(function (c) {
      var q = pos[c.id];
      if (!q) return;
      var base = c.args[0] < 2;
      LAB.viz.box(ctx, q.x - 13, q.y - 11, 26, 22, {
        fill: base ? 'rgba(91,217,122,.22)' : 'rgba(16,28,42,.95)',
        stroke: base ? 'rgba(91,217,122,.8)' : 'rgba(70,100,135,.9)', r: 5,
        label: String(c.args[0]), size: 10, color: base ? '#b8f0c5' : '#dbe8fb', mono: true
      });
    });
    var val = snap.globals.value;
    LAB.viz.box(ctx, 20, h - 30, w - 40, 22, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.4)', r: 5,
      label: api.t('نداءات: ' + calls.length + '  ·  أقصى عمق: ' + (levels - 1) + '  ·  القيمة: ' + window.ProgLab.repr(val), 'calls: ' + calls.length + '  ·  max depth: ' + (levels - 1) + '  ·  value: ' + window.ProgLab.repr(val)),
      size: 10.5, color: '#bff3ea', mono: true
    });
    if (m.calls) m.calls.set(calls.length);
    if (m.depth) m.depth.set(levels - 1);
    if (m.value) m.value.set(window.ProgLab.repr(val));
  }
});
