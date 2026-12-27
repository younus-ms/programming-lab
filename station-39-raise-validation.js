// المحطة 39 · ارفع خطأ بنفسك: التحقق من المدخلات
// الفكرة: لو القيمة مش منطقية، ارفع خطأ واضح بدل ما تكمّل بقيمة غلط.
// الرسم: بوابة تحقق، والقيمة إما تعدي أو تترفض برسالة.
LAB.def({
  num: 39, id: 'raise-validation', category: 'errors',
  title: { ar: 'ارفع خطأ بنفسك: التحقق من المدخلات', en: 'Raise your own error: validating input' },
  subtitle: { ar: 'التحقق والرسائل', en: 'validation and messages' },
  card: { ar: 'عمر -5 مش منطقي. الأفضل ترفضه برسالة واضحة بدل ما تحسب بيه.', en: 'An age of −5 makes no sense. Better to reject it with a clear message than compute with it.' },
  fact: {
    ar: 'التحقق (validation) هو إنك تفحص القيمة قبل ما تستخدمها، وترمي خطأ برسالة تقول السبب. الخطأ الواضح بيوفّر ساعات تصحيح، لأنه بيقول «إيه الغلط وفين». الرسالة الغامضة بتسيب اللي بيستخدم الكود يخمّن.',
    en: 'Validation means checking a value before using it and raising an error whose message names the reason. A clear error saves hours of debugging because it says what is wrong and where. A vague message leaves the caller guessing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر العمر لـ 30 وشوف القيمة بتعدي من البوابة.',
    en: '<b>Try this:</b> change the age to 30 and watch the value pass the gate.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> ارفع الخطأ في أول مكان تعرف فيه إن القيمة غلط، مش بعد ما تفسد بيانات تانية.',
    en: '<b>Takeaway:</b> raise at the first point where you know the value is wrong, not after it has corrupted other data.'
  },
  source: { label: 'Python tutorial, raising exceptions', url: 'https://docs.python.org/3/tutorial/errors.html#raising-exceptions' },
  ratio: 0.56,
  code: [
    'def set_age(age):',
    '    if age < 0:',
    '        raise ValueError("العمر مينفعش يكون سالب")',
    '    if age > 130:',
    '        raise ValueError("العمر غير واقعي")',
    '    return age',
    '',
    'try:',
    '    value = set_age(-5)',
    'except ValueError, e:',
    '    print("مرفوض:", e.message)',
    '    value = None',
    'print(value)'
  ].join('\n'),
  metrics: [
    { key: 'val', label: { ar: 'القيمة المقبولة', en: 'accepted value' } },
    { key: 'rej', label: { ar: 'مرفوض؟', en: 'rejected' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var rejected = (snap.notes || []).some(function (n) { return n.kind === 'except'; });
    LAB.viz.title(ctx, 12, 14, api.t('بوابة التحقق', 'the validation gate'), '#6f8199');
    LAB.viz.box(ctx, 20, 34, w * 0.26, 40, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'age = -5', size: 11, color: '#dbe8fb', mono: true });
    LAB.viz.arrow(ctx, 20 + w * 0.27, 54, 20 + w * 0.38, 54, { color: rejected ? 'rgba(239,100,114,.7)' : 'rgba(91,217,122,.7)' });
    LAB.viz.box(ctx, 20 + w * 0.39, 34, w * 0.22, 40, { fill: 'rgba(124,140,248,.12)', stroke: 'rgba(124,140,248,.5)', r: 6, label: 'age < 0 ?', size: 10, color: '#c9d0ff', mono: true });
    // النتيجتان
    LAB.viz.box(ctx, 20 + w * 0.65, 26, w * 0.32, 30, { fill: rejected ? 'rgba(16,28,42,.7)' : 'rgba(91,217,122,.14)', stroke: rejected ? 'rgba(45,70,98,.6)' : 'rgba(91,217,122,.6)', r: 5, label: api.t('مقبول', 'accepted'), size: 10, color: rejected ? '#4c627d' : '#b8f0c5' });
    LAB.viz.box(ctx, 20 + w * 0.65, 62, w * 0.32, 30, { fill: rejected ? 'rgba(239,100,114,.18)' : 'rgba(16,28,42,.7)', stroke: rejected ? 'rgba(239,100,114,.7)' : 'rgba(45,70,98,.6)', r: 5, label: api.t('مرفوض برسالة', 'rejected with a message'), size: 10, color: rejected ? '#ffb3bb' : '#4c627d' });
    // الرسالة الحقيقية
    var msg = '';
    (snap.out || []).forEach(function (line) { if (line.indexOf('مرفوض') >= 0) msg = line; });
    LAB.viz.box(ctx, 20, 118, w - 40, 52, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(239,100,114,.4)', r: 7 });
    LAB.viz.text(ctx, 32, 134, api.t('الرسالة اللي وصلت', 'the message that arrived'), { size: 9, color: '#40566f' });
    LAB.viz.text(ctx, 32, 154, msg || api.t('(لسه مفيش)', '(not yet)'), { size: 11.5, color: msg ? '#ffb3bb' : '#4c627d' });
    LAB.viz.text(ctx, 20, h - 22, api.t('الرسالة بتقول السبب، مش «خطأ في السطر 3»', 'the message names the reason,  not "error on line 3"'), { size: 10, color: '#8fa7c2' });
    if (m.val) m.val.set(window.ProgLab.repr(g.value));
    if (m.rej) m.rej.set(rejected ? api.t('أيوه', 'yes') : api.t('لأ', 'no'));
  }
});
