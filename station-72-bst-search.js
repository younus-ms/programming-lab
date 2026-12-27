// المحطة 72 · شجرة البحث: كل مقارنة بتستبعد نص الشجرة
// الفكرة: البحث بينزل فرع واحد بس، فعدد الخطوات = عمق الشجرة.
// الرسم: مسار البحث مضيء من الجذر للعقدة الهدف.
LAB.def({
  num: 72, id: 'bst-search', category: 'trees',
  title: { ar: 'شجرة البحث: نص الشجرة بيتبعد كل خطوة', en: 'A search tree: half the tree leaves each step' },
  subtitle: { ar: 'المسار والقيد', en: 'the path and the invariant' },
  card: { ar: 'أصغر؟ شمال. أكبر؟ يمين. كل قرار بيلغي نص الشجرة المتبقية.', en: 'Smaller? left. Larger? right. Each decision drops half of what remains.' },
  fact: {
    ar: 'شجرة البحث الثنائية بتحفظ شرط: كل ما هو أصغر من العقدة على شمالها، وكل ما هو أكبر على يمينها. البحث بيمشي فرع واحد، فالمقارنات = عمق الشجرة ≈ log n لو الشجرة متوازنة. لكن لو أدخلت قيم مرتبة، الشجرة بتتحول لسلسلة والعمق يبقى n، وده أخطر عيب فيها.',
    en: 'A binary search tree keeps an invariant: everything smaller than a node is on its left, everything larger on its right. A search follows one branch, so comparisons equal the tree depth ≈ log n when balanced. Insert sorted values and the tree degenerates into a chain with depth n, its most dangerous flaw.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف عدد الخطوات للوصول لـ 6، وقارنه بعدد العقد.',
    en: '<b>Try this:</b> count the steps to reach 6 and compare with the number of nodes.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الشجرة السريعة هي المتوازنة. الشجرة المائلة سلسلة بثوب شجرة.',
    en: '<b>Takeaway:</b> a fast tree is a balanced tree. A skewed tree is a linked list in disguise.'
  },
  source: { label: 'Binary search tree, search cost and degenerate cases', url: 'https://en.wikipedia.org/wiki/Binary_search_tree' },
  ratio: 0.6,
  code: [
    'class Node:',
    '    def __init__(self, value):',
    '        self.value = value',
    '        self.left = None',
    '        self.right = None',
    '',
    'def insert(root, v):',
    '    if root == None:',
    '        return Node(v)',
    '    if v < root.value:',
    '        root.left = insert(root.left, v)',
    '    else:',
    '        root.right = insert(root.right, v)',
    '    return root',
    '',
    'root = None',
    'for v in [8, 3, 10, 1, 6, 14, 4, 7]:',
    '    root = insert(root, v)',
    '',
    'steps = 0',
    'node = root',
    'target = 7',
    'while node != None:',
    '    steps = steps + 1',
    '    if target == node.value:',
    '        break',
    '    if target < node.value:',
    '        node = node.left',
    '    else:',
    '        node = node.right',
    'print(steps)'
  ].join('\n'),
  metrics: [
    { key: 'steps', label: { ar: 'خطوات البحث', en: 'search steps' } },
    { key: 'nodes', label: { ar: 'عقد', en: 'nodes' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var root = snap.globals.root;
    var target = snap.globals.target;
    LAB.viz.title(ctx, 12, 14, api.t('مسار البحث: فرع واحد بس', 'the search path: one branch only'), '#6f8199');
    var nodes = 0;
    function walk(node, x, y, spread, path) {
      if (!node || !node.__inst) return 0;
      var v = node.fields.value;
      var onPath = path.indexOf(v) >= 0;
      LAB.viz.arrow(ctx, x, y, x - spread / 2, y + 48, { color: onPath ? 'rgba(247,178,63,.65)' : 'rgba(80,110,140,.3)', head: 4 });
      LAB.viz.arrow(ctx, x, y, x + spread / 2, y + 48, { color: onPath ? 'rgba(247,178,63,.65)' : 'rgba(80,110,140,.3)', head: 4 });
      walk(node.fields.left, x - spread / 2, y + 48, spread / 2.1, path);
      walk(node.fields.right, x + spread / 2, y + 48, spread / 2.1, path);
      var isTarget = (v === target);
      LAB.viz.box(ctx, x - 16, y - 15, 32, 30, {
        fill: isTarget ? 'rgba(247,178,63,.35)' : onPath ? 'rgba(247,178,63,.14)' : 'rgba(121,192,255,.12)',
        stroke: isTarget ? 'rgba(247,178,63,.9)' : 'rgba(121,192,255,.5)', r: 6,
        label: String(v), size: 11, color: isTarget ? '#ffd79a' : '#cfe6ff', mono: true
      });
      nodes++;
      return 0;
    }
    // مسار البحث: نحسبه من الأرقام الفعلية
    var path = [];
    var node = root;
    var guard = 0;
    while (node && node.__inst && guard++ < 20) {
      path.push(node.fields.value);
      if (node.fields.value === target) break;
      node = (target < node.fields.value) ? node.fields.left : node.fields.right;
    }
    if (root && root.__inst) walk(root, w / 2, 44, Math.min(w * 0.42, 230), path);
    LAB.viz.box(ctx, 20, h - 46, w - 40, 28, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(247,178,63,.35)', r: 6, label: api.t('المسار: ', 'path: ') + path.join(' → ') + api.t('  (' + path.length + ' خطوة)', '  (' + path.length + ' steps)'), size: 10.5, color: '#ffd79a', mono: true });
    if (m.steps) m.steps.set(snap.globals.steps || 0);
    if (m.nodes) m.nodes.set(nodes);
  }
});
