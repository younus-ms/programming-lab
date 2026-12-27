// المحطة 26 · المكدّس والكومة: الأرقام هنا والأشياء هناك
// الفكرة: القيم البسيطة بتعيش جوه الإطار، والكائنات (قوائم) بتتعمل في الكومة والإطار بيشيل عنوانها.
// الرسم: عمودان · مكدّس الإطارات وكومة الكائنات، وسهم من الإطار للكائن.
LAB.def({
  num: 26, id: 'stack-heap', category: 'memory',
  title: { ar: 'المكدّس والكومة: مين ساكن فين؟', en: 'Stack and heap: who lives where?' },
  subtitle: { ar: 'القيمة والعنوان', en: 'value and address' },
  card: { ar: 'الرقم والنص بيتخزنوا جوه الإطار، والقائمة بتتعمل في الكومة والإطار بيشيل عنوانها.', en: 'Numbers and text sit inside the frame; a list is created in the heap and the frame holds its address.' },
  fact: {
    ar: 'الإطار في المكدّس بيتشال تلقائيًا لما الدالة ترجع، فمساحته محدودة وسريعة. الكائنات في الكومة بتعيش أطول من الدالة اللي أنشأتها، وعشان كده ممكن دالة ترجّع قائمة وتفضل موجودة. اللي بيوصلك للكائن هو عنوانه (مرجع)، والإطار مش شايل القائمة نفسها، شايل مكانها.',
    en: 'A stack frame is removed automatically when the function returns, so its space is limited and fast. Objects live in the heap and outlast the function that created them, which is why a function can return a list and it survives. What reaches the object is its address (a reference): the frame does not hold the list, it holds where the list is.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن numbers قيمتها في الإطار «عنوان»، والقيم نفسها في الكومة.',
    en: '<b>Try this:</b> notice numbers holds an address in the frame while the values themselves sit in the heap.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المكدّس سريع ومحدود، والكومة أبطأ ومرنة. الإسناد بينقل العنوان، مش الكائن.',
    en: '<b>Takeaway:</b> the stack is fast and bounded, the heap is slower and flexible. Assignment moves the address, not the object.'
  },
  source: { label: 'Python execution model, frames, locals and object references', url: 'https://docs.python.org/3/reference/executionmodel.html' },
  ratio: 0.62,
  code: [
    'def build():',
    '    count = 3',
    '    nums = [10, 20, 30]',
    '    total = count + len(nums)',
    '    print(total)',
    '    return nums',
    '',
    'result = build()',
    'print(result[1])'
  ].join('\n'),
  metrics: [
    { key: 'heap', label: { ar: 'كائنات الكومة', en: 'heap objects' } },
    { key: 'frames', label: { ar: 'إطارات', en: 'frames' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('مكدّس الاستدعاء (يسار) والكومة (يمين)', 'call stack (left) and heap (right)'), '#6f8199');
    var mid = w * 0.46;
    ctx.strokeStyle = 'rgba(45,70,98,.8)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(mid, 26); ctx.lineTo(mid, h - 20); ctx.stroke();
    ctx.setLineDash([]);
    LAB.viz.text(ctx, 20, 26, api.t('المكدّس', 'stack'), { size: 10, color: '#9aa7ff', bold: true });
    LAB.viz.text(ctx, mid + 14, 26, api.t('الكومة', 'heap'), { size: 10, color: '#7fe0c8', bold: true });
    // الإطارات
    var frames = snap.frames;
    frames.forEach(function (f, i) {
      var y = 40 + i * 62;
      LAB.viz.box(ctx, 20, y, mid - 34, 54, { fill: i === frames.length - 1 ? 'rgba(124,140,248,.14)' : 'rgba(16,28,42,.92)', stroke: 'rgba(70,90,130,.85)', r: 7 });
      LAB.viz.text(ctx, 30, y + 14, f.name, { size: 10.5, color: '#dbe8fb', mono: true, bold: true });
      var keys = Object.keys(f.vars).filter(function (k) { return k !== '__parent' && k !== 'self'; }).slice(0, 3);
      keys.forEach(function (k, j) {
        var v = f.vars[k];
        var isRef = v && typeof v === 'object';
        LAB.viz.text(ctx, 30, y + 30 + j * 13, k + ' = ' + (isRef ? '@heap' : window.ProgLab.repr(v)), { size: 9.5, color: isRef ? '#f7b23f' : '#8fa7c2', mono: true });
        if (isRef) LAB.viz.arrow(ctx, mid - 34, y + 30 + j * 13, mid + 10, y + 30 + j * 13, { color: 'rgba(247,178,63,.7)', head: 4, lw: 1.2 });
      });
    });
    // الكومة
    var objs = snap.heap.filter(function (o) { return o.kind === 'list' || o.kind === 'dict'; });
    objs.forEach(function (o, i) {
      var y = 52 + i * 34;
      var arr = Array.isArray(o.value) ? o.value : [];
      LAB.viz.box(ctx, mid + 14, y, w - mid - 34, 28, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 6 });
      LAB.viz.text(ctx, mid + 22, y + 14, '#' + o.id + '  ' + window.ProgLab.repr(arr).slice(0, 26), { size: 10, color: '#bff3ea', mono: true });
    });
    if (!objs.length) LAB.viz.text(ctx, mid + 20, 70, api.t('لسه مفيش كائنات', 'no objects yet'), { size: 10, color: '#4c627d' });
    if (m.heap) m.heap.set(objs.length);
    if (m.frames) m.frames.set(frames.length);
  }
});
