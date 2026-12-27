// المحطة 71 · الشجرة الثنائية: عقدة وفروع
// الفكرة: كل عقدة فيها قيمة وفرعان؛ والمرور (traversal) هو ترتيب زيارة العقد.
// الرسم: شجرة حقيقية مرسومة من الكائنات، والترتيب بيظهر تحت.
LAB.def({
  num: 71, id: 'binary-tree', category: 'trees',
  title: { ar: 'الشجرة الثنائية: عقدة وفروع', en: 'A binary tree: a node and two branches' },
  subtitle: { ar: 'البناء والمرور', en: 'building and traversing' },
  card: { ar: 'كل عقدة فيها قيمة وفرعان. المرور بيمشي بترتيب محدد: شمال، العقدة، يمين.', en: 'Each node holds a value and two branches. Traversal visits in a fixed order: left, node, right.' },
  fact: {
    ar: 'الشجرة بنية هرمية: عقدة الجذر، وكل عقدة ليها أبناء. المرور بالترتيب (in-order) على شجرة بحث بيعطي القيم مرتبة. الكود هنا بيبني شجرة بكائنات ويطبع ترتيب الزيارة الفعلي، مش ترتيب مكتوب مقدمًا.',
    en: 'A tree is a hierarchy: a root node, and each node has children. In-order traversal of a search tree yields sorted values. The code builds a tree of objects and prints the real visiting order, not a hard-coded sequence.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر القيم في build وشوف الترتيب بيتغيّر معاها.',
    en: '<b>Try this:</b> change the values in build and watch the order change with them.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الشجرة بتخلّي البحث والترتيب أسرع لأنها بتستبعد نص الاحتمالات في كل خطوة.',
    en: '<b>Takeaway:</b> a tree speeds up search and ordering because each step discards half the possibilities.'
  },
  source: { label: 'Binary tree traversals (in-order, pre-order, post-order)', url: 'https://en.wikipedia.org/wiki/Tree_traversal' },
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
    'for v in [8, 3, 10, 1, 6, 14]:',
    '    root = insert(root, v)',
    '',
    'order = []',
    'def walk(node):',
    '    if node == None:',
    '        return 0',
    '    walk(node.left)',
    '    order.append(node.value)',
    '    walk(node.right)',
    '    return 0',
    'walk(root)',
    'print(order)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'عقد', en: 'nodes' } },
    { key: 'd', label: { ar: 'عمق', en: 'depth' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var root = snap.globals.root;
    var order = snap.globals.order || [];
    LAB.viz.title(ctx, 12, 14, api.t('الشجرة: العقد والفروع', 'the tree: nodes and branches'), '#6f8199');
    var count = 0;
    function pos(node, x, y, spread, depth) {
      if (!node || !node.__inst) return 0;
      var v = node.fields.value;
      LAB.viz.arrow(ctx, x, y, x - spread / 2, y + 46, { color: 'rgba(90,120,150,.45)', head: 4 });
      LAB.viz.arrow(ctx, x, y, x + spread / 2, y + 46, { color: 'rgba(90,120,150,.45)', head: 4 });
      pos(node.fields.left, x - spread / 2, y + 46, spread / 2.1, depth + 1);
      pos(node.fields.right, x + spread / 2, y + 46, spread / 2.1, depth + 1);
      LAB.viz.box(ctx, x - 16, y - 15, 32, 30, { fill: 'rgba(121,192,255,.16)', stroke: 'rgba(121,192,255,.6)', r: 6, label: String(v), size: 11, color: '#cfe6ff', mono: true });
      count++;
      return 0;
    }
    if (root && root.__inst) pos(root, w / 2, 44, Math.min(w * 0.42, 220), 0);
    else LAB.viz.text(ctx, w / 2, h / 2, api.t('بتتبني…', 'building…'), { size: 11, color: '#4c627d', align: 'center' });
    // ترتيب الزيارة
    LAB.viz.box(ctx, 20, h - 50, w - 40, 32, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(74,210,192,.4)', r: 6 });
    LAB.viz.text(ctx, 30, h - 34, api.t('ترتيب المرور: ', 'in-order: ') + order.join(' → '), { size: 11, color: '#bff3ea', mono: true });
    if (m.n) m.n.set(count);
    if (m.d) m.d.set(snap.maxDepth || 0);
  }
});
