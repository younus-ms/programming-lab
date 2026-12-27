// المحطة 2 · حدود الأنواع الصحيحة (الطوفان / overflow)
// الفكرة: العدد الصحيح ليه سعة محدودة بعدد البتات، ولما يعديها بيلفّ ويرجع من الأول.
// الرسم: 8 خانات بت (0/1) بتتغيّر مع كل زيادة، مع عدّاد ورسالة «البت الزايد ضاع».
LAB.def({
  num: 2, id: 'overflow', category: 'vars',
  title: { ar: 'العدد ليه سقف: الطوفان في 8 بت', en: 'Numbers have a ceiling: overflow in 8 bits' },
  subtitle: { ar: 'سعة النوع', en: 'type capacity' },
  card: { ar: 'خانة 8 بت بتشيل 0..255 بس. زوّد واحد على 255 تلاقي النتيجة صفر.', en: 'An 8-bit slot holds 0..255. Add one to 255 and you get zero.' },
  fact: {
    ar: 'العدد الصحيح بيتخزن في عدد ثابت من البتات. خانة 8 بت بتشيل 256 قيمة مختلفة (0..255). لما توصل 255 وتزوّد واحد، البت الزايد مالوش مكان فبيضيع، والعدد بيرجع صفر. الكود هنا بيحاكي السعة دي بـ % 256، نفس اللي بيحصل في المعالج، لكن بصيغة مفهومة.',
    en: 'An integer is stored in a fixed number of bits. An 8-bit slot holds 256 different values (0..255). Add one to 255 and the carry bit has nowhere to go, so it is dropped and the number wraps to zero. The code models that capacity with % 256: the same thing the hardware does, written in a form you can read.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل لحد ما العدّاد يرجع صفر، وبعدين غيّر البداية لـ 254 وشوف الفرق بيظهر إمتى.',
    en: '<b>Try this:</b> run until the counter wraps to zero, then start from 254 and watch when the difference shows.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> النوع مش شكل عرض، ده سعة. اختيار نوع أصغر بيوفّر ذاكرة، بس بيعرّضك للفّ مفاجئ عند الحد.',
    en: '<b>Takeaway:</b> a type is not a display format, it is a capacity. A smaller type saves memory but hands you a sudden wrap at the limit.'
  },
  source: { label: 'Python docs, integers have unlimited precision; fixed-width wraparound is a hardware/other-language behaviour', url: 'https://docs.python.org/3/reference/datamodel.html#the-standard-type-hierarchy' },
  ratio: 0.5,
  code: [
    'counter = 250          # خانة 8 بت: من 0 لـ 255',
    'for i in range(8):',
    '    counter = (counter + 1) % 256   # البت الزايد مالوش مكان',
    '    print(counter)',
    'print("الحالة النهائية:", counter)'
  ].join('\n'),
  metrics: [
    { key: 'val', label: { ar: 'القيمة', en: 'value' } },
    { key: 'wraps', label: { ar: 'لفّات', en: 'wraps' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var v = snap.globals.counter;
    var val = (typeof v === 'number') ? v : 0;
    var wraps = 0;
    // عدد اللفّات من المخرجات: كل مرة القيمة تنزل بعد 255
    var prev = null;
    snap.out.forEach(function (line) {
      var n = parseInt(line, 10);
      if (!isNaN(n) && prev !== null && n < prev) wraps++;
      if (!isNaN(n)) prev = n;
    });
    LAB.viz.title(ctx, 12, 14, api.t('خانة 8 بت', '8-bit slot'), '#6f8199');
    var bits = (val & 255).toString(2).padStart(8, '0').split('');
    var bw = Math.min(40, (w - 60) / 8);
    var x0 = (w - bw * 8) / 2;
    bits.forEach(function (b, i) {
      var x = x0 + i * bw;
      var on = b === '1';
      LAB.viz.box(ctx, x + 3, 34, bw - 6, 46, {
        fill: on ? 'rgba(74,210,192,.22)' : 'rgba(18,30,44,.9)',
        stroke: on ? 'rgba(74,210,192,.7)' : 'rgba(40,62,86,.9)',
        r: 6
      });
      LAB.viz.text(ctx, x + bw / 2, 57, b, { size: 18, color: on ? '#7ff0dd' : '#38506a', mono: true, align: 'center', bold: true });
      LAB.viz.text(ctx, x + bw / 2, 90, String(7 - i), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    // قيمة عشرية كبيرة
    LAB.viz.text(ctx, w / 2, 122, String(val), { size: 30, color: '#e7eefb', mono: true, align: 'center', bold: true });
    LAB.viz.text(ctx, w / 2, 146, api.t('القيمة العشرية', 'decimal value'), { size: 10, color: '#6f8199', align: 'center' });
    // شريط السعة
    var barW = w - 48, barX = 24, barY = h - 40;
    LAB.viz.box(ctx, barX, barY, barW, 10, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(45,70,98,.9)', r: 5 });
    var frac = val / 256;
    LAB.viz.box(ctx, barX, barY, Math.max(2, barW * frac), 10, { fill: val > 250 ? '#ef6472' : '#4ad2c0', stroke: false, r: 5 });
    LAB.viz.text(ctx, barX, barY - 10, '0', { size: 9, color: '#40566f', mono: true });
    LAB.viz.text(ctx, barX + barW, barY - 10, '255', { size: 9, color: '#40566f', mono: true, align: 'right' });
    if (wraps > 0) {
      LAB.viz.text(ctx, w / 2, barY - 26, api.t('لفّ ' + wraps + ' مرة: البت الزايد ضاع', 'wrapped ' + wraps + 'x: the carry was lost'), { size: 11, color: '#ffb3bb', align: 'center' });
    }
    if (m.val) m.val.set(val);
    if (m.wraps) m.wraps.set(wraps);
  }
});
