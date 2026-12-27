// المحطة 8 · حلقة for والمراكم
// الفكرة: for بتمشي على عناصر مجموعة معروفة، والمراكم بيجمع نتيجة كل دورة.
// الرسم: عناصر داخلة من الشمال، والمراكم بيطول مع كل إضافة.
LAB.def({
  num: 8, id: 'for-accumulate', category: 'loops',
  title: { ar: 'for: مراكم بيتبني دورة بدورة', en: 'for: an accumulator built pass by pass' },
  subtitle: { ar: 'range والجمع', en: 'range and summing' },
  card: { ar: 'كل دورة بتضيف عنصر للمراكم. المراكم قبل الحلقة لازم يكون عنده قيمة ابتدائية.', en: 'Each pass adds one item to the accumulator. The accumulator needs a starting value before the loop.' },
  fact: {
    ar: 'for بتلف على عناصر معروفة مقدمًا (range أو قائمة)، مش على شرط. والمراكم (total) لازم يبدأ من صفر، لو بدأ من غير قيمة هيطلع خطأ، ولو بدأ بقيمة قديمة هيكمّل عليها. جرب تشيل السطر الأول وتشوف الخطأ بنفسك.',
    en: 'A for loop walks a known set (a range or a list), not a condition. The accumulator (total) must start at zero: leave it unset and you get an error, seed it with an old value and the loop continues on top of it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر range(1, 6) لـ range(1, 101) وشوف المراكم بيطول قد إيه، نفس الكود، شغل أكبر.',
    en: '<b>Try this:</b> change range(1, 6) to range(1, 101) and watch the accumulator grow, same code, more work.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المراكم = قيمة ابتدائية + تحديث داخل الحلقة + قراءة بعدها. لو أي جزء ناقص، النتيجة غلط.',
    en: '<b>Takeaway:</b> accumulator = a starting value, an update inside the loop, and a read after it. Miss any part and the answer is wrong.'
  },
  source: { label: 'Python tutorial, for statements and range()', url: 'https://docs.python.org/3/tutorial/controlflow.html#for-statements' },
  ratio: 0.58,
  code: [
    'total = 0',
    'items = range(1, 6)',
    'for n in items:',
    '    total = total + n',
    '    print("بعد", n, "المراكم =", total)',
    'print("المجموع النهائي:", total)'
  ].join('\n'),
  metrics: [
    { key: 'total', label: { ar: 'المراكم', en: 'accumulator' } },
    { key: 'n', label: { ar: 'العنصر الحالي', en: 'current item' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var total = typeof snap.globals.total === 'number' ? snap.globals.total : 0;
    var n = snap.globals.n;
    LAB.viz.title(ctx, 12, 14, api.t('المراكم: كل دورة بتضيف شريحة', 'the accumulator: one slice per pass'), '#6f8199');
    // العناصر في صف فوق
    var items = [1, 2, 3, 4, 5];
    var cw = Math.min(52, (w - 40) / items.length);
    var x0 = (w - cw * items.length) / 2;
    items.forEach(function (it, i) {
      var x = x0 + i * cw;
      var used = (typeof n === 'number' && it <= n);
      var cur = (it === n);
      LAB.viz.box(ctx, x + 2, 26, cw - 4, 30, {
        fill: cur ? 'rgba(247,178,63,.25)' : (used ? 'rgba(74,210,192,.16)' : 'rgba(16,28,42,.9)'),
        stroke: cur ? 'rgba(247,178,63,.8)' : (used ? 'rgba(74,210,192,.5)' : 'rgba(40,62,86,.85)'), r: 5
      });
      LAB.viz.text(ctx, x + cw / 2, 41, String(it), { size: 12, color: cur ? '#ffd79a' : (used ? '#7fe0c8' : '#6f8199'), align: 'center', mono: true });
    });
    // شريط المراكم: كل وحدة = 1
    var barX = 24, barW = w - 48, baseY = h - 40, unit = Math.min(22, barW / 15);
    LAB.viz.text(ctx, barX, baseY - 12, api.t('المراكم', 'accumulator') + ' = ' + total, { size: 11, color: '#dbe8fb', bold: true });
    LAB.viz.box(ctx, barX, baseY - 4, barW, 12, { fill: 'rgba(18,30,44,.9)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    for (var k = 0; k < total && k < 20; k++) {
      LAB.viz.box(ctx, barX + 1 + k * unit, baseY - 3, unit - 2, 10, { fill: k === total - 1 ? '#f7b23f' : '#4ad2c0', stroke: false, r: 2 });
    }
    // شرح السطر الحالي
    LAB.viz.text(ctx, barX, 76, api.t('السطر الحالي: ' + (snap.line || '·'), 'current line: ' + (snap.line || '·')), { size: 10, color: '#6f8199' });
    if (m.total) m.total.set(total);
    if (m.n) m.n.set(typeof n === 'number' ? n : '·');
  }
});
