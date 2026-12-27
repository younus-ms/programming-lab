// المحطة 75 · DFS: النزول في العمق واكتشاف الدوائر
// الفكرة: DFS بينزل لأبعد نقطة قبل ما يرجع، والعلامات بتمنع الدوران في دايرة.
// الرسم: الرسم البياني مع حالة كل عقدة (أبيض/رمادي/أسود).
LAB.def({
  num: 75, id: 'graph-dfs', category: 'trees',
  title: { ar: 'DFS: النزول في العمق وكشف الدوائر', en: 'DFS: go deep, and detect cycles' },
  subtitle: { ar: 'العلامات الثلاث', en: 'three colours' },
  card: { ar: 'لو وصلت لعقدة «شغّالة» يعني لقيت دايرة، ده أساس كشف الاعتماديات الدائرية.', en: 'Reaching a node that is still in progress means a cycle,  the basis of circular-dependency detection.' },
  fact: {
    ar: 'البحث بالعمق (DFS) بينزل في أول فرع لحد آخره ثم يرجع. العلامات الثلاث: أبيض (لم يُزر)، رمادي (شغّال في المكدّس)، أسود (خلص). لو لقيت حافة لعقدة رمادية، فيه دايرة، وده بالظبط اللي بيكشف اعتماديات دائرية في الحزم والمهام.',
    en: 'Depth-first search follows one branch to its end, then backtracks. Three colours: white (unvisited), grey (on the stack), black (finished). An edge to a grey node means a cycle, exactly what detects circular dependencies in packages and tasks.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> أضف حافة من F لـ A في الكود وشوف «دايرة» بتظهر.',
    en: '<b>Try this:</b> add an edge from F to A and watch the cycle appear.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> DFS مش بس زيارة: العلامات المؤقتة هي اللي بتكشف الدوائر.',
    en: '<b>Takeaway:</b> DFS is not just visiting: the temporary marks are what reveal cycles.'
  },
  source: { label: 'Depth-first search, colours and cycle detection', url: 'https://en.wikipedia.org/wiki/Depth-first_search' },
  ratio: 0.6,
  code: [
    'graph = {"A": ["B"], "B": ["C"], "C": ["A"]}',
    'color = {}',
    'cycle = False',
    '',
    'def visit(node):',
    '    color[node] = "grey"',
    '    for nxt in graph[node]:',
    '        if color.get(nxt, "white") == "grey":',
    '            cycle = True',
    '        elif color.get(nxt, "white") == "white":',
    '            visit(nxt)',
    '    color[node] = "black"',
    '    return 0',
    '',
    'visit("A")',
    'print(cycle, color)'
  ].join('\n'),
  metrics: [
    { key: 'cycle', label: { ar: 'فيه دايرة', en: 'cycle' } },
    { key: 'n', label: { ar: 'عقد', en: 'nodes' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var graph = snap.globals.graph;
    var color = snap.globals.color;
    var cycle = snap.globals.cycle === true;
    LAB.viz.title(ctx, 12, 14, api.t('حالة العقد: أبيض · رمادي · أسود', 'node state: white · grey · black'), '#6f8199');
    var names = ['A', 'B', 'C'];
    var pos = { A: [0.28, 0.42], B: [0.5, 0.2], C: [0.72, 0.42] };
    // الحواف
    names.forEach(function (a) {
      var nb = graph && graph.get ? graph.get(a) : null;
      if (!nb) return;
      nb.forEach(function (b) {
        var p1 = pos[a], p2 = pos[b];
        if (!p1 || !p2) return;
        LAB.viz.arrow(ctx, p1[0] * w, 30 + p1[1] * (h - 90), p2[0] * w, 30 + p2[1] * (h - 90), { color: 'rgba(120,160,200,.5)', head: 5 });
      });
    });
    names.forEach(function (n) {
      var c = color && color.get ? color.get(n) : null;
      var fill = c === 'grey' ? 'rgba(247,178,63,.28)' : c === 'black' ? 'rgba(45,60,80,.95)' : 'rgba(16,28,42,.92)';
      var stroke = c === 'grey' ? 'rgba(247,178,63,.85)' : c === 'black' ? 'rgba(120,150,180,.6)' : 'rgba(45,70,98,.85)';
      var p = pos[n];
      LAB.viz.box(ctx, p[0] * w - 18, 30 + p[1] * (h - 90) - 16, 36, 32, { fill: fill, stroke: stroke, r: 16, label: n, size: 11, color: c ? '#e7eefb' : '#4c627d', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 46, w - 40, 28, {
      fill: cycle ? 'rgba(60,20,24,.85)' : 'rgba(20,34,52,.92)',
      stroke: cycle ? 'rgba(239,100,114,.55)' : 'rgba(45,70,98,.9)', r: 6,
      label: cycle ? api.t('فيه دايرة: حافة راجعة لعقدة رمادية', 'cycle found: an edge back to a grey node') : api.t('مفيش دايرة', 'no cycle'),
      size: 10.5, color: cycle ? '#ffb3bb' : '#a9bad2'
    });
    if (m.cycle) m.cycle.set(cycle ? api.t('أيوه', 'yes') : api.t('لأ', 'no'));
    if (m.n) m.n.set(color && color.size ? color.size : 0);
  }
});
