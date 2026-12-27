// المحطة 4 · الصدق والكذب: إيه اللي اللغة بتعتبره «صح»
// الفكرة: الشرط مش محتاج True صريح؛ فيه قيم بتتحول لـ False (صفر، نص فاضي، قائمة فاضية، None).
// الرسم: قمع بيدخل فيه كل نوع، والمصباح بينوّر أو يطفي حسب النتيجة.
LAB.def({
  num: 4, id: 'truthiness', category: 'vars',
  title: { ar: 'إيه اللي يُعتبر «صح» في الشرط؟', en: 'What counts as true in a condition?' },
  subtitle: { ar: 'القيم وصدقها', en: 'values and truthiness' },
  card: { ar: 'مش بس True: الصفر والنص الفاضي والقائمة الفاضية كلهم بيعملوا زي False.', en: 'It is not only True: zero, the empty string and the empty list all behave like False.' },
  fact: {
    ar: 'لما تكتب if value، اللغة مش بتقارن بـ True، هي بتسأل: هل القيمة «فيها حاجة»؟ الصفر والنص الفاضي والقائمة الفاضية و None كلهم بيرجعوا False. وده مريح في الكود القصير، وخطر لو الرقم صفر قيمة مشروعة عندك (رصيد، كمية، درجة).',
    en: 'When you write if value, the language does not compare with True, it asks whether the value holds anything. Zero, the empty string, the empty list and None all come back False. That is handy in short code and dangerous when zero is a legitimate value (a balance, a quantity, a score).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خد بالك من الحالة الأخيرة: رصيد صفر هيظهر «مفيش رصيد» رغم إنه رقم صحيح. ده بالظبط الخطأ اللي بيلفّ في أنظمة الحسابات.',
    en: '<b>Try this:</b> watch the last case: a balance of zero prints "no balance" even though it is a valid number. That is exactly the bug that circulates in accounting code.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> استخدم if value is not None لما الصفر معنى حقيقي، واستخدم if value للاختصار فقط لما الصفر فعلًا يعني «مفيش».',
    en: '<b>Takeaway:</b> use if value is not None when zero is meaningful, and if value only when zero really means "nothing".'
  },
  source: { label: 'Python docs, truth value testing', url: 'https://docs.python.org/3/library/stdtypes.html#truth-value-testing' },
  ratio: 0.62,
  code: [
    'values = [0, 1, -3, "", "hi", [], [0], None]',
    'for v in values:',
    '    if v:',
    '        print(v, "صح")',
    '    else:',
    '        print(v, "كذب")',
    '',
    'balance = 0',
    'if balance:',
    '    print("فيه رصيد")',
    'else:',
    '    print("مفيش رصيد")   # خطأ منطقي: الصفر رصيد صحيح'
  ].join('\n'),
  metrics: [
    { key: 'done', label: { ar: 'قيم اتفحصت', en: 'checked' } },
    { key: 'falsey', label: { ar: 'اتحسبت كذب', en: 'falsey' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var vals = snap.globals.values;
    vals = Array.isArray(vals) ? vals : [];
    var v = snap.globals.v;
    LAB.viz.title(ctx, 12, 14, api.t('قمع الحقيقة: القيمة داخلة، والنتيجة على المصباح', 'truth funnel: value in, verdict on the lamp'), '#6f8199');
    var rowH = Math.min(26, (h - 70) / Math.max(1, vals.length));
    vals.forEach(function (x, i) {
      var y = 28 + i * rowH;
      var isCur = (x === v) || (typeof x === 'number' && typeof v === 'number' && x === v);
      var t = window.ProgLab.repr(x);
      var truth = window.ProgLab.truthy(x);
      LAB.viz.box(ctx, 14, y, w * 0.42, rowH - 4, {
        fill: isCur ? 'rgba(124,140,248,.18)' : 'rgba(16,28,42,.85)',
        stroke: isCur ? 'rgba(124,140,248,.7)' : 'rgba(40,62,86,.8)', r: 5
      });
      LAB.viz.text(ctx, 22, y + (rowH - 4) / 2, t, { size: 10.5, color: isCur ? '#dfe4ff' : '#a9bad2', mono: true });
      LAB.viz.arrow(ctx, w * 0.44, y + (rowH - 4) / 2, w * 0.58, y + (rowH - 4) / 2, { color: truth ? 'rgba(91,217,122,.6)' : 'rgba(239,100,114,.55)' });
      // المصباح
      var lx = w * 0.62;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx + 14, y + (rowH - 4) / 2, 6, 0, Math.PI * 2);
      ctx.fillStyle = truth ? '#5bd97a' : '#2a3a4d';
      ctx.shadowColor = truth ? '#5bd97a' : 'transparent';
      ctx.shadowBlur = truth ? 12 : 0;
      ctx.fill();
      ctx.restore();
      LAB.viz.text(ctx, lx + 28, y + (rowH - 4) / 2, truth ? 'True' : 'False', { size: 10, color: truth ? '#8fe6a3' : '#7f8fa3', mono: true });
    });
    var falsey = vals.filter(function (x) { return !window.ProgLab.truthy(x); }).length;
    // تنبيه الصفر
    var shown = snap.out.length;
    if (shown >= vals.length + 1) {
      LAB.viz.box(ctx, 14, h - 34, w - 28, 24, { fill: 'rgba(60,26,20,.9)', stroke: 'rgba(239,100,114,.55)', r: 6, label: api.t('الصفر رصيد صحيح، لكن الشرط شافه «مفيش»', 'zero is a real balance,  but the condition read it as "nothing"'), size: 10, color: '#ffc2b3' });
    }
    if (m.done) m.done.set(shown);
    if (m.falsey) m.falsey.set(falsey);
  }
});
