// المحطة 28 · عدّ المراجع: إمتى الكائن يختفي؟
// الفكرة: الكائن بيفضل في الكومة طول ما فيه مرجع بيشاور عليه، ولما المراجع تخلص بيتحرر.
// الرسم: كائن وعدّاد مراجع، وأسهم بتتشال واحدة واحدة.
LAB.def({
  num: 28, id: 'refcount', category: 'memory',
  title: { ar: 'عدّ المراجع: إمتى الكائن يتحرّر؟', en: 'Reference counting: when is an object freed?' },
  subtitle: { ar: 'عمر الكائن', en: 'object lifetime' },
  card: { ar: 'كل اسم بيزوّد العدّاد واحد. لما يوصل صفر، الذاكرة بتتحرّر.', en: 'Every name adds one to the count. When it reaches zero, the memory is freed.' },
  fact: {
    ar: 'بايثون بتحسب عدد المراجع لكل كائن. لما تربط اسم بكائن، العدّاد بيزيد؛ ولما الاسم يتغيّر أو الإطار يتشال، العدّاد بيقل. عند الصفر الكائن بيتحرّر فورًا. المشكلة: كائنان بيشاوروا على بعض بيفضلوا في الذاكرة حتى لو مفيش حد برّاهم، وده اللي جامع القمامة (garbage collector) بيتعامل معاه.',
    en: 'Python counts the references to every object. Binding a name raises the count; rebinding or dropping a frame lowers it. At zero the object is freed at once. The catch: two objects pointing at each other stay alive even when nothing outside reaches them, which is what the garbage collector handles.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ اللحظة اللي العدّاد بيوصل فيها صفر بعد last = None.',
    en: '<b>Try this:</b> watch the moment the count hits zero after last = None.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> عمر الكائن بيحدده عدد اللي بيشاوروا عليه، مش عدد مرات استخدامه.',
    en: '<b>Takeaway:</b> an object lives as long as something points at it, not as long as it is used.'
  },
  source: { label: 'CPython reference counting and the cyclic garbage collector', url: 'https://docs.python.org/3/library/gc.html' },
  ratio: 0.56,
  code: [
    'data = [1, 2, 3]   # refs = 1',
    'copy_name = data   # refs = 2',
    'print("refs", 2)',
    'copy_name = None   # refs = 1',
    'print("refs", 1)',
    'data = None        # refs = 0 → يتحرر',
    'print("freed")'
  ].join('\n'),
  metrics: [
    { key: 'refs', label: { ar: 'المراجع', en: 'references' } },
    { key: 'alive', label: { ar: 'الكائن حي', en: 'object alive' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var refs = 0;
    if (Array.isArray(g.data)) refs++;
    if (Array.isArray(g.copy_name) && g.copy_name === g.data) refs++;
    if (Array.isArray(g.copy_name) && g.copy_name !== g.data) refs++;
    var alive = refs > 0;
    LAB.viz.title(ctx, 12, 14, api.t('عدّاد المراجع على الكائن', 'the object reference count'), '#6f8199');
    // الكائن
    LAB.viz.box(ctx, w * 0.3, 56, w * 0.4, 64, {
      fill: alive ? 'rgba(74,210,192,.14)' : 'rgba(60,20,24,.5)',
      stroke: alive ? 'rgba(74,210,192,.6)' : 'rgba(239,100,114,.5)', r: 9,
      label: alive ? '[1, 2, 3]' : api.t('اتحرر', 'freed'), size: 15, color: alive ? '#bff3ea' : '#ff9aa4', mono: true, bold: true
    });
    // عدّاد
    LAB.viz.text(ctx, w / 2, 140, 'refs = ' + refs, { size: 16, color: alive ? '#7fe0c8' : '#ff9aa4', align: 'center', mono: true, bold: true });
    // الأسماء
    var names = [['data', g.data], ['copy_name', g.copy_name]];
    names.forEach(function (n, i) {
      var y = 170 + i * 40;
      var has = Array.isArray(n[1]);
      LAB.viz.box(ctx, 20, y, 110, 28, { fill: 'rgba(16,28,42,.92)', stroke: has ? 'rgba(247,178,63,.6)' : 'rgba(45,70,98,.8)', r: 5, label: n[0], size: 10.5, color: has ? '#ffd79a' : '#4c627d', mono: true });
      if (has) LAB.viz.arrow(ctx, 134, y + 14, w * 0.29, 88, { color: 'rgba(247,178,63,.7)' });
    });
    if (m.refs) m.refs.set(refs);
    if (m.alive) m.alive.set(alive ? api.t('أيوه', 'yes') : api.t('لأ', 'no'));
  }
});
