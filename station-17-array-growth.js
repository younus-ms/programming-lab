// المحطة 17 · نمو القائمة: السعة بتتضاعف
// الفكرة: القائمة بتحجز سعة أكبر من طولها، ولما تتملي بتحجز الضعف وتنسخ.
// الرسم: شريط السعة مقابل الطول، وعلامات عند كل عملية نسخ.
LAB.def({
  num: 17, id: 'array-growth', category: 'lists',
  title: { ar: 'نمو القائمة: ليه الإضافة في الآخر رخيصة؟', en: 'Array growth: why appending is cheap' },
  subtitle: { ar: 'السعة والنسخ', en: 'capacity and copying' },
  card: { ar: 'القائمة بتحجز مكان أكبر من اللي بتستخدمه، ولما تتملي بتضاعف السعة وتنسخ.', en: 'A list reserves more room than it uses; when full, it doubles the capacity and copies.' },
  fact: {
    ar: 'لو كل إضافة حجزت مكان جديد ونسخت كل العناصر، إضافة مليون عنصر كانت هتاخد مليار خطوة. عشان كده القوائم بتضاعف سعتها: النسخ بيحصل عند 1، 2، 4، 8، 16… فالنسخ الكلي بيبقى حوالي ضعف الطول بس، والإضافة تبقى في المتوسط O(1). الثمن الحقيقي: ذاكرة محجوزة زيادة.',
    en: 'If every append reserved new space and copied everything, adding a million items would take a billion steps. So lists double their capacity: copies happen at 1, 2, 4, 8, 16… making total copying about twice the length, and an append O(1) on average. The real price is reserved memory.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عدّ علامات النسخ (المربعات الحمراء)، هتلاقيها 4 نسخ لـ 9 إضافات بس.',
    en: '<b>Try this:</b> count the copy marks (red squares), four copies for nine appends.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> «رخيص في المتوسط» مش «رخيص دائمًا»: فيه لحظات نسخ مكلفة، بس بتقلّ مع الطول.',
    en: '<b>Takeaway:</b> "cheap on average" is not "always cheap": there are costly copy moments, just rarer as it grows.'
  },
  source: { label: 'CPython list overallocation, growth factor ≈1.125 over 9, doubling from empty', url: 'https://github.com/python/cpython/blob/main/Objects/listobject.c' },
  ratio: 0.58,
  code: [
    'data = []',
    'capacity = 1',
    'copies = 0',
    'for i in range(9):',
    '    if len(data) == capacity:',
    '        capacity = capacity * 2   # سعة جديدة + نسخ',
    '        copies = copies + 1',
    '    data.append(i)',
    'print(len(data), capacity, copies)'
  ].join('\n'),
  metrics: [
    { key: 'len', label: { ar: 'الطول', en: 'length' } },
    { key: 'cap', label: { ar: 'السعة', en: 'capacity' } },
    { key: 'copies', label: { ar: 'عمليات نسخ', en: 'copies' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var data = snap.globals.data;
    data = Array.isArray(data) ? data : [];
    var cap = snap.globals.capacity || 1;
    var copies = snap.globals.copies || 0;
    LAB.viz.title(ctx, 12, 14, api.t('شريط السعة: الممتلئ = مستخدم، الفاضي = محجوز', 'capacity bar: filled = used, empty = reserved'), '#6f8199');
    var barW = w - 60, unit = Math.min(28, barW / Math.max(cap, 8));
    var x0 = 30, y = 46;
    LAB.viz.box(ctx, x0, y, barW, 34, { fill: 'rgba(14,24,36,.9)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    for (var i = 0; i < cap && i * unit < barW; i++) {
      var used = i < data.length;
      LAB.viz.box(ctx, x0 + 3 + i * unit, y + 3, unit - 4, 28, {
        fill: used ? 'rgba(74,210,192,.28)' : 'rgba(255,255,255,.03)',
        stroke: used ? 'rgba(74,210,192,.6)' : 'rgba(50,70,92,.5)', r: 4,
        label: used ? String(data[i]) : '', size: 10, color: '#bff3ea', mono: true
      });
    }
    LAB.viz.text(ctx, x0, y - 8, api.t('السعة = ', 'capacity = ') + cap, { size: 10, color: '#8fa7c2', mono: true });
    LAB.viz.text(ctx, x0 + barW, y - 8, api.t('الطول = ', 'length = ') + data.length, { size: 10, color: '#7fe0c8', mono: true, align: 'right' });
    // علامات النسخ: نقاط عند 1،2،4،8
    var marks = [1, 2, 4, 8, 16];
    marks.forEach(function (mk, i) {
      var mx = x0 + 3 + (mk / cap) * barW;
      if (mk <= cap) {
        var done = i < copies;
        LAB.viz.text(ctx, mx, y + 52, '×2', { size: 9, color: done ? '#ef6472' : '#33475e', align: 'center', mono: true });
        if (done) { ctx.save(); ctx.beginPath(); ctx.arc(mx, y + 64, 3, 0, Math.PI * 2); ctx.fillStyle = '#ef6472'; ctx.fill(); ctx.restore(); }
      }
    });
    LAB.viz.text(ctx, 30, h - 26, api.t('كل ×2 = حجز سعة جديدة ونسخ العناصر، العدد الكلي صغير مقارنة بالإضافات', 'each ×2 = new capacity and a copy,  few compared with the number of appends'), { size: 10, color: '#6f8199' });
    if (m.len) m.len.set(data.length);
    if (m.cap) m.cap.set(cap);
    if (m.copies) m.copies.set(copies);
  }
});
