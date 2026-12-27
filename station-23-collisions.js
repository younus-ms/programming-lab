// المحطة 23 · التصادم: مفتاحان لنفس الخانة
// الفكرة: عدد الخانات أقل من عدد المفاتيح، فالتصادم حتمي، والحل سلسلة في كل خانة.
// الرسم: خانات، وكل خانة فيها سلسلة من العناصر اللي وقعت فيها.
LAB.def({
  num: 23, id: 'collisions', category: 'dicts',
  title: { ar: 'التصادم: مفتاحان في نفس الخانة', en: 'Collisions: two keys, one slot' },
  subtitle: { ar: 'السلاسل والبحث', en: 'chaining and lookup' },
  card: { ar: '٦ مفاتيح في ٥ خانات = تصادم أكيد. الحل إن كل خانة تشيل سلسلة.', en: 'Six keys in five slots guarantees a collision. The fix: each slot holds a chain.' },
  fact: {
    ar: 'التصادم مش خطأ، هو نتيجة حتمية لقصر عدد الخانات. الطريقة الشائعة: السلسلة (chaining)، كل خانة فيها قائمة من الأزواج، والبحث بيمشي على السلسلة ويقارن المفاتيح. لو السلاسل طالت، البحث بيرجع لـ O(n)، وده اللي بيحصل لو الدالة سيئة أو الجدول صغير.',
    en: 'A collision is not a bug; it is the inevitable result of having fewer slots than keys. The common fix is chaining: each slot holds a list of pairs, and a lookup walks that list comparing keys. If chains grow long, lookup falls back to O(n), which is what happens with a weak function or a small table.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف أي خانة فيها أكتر من اسم، دي اللي هتحتاج بحث أطول.',
    en: '<b>Try this:</b> find the slot holding more than one name, that is the one needing a longer search.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> جودة القاموس بتعتمد على توزيع الهاش. خانة مليانة = بحث أبطأ، والحل زيادة الخانات (المحطة الجاية).',
    en: '<b>Takeaway:</b> a dictionary is only as good as its hash spread. A crowded slot means slower lookup; the fix is more slots (next station).'
  },
  source: { label: 'Python docs, hash collisions and dict internals (chaining / open addressing)', url: 'https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented' },
  ratio: 0.6,
  code: [
    'names = ["Sara", "Ali", "Mona", "Omar", "Hana", "Yara"]',
    'size = 5',
    'buckets = [[], [], [], [], []]',
    'for name in names:',
    '    h = 0',
    '    for ch in name:',
    '        h = h + ord(ch)',
    '    slot = h % size',
    '    buckets[slot].append(name)',
    'print(buckets)'
  ].join('\n'),
  metrics: [
    { key: 'max', label: { ar: 'أطول سلسلة', en: 'longest chain' } },
    { key: 'coll', label: { ar: 'تصادمات', en: 'collisions' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var buckets = snap.globals.buckets;
    buckets = Array.isArray(buckets) ? buckets : [[], [], [], [], []];
    LAB.viz.title(ctx, 12, 14, api.t('خمس خانات: كل خانة وسلسلتها', 'five slots: each with its chain'), '#6f8199');
    var colW = (w - 40) / Math.max(1, buckets.length);
    var maxLen = 0, collisions = 0;
    buckets.forEach(function (b, i) {
      var x = 20 + i * colW;
      var len = Array.isArray(b) ? b.length : 0;
      maxLen = Math.max(maxLen, len);
      if (len > 1) collisions += len - 1;
      LAB.viz.box(ctx, x + 3, 30, colW - 8, 34, { fill: 'rgba(224,123,224,.14)', stroke: 'rgba(224,123,224,.55)', r: 6, label: api.t('خانة ', 'slot ') + i, size: 10, color: '#f2d6f2' });
      (b || []).forEach(function (nm, k) {
        var y = 74 + k * 34;
        var clash = k > 0;
        LAB.viz.box(ctx, x + 3, y, colW - 8, 28, {
          fill: clash ? 'rgba(239,100,114,.16)' : 'rgba(16,28,42,.92)',
          stroke: clash ? 'rgba(239,100,114,.65)' : 'rgba(45,70,98,.9)', r: 5,
          label: nm, size: 10.5, color: clash ? '#ffb3bb' : '#dbe8fb', mono: true
        });
        if (k > 0) LAB.viz.arrow(ctx, x + colW / 2 - 4, y - 6, x + colW / 2 - 4, y - 1, { color: 'rgba(239,100,114,.7)', head: 4 });
      });
    });
    LAB.viz.text(ctx, 20, h - 22, api.t('السلسلة الحمراء = تصادم: لازم مقارنة إضافية لكل عنصر', 'red links = collisions: one extra comparison per item'), { size: 10, color: '#ff9aa4' });
    if (m.max) m.max.set(maxLen);
    if (m.coll) m.coll.set(collisions);
  }
});
