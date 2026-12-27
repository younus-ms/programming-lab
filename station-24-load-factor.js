// المحطة 24 · معامل التحميل وإعادة التوزيع
// الفكرة: لما الخانات تتملي، السلاسل بتطول والبحث بيبطأ، فالجدول بيكبر ويعيد توزيع المفاتيح.
// الرسم: شريط امتلاء + الجدول قبل وبعد إعادة التوزيع.
LAB.def({
  num: 24, id: 'load-factor', category: 'dicts',
  title: { ar: 'معامل التحميل: إمتى الجدول يكبر؟', en: 'Load factor: when does the table grow?' },
  subtitle: { ar: 'إعادة التوزيع', en: 'rehashing' },
  card: { ar: '٦ مفاتيح في ٤ خانات = تحميل 1.5. الجدول بيكبر لـ ٨ وتتحسب الخانات من جديد.', en: 'Six keys in four slots is a load of 1.5. The table grows to eight and every slot is recomputed.' },
  fact: {
    ar: 'معامل التحميل = عدد المفاتيح ÷ عدد الخانات. لما يعدي حد معيّن (شائع: 0.75) الجدول بيضاعف خاناته ويعيد توزيع كل المفاتيح، عملية مكلفة لكنها بتحصل نادرًا، فمتوسط التكلفة يفضل ثابت. لاحظ إن الخانة بتتغيّر بعد إعادة التوزيع: نفس المفتاح، رقم جديد.',
    en: 'Load factor = keys ÷ slots. Past a threshold (0.75 is common) the table doubles its slots and rehashes every key, costly but rare, which keeps the average cost flat. Notice the slot changes after rehashing: same key, new number.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن أرقام الخانات قبل وبعد إعادة التوزيع لنفس الأسماء.',
    en: '<b>Try this:</b> compare the slot numbers before and after rehashing for the same names.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> مفيش جدول «حجمه ثابت وكفء للأبد». الكفاءة بتيجي من إعادة التوزيع في وقتها.',
    en: '<b>Takeaway:</b> no fixed-size table stays efficient forever. Efficiency comes from rehashing at the right moment.'
  },
  source: { label: 'CPython dict growth (load factor 2/3 before resizing)', url: 'https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented' },
  ratio: 0.6,
  code: [
    'names = ["Sara", "Ali", "Mona", "Omar", "Hana", "Yara"]',
    'size = 4',
    'load = len(names) / size',
    'if load > 0.75:',
    '    size = size * 2          # جدول أكبر',
    'buckets = [[], [], [], [], [], [], [], []]',
    'for name in names:',
    '    h = 0',
    '    for ch in name:',
    '        h = h + ord(ch)',
    '    buckets[h % size].append(name)',
    'print(load, size, buckets)'
  ].join('\n'),
  metrics: [
    { key: 'load', label: { ar: 'معامل التحميل', en: 'load factor' } },
    { key: 'size', label: { ar: 'الخانات', en: 'slots' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var size = snap.globals.size || 4;
    var buckets = snap.globals.buckets;
    var load = snap.globals.load;
    LAB.viz.title(ctx, 12, 14, api.t('الجدول بعد إعادة التوزيع', 'the table after rehashing'), '#6f8199');
    LAB.viz.text(ctx, 20, 34, api.t('معامل التحميل = ', 'load factor = ') + (typeof load === 'number' ? load.toFixed(2) : '·'), { size: 11, color: load > 0.75 ? '#ff9aa4' : '#7fe0c8', mono: true });
    var filled = Array.isArray(buckets) ? buckets.filter(function (b) { return b && b.length; }).length : 0;
    var barW = w - 40;
    LAB.viz.box(ctx, 20, 46, barW, 10, { fill: 'rgba(18,30,44,.9)', stroke: 'rgba(45,70,98,.9)', r: 5 });
    LAB.viz.box(ctx, 20, 46, barW * Math.min(1, (load || 0) / 1.5), 10, { fill: load > 0.75 ? '#ef6472' : '#4ad2c0', stroke: false, r: 5 });
    LAB.viz.text(ctx, 20, 72, api.t('الحد الشائع 0.75', 'common threshold 0.75'), { size: 9, color: '#40566f' });
    var colW = barW / Math.max(1, size);
    for (var i = 0; i < size; i++) {
      var x = 20 + i * colW;
      var b = (buckets && buckets[i]) || [];
      LAB.viz.box(ctx, x + 2, 92, colW - 5, 30, { fill: b.length ? 'rgba(224,123,224,.16)' : 'rgba(16,28,42,.9)', stroke: 'rgba(224,123,224,.45)', r: 5, label: String(i), size: 9, color: '#c8a0c8', mono: true });
      b.forEach(function (nm, k) {
        LAB.viz.text(ctx, x + colW / 2, 136 + k * 18, nm, { size: 9.5, color: '#dbe8fb', align: 'center', mono: true });
      });
    }
    LAB.viz.text(ctx, 20, h - 20, api.t('خانات مستخدمة: ', 'slots used: ') + filled + ' / ' + size, { size: 10.5, color: '#8fa7c2' });
    if (m.load) m.load.set(typeof load === 'number' ? load.toFixed(2) : '·');
    if (m.size) m.size.set(size);
  }
});
