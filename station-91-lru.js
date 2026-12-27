// المحطة 91 · كاش LRU: الأقل استخدامًا بيخرج
// الفكرة: قاموس للقيم + ترتيب للاستخدام، فلما الكاش يتملي بنطرد الأقدم استخدامًا.
// الرسم: خانات الكاش بترتيب الاستخدام، والطرد بيحصل على الطرف.
LAB.def({
  num: 91, id: 'lru-cache', category: 'mixed',
  title: { ar: 'كاش LRU: الأقل استخدامًا بيخرج', en: 'An LRU cache: the least recently used leaves' },
  subtitle: { ar: 'قاموس + ترتيب', en: 'dictionary plus order' },
  card: { ar: 'الكاش محدود السعة؛ لما يتملي، العنصر الأقل استخدامًا بيخرج عشان الجديد يدخل.', en: 'A cache has limited capacity; when full, the least recently used entry leaves to make room.' },
  fact: {
    ar: 'كاش LRU بيحتاج حاجتين: قاموس للوصول السريع (O(1))، وترتيب للاستخدام عشان تعرف مين يخرج. الكود هنا بيستخدم قاموس للقيم وقائمة للترتيب: كل قراءة بتحرّك المفتاح لآخر القائمة، والطرد من أولها. ده نفس اللي بتعمله مكتبات الكاش الحقيقية (بقائمة مترابطة بدل القائمة العادية).',
    en: 'An LRU cache needs two things: a dictionary for O(1) access and an order of use so you know who leaves. The code uses a dict for values and a list for order: every read moves the key to the end, and eviction takes from the front. Real cache libraries do the same with a linked list instead of a plain list.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف مين اطرد بعد ما الكاش اتملي، الأقل استخدامًا مش الأقدم إدخالًا.',
    en: '<b>Try this:</b> see who is evicted once the cache fills, the least recently used, not the oldest entry.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الكاش مش مجرد قاموس: سياسة الطرد هي اللي بتحدد فايدته.',
    en: '<b>Takeaway:</b> a cache is not just a dictionary: the eviction policy decides its value.'
  },
  source: { label: 'LRU cache, dictionary plus recency order', url: 'https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU' },
  ratio: 0.56,
  code: [
    'capacity = 3',
    'store = {}',
    'order = []',
    'evicted = []',
    '',
    'def put(key, value):',
    '    if key in store:',
    '        order.remove(key)',
    '    elif len(order) >= capacity:',
    '        old = order[0]',
    '        order.remove(old)',
    '        store.pop(old)',
    '        evicted.append(old)',
    '    store[key] = value',
    '    order.append(key)',
    '    return 0',
    '',
    'def get(key):',
    '    if key not in store:',
    '        return None',
    '    order.remove(key)',
    '    order.append(key)',
    '    return store[key]',
    '',
    'put("a", 1)',
    'put("b", 2)',
    'put("c", 3)',
    'x = get("a")',
    'put("d", 4)',
    'print(order, evicted, x)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'في الكاش', en: 'in cache' } },
    { key: 'e', label: { ar: 'مطرود', en: 'evicted' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var order = snap.globals.order || [];
    var evicted = snap.globals.evicted || [];
    var cap = snap.globals.capacity || 3;
    LAB.viz.title(ctx, 12, 14, api.t('ترتيب الاستخدام: الأحدث على اليمين', 'use order: most recent on the right'), '#6f8199');
    var cw = Math.min(84, (w - 80) / Math.max(1, cap));
    var x0 = (w - cw * cap) / 2;
    for (var i = 0; i < cap; i++) {
      var k = order[i];
      LAB.viz.box(ctx, x0 + i * cw + 3, 44, cw - 6, 52, {
        fill: k ? 'rgba(163,182,208,.16)' : 'rgba(16,28,42,.9)',
        stroke: k ? 'rgba(163,182,208,.55)' : 'rgba(45,70,98,.8)', r: 6,
        label: k ? String(k) : '·', size: 13, color: '#dbe8fb', mono: true
      });
      LAB.viz.text(ctx, x0 + i * cw + cw / 2, 108, i === 0 ? api.t('الأقدم', 'oldest') : (i === cap - 1 ? api.t('الأحدث', 'newest') : ''), { size: 8.5, color: '#40566f', align: 'center' });
    }
    // الطرد
    LAB.viz.box(ctx, 20, 132, w - 40, 46, { fill: 'rgba(60,20,24,.5)', stroke: 'rgba(239,100,114,.4)', r: 6 });
    LAB.viz.text(ctx, 32, 148, api.t('خرج من الكاش', 'evicted'), { size: 9.5, color: '#ff9aa4' });
    LAB.viz.text(ctx, 32, 166, evicted.length ? evicted.join(', ') : api.t('لسه مفيش طرد', 'nothing evicted yet'), { size: 11, color: '#ffb3bb', mono: true });
    LAB.viz.box(ctx, 20, h - 44, w - 40, 28, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('قراءة a رفعت ترتيبه، فدخل d وخرج b', 'reading a raised its order, so d entered and b left'), size: 10, color: '#a9bad2' });
    if (m.n) m.n.set(order.length);
    if (m.e) m.e.set(evicted.length);
  }
});
