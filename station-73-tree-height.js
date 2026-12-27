// المحطة 73 · ارتفاع الشجرة والتوازن
// الفكرة: الارتفاع = أطول مسار من الجذر لورقة، والتوازن بيحدد سرعة كل العمليات.
// الرسم: شجرة وعمود يوضّح الارتفاع، وتحذير لو مالت.
LAB.def({
  num: 73, id: 'tree-height', category: 'trees',
  title: { ar: 'ارتفاع الشجرة والتوازن', en: 'Tree height and balance' },
  subtitle: { ar: 'أطول مسار', en: 'the longest path' },
  card: { ar: 'شجرة فيها ٧ عقد ممكن يكون ارتفاعها ٣ أو ٧، والفرق في السرعة هائل.', en: 'A seven-node tree can be three levels deep or seven,  an enormous difference in speed.' },
  fact: {
    ar: 'الارتفاع هو أطول مسار من الجذر لورقة، وكل العمليات (بحث، إدراج، حذف) تكلفتها بارتفاع الشجرة. الشجرة المتوازنة ارتفاعها ≈ log n، والمائلة ارتفاعها n. عشان كده فيه أشجار بتعيد تنظيم نفسها تلقائيًا (AVL والأحمر-الأسود) للحفاظ على الارتفاع صغير.',
    en: 'Height is the longest path from root to leaf, and every operation (search, insert, delete) costs the height. A balanced tree is ≈ log n tall; a skewed one is n. That is why self-balancing trees (AVL, red-black) re-organise themselves to keep the height small.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر قائمة الإدخال لـ [1,2,3,4,5,6,7] وشوف الارتفاع بيقفز.',
    en: '<b>Try this:</b> change the input to [1,2,3,4,5,6,7] and watch the height jump.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الشجرة من غير توازن = قائمة متخفية. اسأل عن الارتفاع قبل ما تختار البنية.',
    en: '<b>Takeaway:</b> an unbalanced tree is a list in disguise. Ask about height before choosing the structure.'
  },
  source: { label: 'Tree height and self-balancing trees (AVL, red-black)', url: 'https://en.wikipedia.org/wiki/AVL_tree' },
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
    'def height(node):',
    '    if node == None:',
    '        return 0',
    '    l = height(node.left)',
    '    r = height(node.right)',
    '    if l > r:',
    '        return l + 1',
    '    return r + 1',
    '',
    'root = None',
    'for v in [4, 2, 6, 1, 3, 5, 7]:',
    '    root = insert(root, v)',
    'print(height(root))'
  ].join('\n'),
  metrics: [
    { key: 'h', label: { ar: 'الارتفاع', en: 'height' } },
    { key: 'n', label: { ar: 'عقد', en: 'nodes' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var root = snap.globals.root;
    var nodes = 0;
    LAB.viz.title(ctx, 12, 14, api.t('الشجرة وارتفاعها', 'the tree and its height'), '#6f8199');
    function walk(node, x, y, spread) {
      if (!node || !node.__inst) return 0;
      LAB.viz.arrow(ctx, x, y, x - spread / 2, y + 46, { color: 'rgba(90,120,150,.4)', head: 4 });
      LAB.viz.arrow(ctx, x, y, x + spread / 2, y + 46, { color: 'rgba(90,120,150,.4)', head: 4 });
      walk(node.fields.left, x - spread / 2, y + 46, spread / 2.1);
      walk(node.fields.right, x + spread / 2, y + 46, spread / 2.1);
      LAB.viz.box(ctx, x - 15, y - 14, 30, 28, { fill: 'rgba(121,192,255,.14)', stroke: 'rgba(121,192,255,.5)', r: 6, label: String(node.fields.value), size: 10.5, color: '#cfe6ff', mono: true });
      nodes++;
      return 0;
    }
    if (root && root.__inst) walk(root, w / 2, 40, Math.min(w * 0.4, 200));
    var hgt = snap.globals.height ? (snap.globals.height.__inst ? 0 : snap.globals.height) : 0;
    // عمود الارتفاع على اليمين
    LAB.viz.text(ctx, w - 40, 40, api.t('الارتفاع', 'height'), { size: 9, color: '#6f8199', align: 'center' });
    for (var i = 0; i < (typeof hgt === 'number' ? hgt : 0); i++) {
      LAB.viz.box(ctx, w - 56, 52 + i * 22, 32, 18, { fill: 'rgba(247,178,63,.16)', stroke: 'rgba(247,178,63,.5)', r: 3, label: String(i + 1), size: 8.5, color: '#ffd79a', mono: true });
    }
    LAB.viz.box(ctx, 20, h - 44, w - 40, 26, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5,
      label: api.t('ارتفاع ', 'height ') + (typeof hgt === 'number' ? hgt : '·') + api.t(' لعقد ', ' for ') + nodes + api.t(' عقدة، المتوازن ≈ log₂n', ' nodes,  balanced ≈ log₂n'),
      size: 10.5, color: '#a9bad2', mono: true
    });
    if (m.h) m.h.set(typeof hgt === 'number' ? hgt : '·');
    if (m.n) m.n.set(nodes);
  }
});
