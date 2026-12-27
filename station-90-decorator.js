// المحطة 90 · المزيّن: تغليف دالة بدالة
// الفكرة: دالة بتلف دالة تانية وتضيف سلوك (تسجيل، تحقق) بدون تعديل الأصل.
// الرسم: طبقات: النداء ← المزيّن ← الدالة الأصلية.
LAB.def({
  num: 90, id: 'decorator', category: 'patterns',
  title: { ar: 'المزيّن: تغليف دالة بدالة', en: 'Decorator: wrapping a function in a function' },
  subtitle: { ar: 'الإضافة بدون تعديل', en: 'adding without editing' },
  card: { ar: 'مش محتاج تعدّل الدالة الأصلية عشان تضيف تسجيل، لفّها بدالة تانية.', en: 'You do not edit the original function to add logging,  wrap it in another.' },
  fact: {
    ar: 'المزيّن دالة بتاخد دالة وترجّع دالة جديدة. الأصل بيفضل زي ما هو، والسلوك الجديد (تسجيل، قياس وقت، تحقق) بيضاف في الغلاف. الفايدة إنك تضيف وتشيل السلوك من غير ما تلمس الكود الأصلي، وكل مزيّن بيتختبر لوحده. الخطر: طبقات كتير بتخلي تتبّع الأخطاء أصعب.',
    en: 'A decorator takes a function and returns a new one. The original stays untouched, and the new behaviour (logging, timing, validation) lives in the wrapper. The win: add and remove behaviour without editing the original, and test each decorator alone. The risk: many layers make stack traces harder to follow.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف كل نداء بيتسجّل قبل ما الدالة الأصلية تشتغل.',
    en: '<b>Try this:</b> every call is logged before the original function runs.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المزيّن بيحل مشكلة «عايز أضيف سلوك لكل الدوال» من غير نسخ ولصق.',
    en: '<b>Takeaway:</b> a decorator solves "add behaviour to every function" without copy-paste.'
  },
  source: { label: 'Decorator pattern, wrapping behaviour (Python decorators)', url: 'https://docs.python.org/3/glossary.html#term-decorator' },
  ratio: 0.56,
  code: [
    'def logged(fn):',
    '    def wrapper(x):',
    '        print("call", fn.name)',
    '        result = fn(x)',
    '        print("done", result)',
    '        return result',
    '    return wrapper',
    '',
    'def double(x):',
    '    return x * 2',
    '',
    'def square(x):',
    '    return x * x',
    '',
    'safe_double = logged(double)',
    'safe_square = logged(square)',
    'a = safe_double(5)',
    'b = safe_square(5)',
    'print(a, b)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'double(5)', en: 'double(5)' } },
    { key: 'b', label: { ar: 'square(5)', en: 'square(5)' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('طبقات النداء', 'the call layers'), '#6f8199');
    function layer(y, label, sub, color) {
      LAB.viz.box(ctx, w * 0.2, y, w * 0.6, 40, { fill: color + '18', stroke: color + '66', r: 7 });
      LAB.viz.text(ctx, w * 0.2 + 14, y + 14, label, { size: 10.5, color: color, mono: true, bold: true });
      LAB.viz.text(ctx, w * 0.2 + 14, y + 30, sub, { size: 9, color: '#6f8199' });
    }
    layer(36, 'safe_double(5)', api.t('النداء من الكود', 'the call from code'), '#f2a1c0');
    layer(96, 'wrapper(5)', api.t('المزيّن: يسجّل ثم ينادي', 'the decorator: logs then calls'), '#f7b23f');
    layer(156, 'double(5)', api.t('الدالة الأصلية، لم تتغيّر', 'the original function,  unchanged'), '#4ad2c0');
    LAB.viz.arrow(ctx, w * 0.5, 76, w * 0.5, 94, { color: 'rgba(247,178,63,.6)' });
    LAB.viz.arrow(ctx, w * 0.5, 136, w * 0.5, 154, { color: 'rgba(74,210,192,.6)' });
    var out = snap.out || [];
    LAB.viz.box(ctx, 20, h - 76, w - 40, 56, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, h - 62, api.t('سجل المزيّن', 'the decorator log'), { size: 9, color: '#40566f' });
    out.slice(0, 3).forEach(function (line, i) {
      LAB.viz.text(ctx, 30, h - 44 + i * 14, '› ' + line, { size: 9.5, color: '#bfe6dd', mono: true });
    });
    if (m.a) m.a.set(window.ProgLab.repr(snap.globals.a));
    if (m.b) m.b.set(window.ProgLab.repr(snap.globals.b));
  }
});
