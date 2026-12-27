// المحطة 74 · الرسم البياني: BFS بالموجات
// الفكرة: البحث بالعرض بيمشي مستوى مستوى، فالوصول لأقرب عقدة بيبقى بأقل عدد خطوات.
// الرسم: رسم بياني حقيقي، والموجة بتنتشر من البداية.
LAB.def({
  num: 74, id: 'graph-bfs', category: 'trees',
  title: { ar: 'الرسم البياني: BFS بالموجات', en: 'A graph: BFS in waves' },
  subtitle: { ar: 'الطابور والمستويات', en: 'queue and levels' },
  card: { ar: 'BFS بيستخدم طابور: بيعالج كل الجيران، وبعدين جيران الجيران، مستوى ورا مستوى.', en: 'BFS uses a queue: handle all neighbours, then their neighbours,  one level at a time.' },
  fact: {
    ar: 'البحث بالعرض (BFS) بيمشي بمستويات، وعشان كده أول مرة يوصل لعقدة بتكون بأقل عدد حواف، وده أساس حساب أقصر مسار في رسم غير موزون. الأداة: طابور (FIFO)، وقائمة «اتزارت» عشان ماتلفّش في دايرة. الكود هنا بيعمل BFS فعلًا على قاموس جيران ويطبع ترتيب الزيارة.',
    en: 'Breadth-first search moves level by level, so the first time it reaches a node is by the fewest edges, the basis of shortest paths in an unweighted graph. The tools: a FIFO queue and a visited set so it does not loop. The code runs a real BFS over an adjacency dictionary and prints the visiting order.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف ترتيب الزيارة: كل مستوى بيخلص قبل اللي بعده.',
    en: '<b>Try this:</b> check the order: each level finishes before the next begins.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> BFS للأقصر في رسم غير موزون، و DFS للاستكشاف والمسارات، اختار حسب السؤال.',
    en: '<b>Takeaway:</b> BFS for shortest in an unweighted graph, DFS for exploration and paths, pick by the question.'
  },
  source: { label: 'Breadth-first search, queue, levels, shortest paths', url: 'https://en.wikipedia.org/wiki/Breadth-first_search' },
  ratio: 0.62,
  code: [
    'graph = {',
    '    "A": ["B", "C"],',
    '    "B": ["A", "D"],',
    '    "C": ["A", "E"],',
    '    "D": ["B", "F"],',
    '    "E": ["C", "F"],',
    '    "F": ["D", "E"]',
    '}',
    'start = "A"',
    'queue = [start]',
    'seen = {start: 0}',
    'order = []',
    'while len(queue) > 0:',
    '    node = queue[0]',
    '    queue.remove(node)',
    '    order.append(node)',
    '    for nxt in graph[node]:',
    '        if nxt not in seen:',
    '            seen[nxt] = seen[node] + 1',
    '            queue.append(nxt)',
    'print(order, seen)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'عقد مزارة', en: 'visited' } },
    { key: 'd', label: { ar: 'أقصى مسافة', en: 'max distance' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var graph = snap.globals.graph;
    var seen = snap.globals.seen;
    var order = snap.globals.order || [];
    LAB.viz.title(ctx, 12, 14, api.t('الرسم: العقد المزارة مضيئة', 'the graph: visited nodes are lit'), '#6f8199');
    var names = ['A', 'B', 'C', 'D', 'E', 'F'];
    var pos = {
      A: [0.5, 0.16], B: [0.24, 0.44], C: [0.76, 0.44],
      D: [0.12, 0.78], E: [0.88, 0.78], F: [0.5, 0.86]
    };
    // الحواف
    var drawn = {};
    names.forEach(function (a) {
      var nb = graph && graph.get ? graph.get(a) : null;
      if (!nb) return;
      nb.forEach(function (b) {
        var key = [a, b].sort().join('-');
        if (drawn[key]) return;
        drawn[key] = 1;
        var p1 = pos[a], p2 = pos[b];
        if (!p1 || !p2) return;
        ctx.strokeStyle = 'rgba(100,130,165,.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p1[0] * w, 30 + p1[1] * (h - 80));
        ctx.lineTo(p2[0] * w, 30 + p2[1] * (h - 80));
        ctx.stroke();
      });
    });
    names.forEach(function (n) {
      var p = pos[n];
      var d = seen && seen.get ? seen.get(n) : null;
      var visited = (d !== undefined && d !== null) && order.indexOf(n) >= 0;
      var x = p[0] * w, y = 30 + p[1] * (h - 80);
      LAB.viz.box(ctx, x - 18, y - 16, 36, 32, {
        fill: visited ? 'rgba(121,192,255,.28)' : 'rgba(16,28,42,.92)',
        stroke: visited ? 'rgba(121,192,255,.8)' : 'rgba(45,70,98,.85)', r: 16,
        label: n, size: 11, color: visited ? '#dbefff' : '#4c627d', mono: true
      });
      if (visited && typeof d === 'number') {
        LAB.viz.text(ctx, x, y + 28, api.t('مسافة ', 'dist ') + d, { size: 8.5, color: '#79c0ff', align: 'center', mono: true });
      }
    });
    LAB.viz.box(ctx, 20, h - 26, w - 40, 20, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 4, label: api.t('ترتيب BFS: ', 'BFS order: ') + order.join(' → '), size: 9.5, color: '#bff3ea', mono: true });
    var maxD = 0;
    if (seen && seen.forEach) seen.forEach(function (v) { if (typeof v === 'number') maxD = Math.max(maxD, v); });
    if (m.n) m.n.set(order.length);
    if (m.d) m.d.set(maxD);
  }
});
