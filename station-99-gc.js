// المحطة 99 · جمع القمامة: تعليم وكنس
// الفكرة: نعلّم كل كائن ممكن نوصل له من الجذور، وأي كائن مش متعلّم بيتكنس.
// الرسم: كائنات بأسهم، المتعلّم منها أخضر والباقي رمادي بيتشال.
LAB.def({
  num: 99, id: 'mark-sweep', category: 'mixed',
  title: { ar: 'جمع القمامة: علّم وامسح', en: 'Garbage collection: mark and sweep' },
  subtitle: { ar: 'إيه اللي لسه مستخدم', en: 'what is still reachable' },
  card: { ar: 'الجذور بتعلّم اللي بيوصّل له، والباقي بيتكنس، حتى لو الكائنات بتشاور على بعض في دايرة.', en: 'Roots mark what they can reach; the rest is swept,  even if objects point at each other in a cycle.' },
  fact: {
    ar: 'الجمع التلقائي بيمشي على مرحلتين: تعليم كل كائن بيوصل له من الجذور (المتغيرات العامة والمحلية)، وبعدين كنس الباقي. الكائنات اللي بتشاور على بعض في دايرة ومحدش بيوصّل لها بتتكنس، وده اللي بيخلي الطريقة دي أقوى من عدّ المراجع.',
    en: 'Automatic collection runs in two phases: mark every object reachable from the roots (globals and locals), then sweep the rest. Objects that point at each other in a cycle but are unreachable get collected, which is why this beats reference counting.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر root لـ 1 وشوف كام كائن فضل حي.',
    en: '<b>Try this:</b> change root to 1 and see how many objects stay alive.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> «مستخدم» معناها «ممكن نوصل له من الجذور»، مش «فيه حاجة بتشاور عليه».',
    en: '<b>Takeaway:</b> "in use" means "reachable from a root", not "something points at it".'
  },
  source: { label: 'Tracing garbage collection, mark and sweep', url: 'https://en.wikipedia.org/wiki/Tracing_garbage_collection' },
  ratio: 0.58,
  code: [
    'names = ["a", "b", "c", "d"]',
    'nexts = [1, 2, -1, 1]',
    'root = 0',
    'marked = [False, False, False, False]',
    '',
    'def mark(i):',
    '    if i == -1:',
    '        return',
    '    if marked[i]:',
    '        return',
    '    marked[i] = True',
    '    mark(nexts[i])',
    '',
    'mark(root)',
    'alive = 0',
    'for i in range(len(names)):',
    '    if marked[i]:',
    '        alive = alive + 1',
    'print(alive)'
  ].join('\n'),
  metrics: [
    { key: 'alive', label: { ar: 'حي', en: 'alive' } },
    { key: 'swept', label: { ar: 'اتكنس', en: 'swept' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var names = snap.globals.names || ['a', 'b', 'c', 'd'];
    var nexts = snap.globals.nexts || [1, 2, -1, 1];
    var marked = snap.globals.marked || [false, false, false, false];
    var root = snap.globals.root === undefined ? 0 : snap.globals.root;
    LAB.viz.title(ctx, 12, 14, api.t('الجذور بتعلّم، والباقي بيتكنس', 'roots mark, the rest is swept'), '#6f8199');
    var bw = 76, gap = 26, total = names.length * bw + (names.length - 1) * gap;
    var x0 = (w - total) / 2, y = 70;
    for (var i = 0; i < names.length; i++) {
      var x = x0 + i * (bw + gap);
      var alive = !!marked[i];
      LAB.viz.box(ctx, x, y, bw, 52, {
        fill: alive ? 'rgba(91,217,122,.16)' : 'rgba(40,40,48,.7)',
        stroke: alive ? 'rgba(91,217,122,.65)' : 'rgba(120,120,130,.45)', r: 7,
        label: names[i], labelY: y + 19, size: 13, color: alive ? '#b8f0c5' : '#8b8b96', mono: true
      });
      if (i === root) {
        LAB.viz.text(ctx, x + bw / 2, y - 12, api.t('جذر', 'root'), { size: 9, color: '#7c8cf8', align: 'center', bold: true });
        LAB.viz.line(ctx, x + bw / 2, y - 8, x + bw / 2, y, 'rgba(124,140,248,.8)', 1.5);
      }
      var n = nexts[i];
      if (n >= 0) {
        var nx = x0 + n * (bw + gap);
        var col = alive ? 'rgba(91,217,122,.7)' : 'rgba(120,120,130,.4)';
        var y1 = y + 52, y2 = y1 + 22;
        LAB.viz.line(ctx, x + bw / 2, y1, x + bw / 2, y2, col, 1.4);
        LAB.viz.line(ctx, x + bw / 2, y2, nx + bw / 2, y2, col, 1.4);
        LAB.viz.line(ctx, nx + bw / 2, y2, nx + bw / 2, y1, col, 1.4);

      } else {

      }
      if (!alive) {
        LAB.viz.text(ctx, x + bw / 2, y + 37, api.t('كنس', 'swept'), { size: 9, color: '#ff9aa5', align: 'center' });
      }
    }
    var aliveCount = marked.filter(Boolean).length;
    LAB.viz.box(ctx, 20, h - 66, w - 40, 34, {
      fill: 'rgba(16,34,30,.85)', stroke: 'rgba(91,217,122,.4)', r: 6,
      label: api.t('حي: ', 'alive: ') + aliveCount + '   ·   ' + api.t('اتكنس: ', 'swept: ') + (names.length - aliveCount),
      size: 11, color: '#b8f0c5'
    });
    LAB.viz.text(ctx, 20, h - 18, api.t('الكائن d بيشاور على b، ومحدش بيوصّل له، بيتكنس.', 'object d points at b and nothing reaches it,  swept.'), { size: 10, color: '#6f8199' });
    if (m.alive) m.alive.set(aliveCount);
    if (m.swept) m.swept.set(names.length - aliveCount);
  }
});
