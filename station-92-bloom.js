// المحطة 92 · مرشّح بلوم: إجابة «مش موجود» قاطعة
// الفكرة: بتات مشغولة من هاشات؛ «مش موجود» مؤكدة، و«موجود» ممكن تكون غلط.
// الرسم: مصفوفة بتات، والهاشات بتشغّل خانات.
LAB.def({
  num: 92, id: 'bloom', category: 'mixed',
  title: { ar: 'مرشّح بلوم: «مش موجود» إجابة قاطعة', en: 'A Bloom filter: "not present" is certain' },
  subtitle: { ar: 'بتات وهاش', en: 'bits and hashes' },
  card: { ar: 'لو أي بت من الهاشات صفر، العنصر مش موجود أكيد. لو كلها واحد، ممكن يكون موجود.', en: 'If any hash bit is zero the item is definitely absent. If all are set, it may be present.' },
  fact: {
    ar: 'مرشّح بلوم مساحة صغيرة بترد على سؤال «هل العنصر موجود؟» بسرعة. مفيش فيه العناصر نفسها، بس بتات. عشان كده مفيش حذف، وفيه احتمال إيجابيات كاذبة (يقول موجود وهو مش موجود). لكن السلب الكاذب مستحيل: لو أي بت صفر، العنصر مش موجود قطعًا. ده اللي بيخليه مفيد قبل قراءة القرص.',
    en: 'A Bloom filter is a small structure answering "is this item present?" quickly. It stores no items, only bits. So there is no deletion, and false positives are possible (says present when absent). A false negative is impossible: if any bit is zero, the item is definitely absent. That is what makes it useful before a disk read.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف عنصر مش موجود اتقال عليه «ممكن موجود»، دي الإيجابية الكاذبة.',
    en: '<b>Try this:</b> a missing item reported as "maybe present", that is the false positive.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> بلوم فلتر مش بديل عن القاموس: هو فلتر رخيص قبل العملية الغالية.',
    en: '<b>Takeaway:</b> a Bloom filter is not a dictionary replacement: it is a cheap filter before an expensive step.'
  },
  source: { label: 'Bloom filter, no false negatives, possible false positives', url: 'https://en.wikipedia.org/wiki/Bloom_filter' },
  ratio: 0.56,
  code: [
    'size = 16',
    'bits = []',
    'for i in range(size):',
    '    bits.append(0)',
    '',
    'def positions(word):',
    '    h = 0',
    '    for ch in word:',
    '        h = h + ord(ch)',
    '    return [h % size, (h * 7 + 3) % size]',
    '',
    'def add(word):',
    '    for p in positions(word):',
    '        bits[p] = 1',
    '    return 0',
    '',
    'def maybe(word):',
    '    for p in positions(word):',
    '        if bits[p] == 0:',
    '            return False',
    '    return True',
    '',
    'add("apple")',
    'add("grape")',
    'print(maybe("apple"), maybe("melon"))'
  ].join('\n'),
  metrics: [
    { key: 'ones', label: { ar: 'بتات مشغولة', en: 'bits set' } },
    { key: 'size', label: { ar: 'حجم المصفوفة', en: 'bit array' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var bits = snap.globals.bits || [];
    LAB.viz.title(ctx, 12, 14, api.t('مصفوفة البتات', 'the bit array'), '#6f8199');
    var per = 8;
    var bw = Math.min(52, (w - 60) / per);
    bits.forEach(function (b, i) {
      var row = Math.floor(i / per), col = i % per;
      var x = 30 + col * bw, y = 40 + row * 56;
      var on = b === 1;
      LAB.viz.box(ctx, x + 2, y, bw - 4, 44, {
        fill: on ? 'rgba(163,182,208,.35)' : 'rgba(16,28,42,.9)',
        stroke: on ? 'rgba(163,182,208,.85)' : 'rgba(45,70,98,.8)', r: 5,
        label: on ? '1' : '0', size: 13, color: on ? '#fff' : '#40566f', mono: true
      });
      LAB.viz.text(ctx, x + bw / 2, y + 52, String(i), { size: 8, color: '#40566f', align: 'center', mono: true });
    });
    var ones = bits.filter(function (b) { return b === 1; }).length;
    LAB.viz.box(ctx, 20, h - 84, w - 40, 66, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, h - 70, api.t('النتائج الفعلية', 'actual answers'), { size: 9, color: '#40566f' });
    (snap.out || []).forEach(function (line, i) {
      LAB.viz.text(ctx, 30, h - 50 + i * 16, '› maybe(apple), maybe(melon) = ' + line, { size: 9.5, color: '#bfe6dd', mono: true });
    });
    if (m.ones) m.ones.set(ones);
    if (m.size) m.size.set(bits.length);
  }
});
