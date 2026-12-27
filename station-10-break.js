// المحطة 10 · break و continue
// الفكرة: continue بتتخطى الدورة الحالية، break بتوقف الحلقة كلها.
// الرسم: صف عناصر؛ اللي اتخطّى رمادي، اللي اتوقف عنده أحمر، واللي اتفحص أخضر.
LAB.def({
  num: 10, id: 'break-continue', category: 'loops',
  title: { ar: 'break و continue: تخطّي ولا وقوف؟', en: 'break and continue: skip, or stop?' },
  subtitle: { ar: 'التحكم في الحلقة', en: 'loop control' },
  card: { ar: 'continue بتتخطى دورة واحدة وتكمّل، break بتخرج من الحلقة خلاص.', en: 'continue skips one pass and carries on; break leaves the loop entirely.' },
  fact: {
    ar: 'continue معناها «متكملش الدورة دي، ارجع للشرط»، و break معناها «اقفل الحلقة وروح للسطر اللي بعدها». الفرق مهم عمليًا: في البحث، break بتوقف أول ما تلاقي الهدف (توفير وقت)، و continue بتتخطى عناصر مش مهمة (زي الأرقام الزوجية) وتكمّل الباقي.',
    en: 'continue means "abandon this pass, go back to the condition"; break means "close the loop and continue after it". The difference matters in practice: in a search, break stops at the first match (saving time), while continue skips irrelevant items (say even numbers) and carries on.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شيل break من الكود وأعد التشغيل، الحلقة هتكمّل لآخر القائمة.',
    en: '<b>Try this:</b> remove the break and reset, the loop will run to the end of the list.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> break للبحث اللي بيخلص بدري، continue للفلترة. استخدامهم بيقصّر الكود، بس بيخلي مسار التنفيذ أقل وضوحًا، فسيب تعليق يوضّح السبب.',
    en: '<b>Takeaway:</b> break for a search that finishes early, continue for filtering. Both shorten the code but make the path less obvious, so leave a comment saying why.'
  },
  source: { label: 'Python reference, break, continue and else on loops', url: 'https://docs.python.org/3/reference/compound_stmts.html#the-for-statement' },
  ratio: 0.52,
  code: [
    'numbers = [3, 8, 4, 7, 12, 5]',
    'found = None',
    'for n in numbers:',
    '    if n % 2 == 0:',
    '        continue        # اتخطّى الزوجي',
    '    if n > 6:',
    '        found = n',
    '        break           # وقف عند أول عدد فردي أكبر من 6',
    '    print("اتفحص:", n)',
    'print("النتيجة:", found)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'العنصر', en: 'item' } },
    { key: 'skipped', label: { ar: 'اتخطّى', en: 'skipped' } },
    { key: 'checked', label: { ar: 'اتفحص', en: 'checked' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var nums = snap.globals.numbers;
    nums = Array.isArray(nums) ? nums : [3, 8, 4, 7, 12, 5];
    var n = snap.globals.n;
    var found = snap.globals.found;
    LAB.viz.title(ctx, 12, 14, api.t('صف العناصر: أخضر = اتفحص، رمادي = اتخطّى، أحمر = وقف عنده', 'the row: green = checked, grey = skipped, red = stopped here'), '#6f8199');
    var cw = Math.min(62, (w - 40) / nums.length);
    var x0 = (w - cw * nums.length) / 2;
    var checked = [], skipped = [];
    snap.out.forEach(function (line) {
      var mm = /اتفحص: (\d+)/.exec(line);
      if (mm) checked.push(Number(mm[1]));
    });
    nums.forEach(function (v, i) {
      var x = x0 + i * cw;
      var isCur = (v === n);
      var isFound = (v === found);
      var isChecked = checked.indexOf(v) >= 0;
      var isSkipped = (v % 2 === 0) && (typeof n === 'number') && v <= n;
      var col = isFound ? '#ef6472' : isChecked ? '#5bd97a' : isSkipped ? '#6f8199' : '#40566f';
      LAB.viz.box(ctx, x + 2, 32, cw - 4, 46, {
        fill: isFound ? 'rgba(239,100,114,.22)' : isCur ? 'rgba(124,140,248,.22)' : 'rgba(16,28,42,.9)',
        stroke: isFound ? 'rgba(239,100,114,.85)' : isCur ? 'rgba(124,140,248,.8)' : 'rgba(40,62,86,.85)', r: 6
      });
      LAB.viz.text(ctx, x + cw / 2, 55, String(v), { size: 15, color: col, align: 'center', mono: true, bold: true });
      var tag = isFound ? api.t('وقف', 'stop') : isSkipped ? api.t('تخطّى', 'skip') : isChecked ? api.t('اتفحص', 'ok') : '';
      if (tag) LAB.viz.text(ctx, x + cw / 2, 90, tag, { size: 9, color: col, align: 'center' });
    });
    LAB.viz.box(ctx, 20, h - 46, w - 40, 30, {
      fill: 'rgba(20,34,52,.9)', stroke: 'rgba(45,70,98,.9)', r: 6,
      label: api.t('النتيجة: ', 'result: ') + (found == null ? 'None' : String(found)), size: 12, color: found == null ? '#6f8199' : '#ffb3bb', mono: true
    });
    if (m.n) m.n.set(typeof n === 'number' ? n : '·');
    if (m.skipped) m.skipped.set(snap.notes.filter(function (x) { return x.kind === 'except'; }).length + nums.filter(function (v) { return (v % 2 === 0) && typeof n === 'number' && v <= n; }).length);
    if (m.checked) m.checked.set(checked.length);
  }
});
