// المحطة 16 · القائمة: خانات متجاورة لها أماكن
// الفكرة: القائمة بتخزّن عناصرها جنب بعض، والوصول بالمكان O(1) والإضافة في الآخر رخيصة.
// الرسم: خانات بأماكنها + عدّاد الطول، وعلامة على الخانة اللي بيقراها الكود.
LAB.def({
  num: 16, id: 'list-basics', category: 'lists',
  title: { ar: 'القائمة: خانات متجاورة بأماكن', en: 'A list: neighbouring slots with indices' },
  subtitle: { ar: 'الوصول والإضافة', en: 'access and append' },
  card: { ar: 'المكان بيوصلك للعنصر على طول، لكن الإضافة في النص بتزحزح اللي بعدها.', en: 'An index reaches the element directly, but inserting in the middle shifts everything after it.' },
  fact: {
    ar: 'القائمة في الذاكرة شريط متصل من الخانات. عشان كده a[3] بيوصل في خطوة واحدة (بيحسب العنوان = البداية + 3 × الحجم)، لكن الإضافة في مكان مش الأخير محتاجة تزحزح كل اللي بعده. طول القائمة (len) محفوظ، فمعرفة الطول مش محتاجة عدّ.',
    en: 'A list is a contiguous strip of slots in memory. That is why a[3] arrives in one step (address = start + 3 × size), while inserting anywhere but the end has to shift everything after it. The length is stored, so asking for it needs no counting.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الأرقام في القائمة وأعد التشغيل، وشوف الخانات بتترسم من نفس القيم الحقيقية.',
    en: '<b>Try this:</b> change the values and reset; the slots are drawn from the real list.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> القائمة للوصول السريع بالمكان والإضافة في الآخر. لو محتاج إضافة وحذف كتير في النص، فكّر في بنية تانية.',
    en: '<b>Takeaway:</b> lists suit fast indexed access and appends. Heavy insertion and deletion in the middle call for another structure.'
  },
  source: { label: 'Python docs, list is a dynamic array (time complexity of list operations)', url: 'https://wiki.python.org/moin/TimeComplexity' },
  ratio: 0.54,
  code: [
    'scores = [70, 85, 92]',
    'scores.append(64)',
    'first = scores[0]',
    'last = scores[len(scores) - 1]',
    'total = 0',
    'for s in scores:',
    '    total = total + s',
    'print(scores, first, last, total)'
  ].join('\n'),
  metrics: [
    { key: 'len', label: { ar: 'الطول', en: 'length' } },
    { key: 'total', label: { ar: 'المجموع', en: 'total' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var arr = snap.globals.scores;
    arr = Array.isArray(arr) ? arr : [];
    LAB.viz.title(ctx, 12, 14, api.t('شريط الخانات: المكان فوق، القيمة جوه', 'the strip: index above, value inside'), '#6f8199');
    var cw = Math.min(74, (w - 50) / Math.max(1, arr.length));
    var x0 = (w - cw * arr.length) / 2;
    arr.forEach(function (v, i) {
      var x = x0 + i * cw;
      var added = i === arr.length - 1 && snap.out.length > 0;
      LAB.viz.box(ctx, x + 3, 34, cw - 6, 58, {
        fill: added ? 'rgba(247,178,63,.16)' : 'rgba(16,28,42,.92)',
        stroke: added ? 'rgba(247,178,63,.7)' : 'rgba(45,70,98,.9)', r: 7
      });
      LAB.viz.text(ctx, x + cw / 2, 50, String(i), { size: 9, color: '#40566f', align: 'center', mono: true });
      LAB.viz.text(ctx, x + cw / 2, 74, String(v), { size: 17, color: '#dbe8fb', align: 'center', mono: true, bold: true });
      LAB.viz.text(ctx, x + cw / 2, 110, '0x' + (2000 + i * 8).toString(16).toUpperCase(), { size: 8.5, color: '#33475e', align: 'center', mono: true });
    });
    // الطول كعدّاد
    LAB.viz.box(ctx, 20, h - 46, 130, 30, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'len = ' + arr.length, size: 12, color: '#7fe0c8', mono: true });
    LAB.viz.text(ctx, 160, h - 31, api.t('الطول محفوظ جوه القائمة، مش بيتعدّ كل مرة', 'the length is stored,  not recounted each time'), { size: 10, color: '#6f8199' });
    if (m.len) m.len.set(arr.length);
    if (m.total) m.total.set(window.ProgLab.repr(snap.globals.total));
  }
});
