// المحطة 3 · النصوص: حروف، أماكن، ورموز
// الفكرة: النص سلسلة حروف، كل حرف له مكان (index) ورمز رقمي (code point).
// الرسم: خانات حروف بأرقام أماكنها، وطول النص، ورمز كل حرف.
LAB.def({
  num: 3, id: 'strings', category: 'vars',
  title: { ar: 'النص سلسلة حروف لها أماكن', en: 'A string is a row of characters with places' },
  subtitle: { ar: 'الفهرسة والرموز', en: 'indexing and code points' },
  card: { ar: 'كل حرف في النص له مكان يبدأ من صفر، ورمز رقمي في جدول Unicode.', en: 'Each character has an index starting at zero and a numeric code point in Unicode.' },
  fact: {
    ar: 'النص مش كتلة واحدة: هو سلسلة حروف مرتبة. المكان الأول رقمه 0 مش 1، وآخر حرف مكانه len − 1. وكل حرف بيمثله رقم في جدول Unicode، فالحرف العربي «م» رقمه 1605 والإنجليزي «A» رقمه 65، وده اللي بيخلي المقارنة والترتيب ممكنين.',
    en: 'A string is not one block: it is an ordered row of characters. The first index is 0, not 1, and the last is len − 1. Each character also has a number in Unicode, so the Arabic letter "م" is 1605 and "A" is 65. That numbering is what makes comparison and sorting possible.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر النص في السطر الأول لنص عربي وشوف الرموز بتتغيّر، وخد بالك إن len بتحسب الحروف مش البايتات.',
    en: '<b>Try this:</b> change the text to Arabic and watch the code points change. Note that len counts characters, not bytes.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الفهرسة من صفر مش تفصيلة شكلية: هي أساس كل حلقة على نص أو قائمة، وأغلب أخطاء «آخر عنصر» بتيجي منها.',
    en: '<b>Takeaway:</b> zero-based indexing is not cosmetic: it underlies every loop over a string or list, and most "last item" bugs come from it.'
  },
  source: { label: 'Python docs, sequence types: str, indexing, len(); Unicode code points', url: 'https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str' },
  ratio: 0.5,
  code: [
    'text = "Salem"',
    'print(len(text))',
    'for i in range(len(text)):',
    '    ch = text[i]',
    '    print(i, ch, ord(ch))',
    'first = text[0]',
    'last = text[len(text) - 1]',
    'print(first, last)'
  ].join('\n'),
  metrics: [
    { key: 'len', label: { ar: 'الطول', en: 'length' } },
    { key: 'idx', label: { ar: 'المكان الحالي', en: 'current index' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var text = snap.globals.text;
    text = typeof text === 'string' ? text : '';
    var cur = snap.globals.i;
    LAB.viz.title(ctx, 12, 14, api.t('خانات النص: المكان فوق والحرف تحت', 'string cells: index above, character below'), '#6f8199');
    var n = Math.max(1, text.length);
    var cw = Math.min(62, (w - 40) / n);
    var x0 = (w - cw * n) / 2;
    for (var i = 0; i < text.length; i++) {
      var x = x0 + i * cw;
      var active = (cur === i);
      LAB.viz.box(ctx, x + 2, 30, cw - 4, 58, {
        fill: active ? 'rgba(74,210,192,.20)' : 'rgba(16,28,42,.9)',
        stroke: active ? 'rgba(74,210,192,.75)' : 'rgba(40,62,86,.9)',
        r: 7
      });
      LAB.viz.text(ctx, x + cw / 2, 44, String(i), { size: 9, color: active ? '#4ad2c0' : '#40566f', align: 'center', mono: true });
      LAB.viz.text(ctx, x + cw / 2, 68, text[i], { size: 21, color: active ? '#ffffff' : '#dbe8fb', align: 'center', bold: true });
      LAB.viz.text(ctx, x + cw / 2, 108, String(text.charCodeAt(i)), { size: 9.5, color: '#6f8199', align: 'center', mono: true });
    }
    if (!text.length) LAB.viz.text(ctx, w / 2, 70, '·', { size: 16, color: '#40566f', align: 'center' });
    LAB.viz.text(ctx, x0, 124, api.t('رمز Unicode', 'Unicode'), { size: 9.5, color: '#4c627d' });
    // صندوق النتيجة: أول وآخر حرف لما يتحددوا
    var first = snap.globals.first, last = snap.globals.last;
    if (typeof first === 'string' || typeof last === 'string') {
      LAB.viz.box(ctx, 20, h - 44, (w - 52) / 2, 30, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(45,70,98,.9)', label: api.t('أول حرف', 'first') + ': ' + (first || '·'), size: 11, color: '#7fe0c8', mono: true });
      LAB.viz.box(ctx, 32 + (w - 52) / 2, h - 44, (w - 52) / 2, 30, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(45,70,98,.9)', label: api.t('آخر حرف', 'last') + ': ' + (last || '·'), size: 11, color: '#f0b57a', mono: true });
    }
    if (m.len) m.len.set(text.length);
    if (m.idx) m.idx.set(typeof cur === 'number' ? cur : '·');
  }
});
