// المحطة 29 · عمق المكدّس: التكرار الذاتي اللي بيقع
// الفكرة: المكدّس محدود؛ كل نداء بياخد إطار، ولما الإطارات تزيد عن الحد البرنامج بيقع.
// الرسم: عمود إطارات بيطول لحد السقف، والحد مرسوم بخط.
LAB.def({
  num: 29, id: 'stack-depth', category: 'memory',
  title: { ar: 'عمق المكدّس: التكرار اللي بيوقع', en: 'Stack depth: the recursion that falls over' },
  subtitle: { ar: 'حد المكدّس', en: 'the stack limit' },
  card: { ar: 'كل نداء بياخد إطار. لما الإطارات تعدّي الحد، البرنامج بيقف بخطأ تجاوز المكدّس.', en: 'Every call takes a frame. Past the limit, the program stops with a stack overflow.' },
  fact: {
    ar: 'المكدّس مساحته محدودة (عادة ميجابايتات قليلة)، وكل إطار بياخد جزء. في بايثون الحد الافتراضي حوالي ألف إطار. عشان كده التكرار الذاتي العميق بيرمي RecursionError، والحل: حلقة بدل التكرار، أو تقليل حجم الإطار، أو زيادة الحد بحذر. الكود هنا بيوقف عند حد صغير عشان تشوف المشكلة بسرعة.',
    en: 'The stack is bounded (usually a few megabytes) and each frame takes a slice. Python\'s default limit is about a thousand frames. That is why deep recursion raises RecursionError, and the fixes are a loop instead of recursion, smaller frames, or raising the limit carefully. The code here stops at a small limit so the failure is quick to see.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر الحد في الكود وشوف عدد الإطارات بيزيد، المكدّس نفسه ليه سقف حقيقي.',
    en: '<b>Try this:</b> raise the limit in the code and watch the frames grow, the real stack has a hard ceiling.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التكرار الذاتي مش مجاني: كل نداء إطار. للمسائل الطويلة، الحلقة أأمن.',
    en: '<b>Takeaway:</b> recursion is not free: one frame per call. For long problems a loop is safer.'
  },
  source: { label: 'Python sys.setrecursionlimit, default 1000 frames', url: 'https://docs.python.org/3/library/sys.html#sys.setrecursionlimit' },
  ratio: 0.66,
  code: [
    'limit = 8',
    'def down(n):',
    '    if n == 0:',
    '        return 0',
    '    if n > limit:',
    '        raise ValueError("تجاوز حد المكدّس")',
    '    return down(n + 1)',
    '',
    'try:',
    '    down(1)',
    'except ValueError, e:',
    '    print("وقفت:", e.message)'
  ].join('\n'),
  metrics: [
    { key: 'depth', label: { ar: 'العمق', en: 'depth' } },
    { key: 'limit', label: { ar: 'الحد', en: 'limit' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var limit = snap.globals.limit || 8;
    var live = snap.frames.filter(function (f) { return f.name === 'down'; });
    // بنحتفظ بأعمق مكدّس ظهر أثناء التنفيذ: بعد ما الخطأ يرمي، الإطارات بتتفكّ
    // فالسجل ده هو اللي بيخلّي الرسم يوضّح التراكم لحد السقف.
    var peak = api._peak || [];
    if (live.length >= peak.length) {
      peak = live.map(function (f) { return { n: f.vars.n, line: f.line }; });
      api._peak = peak;
    }
    var frames = peak.map(function (f) { return { vars: { n: f.n }, line: f.line }; });
    LAB.viz.title(ctx, 12, 14, api.t('الإطارات بتتراكم لحد السقف', 'frames pile up to the ceiling'), '#6f8199');
    var top = 34, bottom = h - 46;
    var maxRows = Math.max(limit + 2, frames.length);
    var rh = (bottom - top) / maxRows;
    // خط الحد
    var limitY = bottom - (limit + 1) * rh;
    ctx.save();
    ctx.strokeStyle = 'rgba(239,100,114,.7)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(16, limitY); ctx.lineTo(w - 16, limitY); ctx.stroke();
    ctx.restore();
    LAB.viz.text(ctx, w - 20, limitY - 8, api.t('حد المكدّس', 'stack limit'), { size: 9.5, color: '#ff9aa4', align: 'right' });
    frames.forEach(function (f, i) {
      var y = bottom - (i + 1) * rh;
      var over = i >= limit;
      LAB.viz.box(ctx, 20, y + 1, w - 40, rh - 3, {
        fill: over ? 'rgba(239,100,114,.25)' : (i === frames.length - 1 ? 'rgba(124,140,248,.18)' : 'rgba(16,28,42,.92)'),
        stroke: over ? 'rgba(239,100,114,.8)' : 'rgba(45,70,98,.9)', r: 4,
        label: 'down(' + f.vars.n + ')', size: Math.min(10, rh * 0.5), color: over ? '#ffb3bb' : '#dbe8fb', mono: true
      });
    });
    // الإطار اللي رمى الخطأ (تجاوز الحد) بلون مختلف
    var errFrame = -1;
    frames.forEach(function (f, i) { if (typeof f.vars.n === 'number' && f.vars.n > limit) errFrame = i; });
    if (errFrame >= 0) {
      var ey = bottom - (errFrame + 1) * rh;
      LAB.viz.box(ctx, 20, ey + 1, w - 40, rh - 3, { fill: 'rgba(239,100,114,.38)', stroke: 'rgba(239,100,114,.95)', r: 4, label: api.t('هنا اترمي الخطأ', 'raised here'), size: Math.min(9.5, rh * 0.45), color: '#ffd5da' });
    }
    var err = snap.error;
    LAB.viz.box(ctx, 20, h - 26, w - 40, 18, {
      fill: err ? 'rgba(60,20,24,.9)' : 'rgba(20,34,52,.9)',
      stroke: err ? 'rgba(239,100,114,.5)' : 'rgba(45,70,98,.8)', r: 5,
      label: err ? err.type + ': ' + err.message : api.t('التنفيذ شغّال', 'running'), size: 9.5, color: err ? '#ffb3bb' : '#7fe0c8'
    });
    if (m.depth) m.depth.set(frames.length);
    if (m.limit) m.limit.set(limit);
  }
});
