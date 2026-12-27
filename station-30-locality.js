// المحطة 30 · قرب الذاكرة: ليه الشريط المتصل أسرع
// الفكرة: الوصول لعناصر متجاورة في الذاكرة أسرع من القفز بين عناوين متفرقة.
// الرسم: مقارنة خطّين · قراءة متصلة وخطّ من قفزات، مع عدّاد «خطوات الذاكرة».
LAB.def({
  num: 30, id: 'locality', category: 'memory',
  title: { ar: 'قرب الذاكرة: المتصل أسرع من المتفرّق', en: 'Memory locality: contiguous beats scattered' },
  subtitle: { ar: 'الكاش والقفزات', en: 'cache and jumps' },
  card: { ar: 'المعالج بيقرأ كتل، فالعناصر المتجاورة بتيجي مع بعض. القفز بين العناوين بيكسر الفايدة.', en: 'The CPU reads blocks, so neighbours arrive together. Jumping between addresses throws that away.' },
  fact: {
    ar: 'المعالج بيقرأ من الذاكرة في كتل (cache lines، عادة 64 بايت) مش عنصر عنصر. لو بتمشي على قائمة متجاورة، كل كتلة بتخدم 8 أو 16 عنصر. لو بتقفز بين كائنات متفرقة، كل عنصر ممكن يحتاج كتلة جديدة، نفس عدد العمليات، وقت أطول بكتير. الكود هنا بيعدّ «الكتل المقروءة» في الحالتين بنفس عدد العناصر.',
    en: 'The CPU reads memory in blocks (cache lines, usually 64 bytes), not one item at a time. Walking a contiguous array, one block serves 8 or 16 items. Jumping between scattered objects can need a fresh block per item, the same number of operations, much more time. The code counts the blocks touched in both cases for the same number of items.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن عدد الكتل: 12 عنصر متجاورة بتاخد 2 كتلة، والمتفرقة 12.',
    en: '<b>Try this:</b> compare blocks: 12 neighbours need 2 blocks, 12 scattered need 12.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> نفس الخوارزمية بتفرق 5 أضعاف حسب ترتيب البيانات في الذاكرة. الترتيب جزء من الأداء.',
    en: '<b>Takeaway:</b> the same algorithm differs fivefold depending on how the data sits in memory. Layout is part of performance.'
  },
  source: { label: 'What Every Programmer Should Know About Memory (Drepper), cache lines and locality', url: 'https://people.freebsd.org/~lstewart/articles/cpumemory.pdf' },
  ratio: 0.58,
  code: [
    'items = 12',
    'per_line = 8',
    '',
    'contiguous_lines = 1',
    'loaded = 0',
    'for i in range(items):',
    '    if loaded == per_line:',
    '        contiguous_lines = contiguous_lines + 1',
    '        loaded = 0',
    '    loaded = loaded + 1',
    '',
    'scattered_lines = 0',
    'for i in range(items):',
    '    scattered_lines = scattered_lines + 1',
    'print(contiguous_lines, scattered_lines)'
  ].join('\n'),
  metrics: [
    { key: 'c', label: { ar: 'كتل متصلة', en: 'contiguous blocks' } },
    { key: 's', label: { ar: 'كتل متفرقة', en: 'scattered blocks' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var items = snap.globals.items || 12;
    var per = snap.globals.per_line || 8;
    var cl = snap.globals.contiguous_lines || 1;
    var sl = snap.globals.scattered_lines || 0;
    LAB.viz.title(ctx, 12, 14, api.t('نفس الاثنا عشر عنصرًا، ترتيبان مختلفان', 'the same twelve items, two layouts'), '#6f8199');
    // متصل
    LAB.viz.text(ctx, 20, 34, api.t('متصل: الكتل بتغطي عناصر متجاورة', 'contiguous: blocks cover neighbours'), { size: 10, color: '#7fe0c8' });
    var cw = (w - 40) / items;
    for (var i = 0; i < items; i++) {
      var block = Math.floor(i / per);
      var col = block === 0 ? 'rgba(74,210,192,.28)' : 'rgba(124,140,248,.26)';
      LAB.viz.box(ctx, 20 + i * cw + 1, 44, cw - 3, 30, { fill: col, stroke: 'rgba(74,210,192,.5)', r: 4, label: String(i), size: 9, color: '#dbe8fb', mono: true });
    }
    LAB.viz.text(ctx, 20, 88, api.t('كتلتان فقط', 'only two blocks'), { size: 10, color: '#bff3ea' });
    // متفرق
    LAB.viz.text(ctx, 20, 118, api.t('متفرّق: كل عنصر في كتلة', 'scattered: one block per item'), { size: 10, color: '#ff9aa4' });
    for (var j = 0; j < items; j++) {
      var x = 20 + j * cw;
      var on = j < sl;
      LAB.viz.box(ctx, x + 1, 128, cw - 3, 30, { fill: on ? 'rgba(239,100,114,.18)' : 'rgba(16,28,42,.9)', stroke: on ? 'rgba(239,100,114,.6)' : 'rgba(45,70,98,.8)', r: 4, label: String(j), size: 9, color: on ? '#ffb3bb' : '#4c627d', mono: true });
    }
    LAB.viz.text(ctx, 20, 172, api.t('كل عنصر = كتلة جديدة', 'each item = a fresh block'), { size: 10, color: '#ff9aa4' });
    LAB.viz.box(ctx, 20, h - 40, (w - 50) / 2, 28, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.4)', r: 6, label: api.t('كتل متصلة: ', 'contiguous: ') + cl, size: 11, color: '#bff3ea', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 40, (w - 50) / 2, 28, { fill: 'rgba(239,100,114,.10)', stroke: 'rgba(239,100,114,.4)', r: 6, label: api.t('كتل متفرقة: ', 'scattered: ') + sl, size: 11, color: '#ffb3bb', mono: true });
    if (m.c) m.c.set(cl);
    if (m.s) m.s.set(sl);
  }
});
