// المحطة 37 · try/except: الخطة البديلة
// الفكرة: لما العملية تفشل، البرنامج بيكمّل بخطة بديلة بدل ما يقع.
// الرسم: مسارين · النجاح والبديل · والمضيء هو اللي اتنفّذ فعلًا.
LAB.def({
  num: 37, id: 'try-except', category: 'errors',
  title: { ar: 'try/except: خطة بديلة بدل الوقوع', en: 'try/except: a fallback instead of a crash' },
  subtitle: { ar: 'الاسترداد', en: 'recovery' },
  card: { ar: 'لو التحويل فشل، بنستخدم قيمة افتراضية ونكمّل، مش بنقفل البرنامج.', en: 'If the conversion fails we use a default and carry on,  we do not shut the program down.' },
  fact: {
    ar: 'البيانات الجاية من برّه (ملف، مستخدم، شبكة) مش مضمونة. try بيجرّب، و except بيمسك الخطأ المتوقع ويشغّل خطة بديلة، والبرنامج بيكمّل. المهم إن الخطة البديلة تكون قرار واضح: قيمة افتراضية؟ تسجيل الخطأ؟ إبلاغ المستخدم؟ الاختيار ده جزء من التصميم.',
    en: 'Data from outside (a file, a person, the network) is not guaranteed. try attempts, except catches the expected failure and runs a fallback, and the program continues. What matters is that the fallback is a deliberate decision: a default value? a logged error? a message to the person? That choice is design.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر النص لـ "42" وشوف المسار بيتغيّر من البديل للنجاح.',
    en: '<b>Try this:</b> change the text to "42" and watch the path switch from fallback to success.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> except من غير خطة بديلة مجرد تأجيل للخطأ. اكتب اللي بيحصل في الحالتين.',
    en: '<b>Takeaway:</b> an except without a fallback is just a postponed error. Write down what happens in both cases.'
  },
  source: { label: 'Python tutorial, handling exceptions', url: 'https://docs.python.org/3/tutorial/errors.html#handling-exceptions' },
  ratio: 0.56,
  code: [
    'raw = "12x"',
    'value = 0',
    'ok = False',
    'try:',
    '    value = int(raw)',
    '    ok = True',
    'except ValueError, e:',
    '    value = 0            # خطة بديلة',
    '    ok = False',
    'print(ok, value)',
    'total = value + 5',
    'print(total)'
  ].join('\n'),
  metrics: [
    { key: 'ok', label: { ar: 'نجح؟', en: 'ok' } },
    { key: 'val', label: { ar: 'القيمة', en: 'value' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var ok = g.ok === true;
    LAB.viz.title(ctx, 12, 14, api.t('مساران: نجاح أو خطة بديلة', 'two paths: success or fallback'), '#6f8199');
    LAB.viz.box(ctx, 20, 34, w * 0.3, 40, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'int("12x")', size: 11, color: '#dbe8fb', mono: true });
    // المساران
    LAB.viz.box(ctx, w * 0.42, 34, w * 0.5, 52, {
      fill: ok ? 'rgba(91,217,122,.14)' : 'rgba(16,28,42,.7)',
      stroke: ok ? 'rgba(91,217,122,.6)' : 'rgba(45,70,98,.6)', r: 7,
      label: api.t('نجاح: value = 12', 'success: value = 12'), size: 10.5, color: ok ? '#b8f0c5' : '#4c627d'
    });
    LAB.viz.box(ctx, w * 0.42, 96, w * 0.5, 52, {
      fill: !ok ? 'rgba(247,178,63,.14)' : 'rgba(16,28,42,.7)',
      stroke: !ok ? 'rgba(247,178,63,.6)' : 'rgba(45,70,98,.6)', r: 7,
      label: api.t('بديل: value = 0', 'fallback: value = 0'), size: 10.5, color: !ok ? '#ffd79a' : '#4c627d'
    });
    LAB.viz.arrow(ctx, 20 + w * 0.31, 54, w * 0.42 - 4, ok ? 56 : 116, { color: ok ? 'rgba(91,217,122,.7)' : 'rgba(247,178,63,.7)' });
    LAB.viz.text(ctx, 20, 76, 'except ValueError', { size: 9.5, color: '#6f8199', mono: true });
    // البرنامج كمّل
    LAB.viz.box(ctx, 20, h - 62, w - 40, 50, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.4)', r: 7 });
    LAB.viz.text(ctx, 32, h - 48, api.t('البرنامج كمّل', 'the program continued'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, 32, h - 28, 'value=' + window.ProgLab.repr(g.value) + '   total=' + window.ProgLab.repr(g.total), { size: 12, color: '#bff3ea', mono: true, bold: true });
    if (m.ok) m.ok.set(ok ? 'True' : 'False');
    if (m.val) m.val.set(window.ProgLab.repr(g.value));
  }
});
