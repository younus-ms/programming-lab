// المحطة 46 · حالة التسابق: تحديث ضايع
// الفكرة: مهمتان بتقرأ وتكتب على نفس المتغيّر، والترتيب بيخلي تحديث يضيع.
// الرسم: خطان زمنيان (A و B) والمتغيّر المشترك في النص.
LAB.def({
  num: 46, id: 'race-condition', category: 'concurrency',
  title: { ar: 'حالة التسابق: تحديث ضايع', en: 'A race condition: the lost update' },
  subtitle: { ar: 'قراءة ثم كتابة', en: 'read then write' },
  card: { ar: 'المهمتان قروا نفس القيمة قبل ما أي واحدة تكتب، فالتحديث التاني محا الأول.', en: 'Both tasks read the same value before either wrote, so the second update erased the first.' },
  fact: {
    ar: 'الزيادة مش عملية واحدة: قراءة، ثم جمع، ثم كتابة. لو مهمتين قرروا نفس القيمة قبل الكتابة، الاتنين هيكتبوا نفس النتيجة، وواحد منهم يضيع. الكود هنا بيمشي على جدول تبادل محدد (round-robin) عشان تشوف اللحظة بالظبط؛ في نظام حقيقي الجدول بيحدده نظام التشغيل وممكن يتغيّر كل مرة.',
    en: 'An increment is not one operation: read, add, write. If two tasks read the same value before either writes, both write the same result and one is lost. The code here follows a fixed round-robin schedule so you can see the exact moment; on a real system the operating system picks the schedule, and it can differ every run.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن النتيجة (1) بالمتوقع (2). الفرق ده هو التحديث الضايع.',
    en: '<b>Try this:</b> compare the result (1) with the expected 2. That gap is the lost update.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> أي «اقرأ ثم اكتب» على بيانات مشتركة محتاج حماية. الأمان مش في سرعة الكود.',
    en: '<b>Takeaway:</b> any read-then-write on shared data needs protection. Safety is not about speed.'
  },
  source: { label: 'Python threading docs, race conditions and the GIL caveat', url: 'https://docs.python.org/3/library/threading.html' },
  ratio: 0.6,
  code: [
    'counter = 0',
    'a_local = 0',
    'b_local = 0',
    'schedule = ["A:read", "B:read", "A:write", "B:write"]',
    'for step in schedule:',
    '    if step == "A:read":',
    '        a_local = counter',
    '    elif step == "B:read":',
    '        b_local = counter',
    '    elif step == "A:write":',
    '        counter = a_local + 1',
    '    elif step == "B:write":',
    '        counter = b_local + 1',
    'print(counter)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'العدّاد', en: 'counter' } },
    { key: 'expect', label: { ar: 'المتوقع', en: 'expected' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var schedule = g.schedule || [];
    LAB.viz.title(ctx, 12, 14, api.t('خطان زمنيان ومتغيّر مشترك', 'two timelines and one shared variable'), '#6f8199');
    // العدّاد
    LAB.viz.box(ctx, w * 0.36, 30, w * 0.28, 40, { fill: 'rgba(239,100,114,.12)', stroke: 'rgba(239,100,114,.5)', r: 7 });
    LAB.viz.text(ctx, w * 0.5, 44, api.t('counter', 'counter'), { size: 9, color: '#ff9aa4', align: 'center', mono: true });
    LAB.viz.text(ctx, w * 0.5, 60, String(g.counter == null ? 0 : g.counter), { size: 14, color: '#ffd5da', align: 'center', mono: true, bold: true });
    // الخطوط
    var rows = { A: [], B: [] };
    (schedule || []).forEach(function (s, i) {
      var who = s.split(':')[0], what = s.split(':')[1];
      rows[who].push({ i: i, what: what });
    });
    [['A', 0.16, '#4ad2c0'], ['B', 0.84, '#7c8cf8']].forEach(function (t) {
      var who = t[0], x = w * t[1], color = t[2];
      LAB.viz.text(ctx, x, 88, api.t('مهمة ', 'task ') + who, { size: 10, color: color, align: 'center', bold: true });
      (rows[who] || []).forEach(function (ev, k) {
        var y = 108 + k * 34;
        LAB.viz.box(ctx, x - 34, y, 68, 24, { fill: color + '22', stroke: color + '88', r: 5, label: ev.what === 'read' ? api.t('قراءة', 'read') : api.t('كتابة', 'write'), size: 9.5, color: color });
      });
      // سهم لتحت
      LAB.viz.arrow(ctx, x, 96, x, h - 60, { color: 'rgba(120,160,200,.3)', head: 4 });
    });
    // النتيجة
    var c = g.counter == null ? 0 : g.counter;
    LAB.viz.box(ctx, 20, h - 50, w - 40, 34, {
      fill: c < 2 ? 'rgba(60,20,24,.85)' : 'rgba(20,34,52,.9)',
      stroke: c < 2 ? 'rgba(239,100,114,.5)' : 'rgba(74,210,192,.45)', r: 6,
      label: api.t('النتيجة: ' + c + '   المتوقع: 2', 'result: ' + c + '   expected: 2') + (c < 2 ? api.t('  ← تحديث ضايع', '  ← lost update') : ''),
      size: 11, color: c < 2 ? '#ffb3bb' : '#bff3ea', mono: true
    });
    if (m.c) m.c.set(c);
    if (m.expect) m.expect.set(2);
  }
});
