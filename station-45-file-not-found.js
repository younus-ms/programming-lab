// المحطة 45 · المسارات: الملف مش موجود
// الفكرة: فتح ملف مش موجود بيرمي FileNotFoundError، والكود بيتعامل معاها.
// الرسم: شجرة مجلد، والملف بيظهر بعد الإنشاء.
LAB.def({
  num: 45, id: 'file-not-found', category: 'files',
  title: { ar: 'المسار: الملف مش موجود', en: 'Paths: the file is not there' },
  subtitle: { ar: 'FileNotFoundError', en: 'FileNotFoundError' },
  card: { ar: 'القراءة بتفترض إن الملف موجود. لو مش موجود، لازم خطة بديلة.', en: 'Reading assumes the file exists. If it does not, you need a fallback.' },
  fact: {
    ar: 'الفرق بين وضع القراءة والكتابة مهم: "r" بيفشل لو الملف مش موجود، و "w" بينشئه. عشان كده الكود اللي بيقرأ إعدادات أو بيانات لازم يتعامل مع غياب الملف: ينشئه بقيمة افتراضية، أو يوقف برسالة واضحة. الرسالة الغامضة «مفيش ملف» أسوأ من رسالة بتقول المسار المتوقع.',
    en: 'The difference between read and write mode matters: "r" fails when the file is missing, "w" creates it. So code that reads settings or data must handle absence: create it with a default, or stop with a clear message. A vague "no file" is worse than a message naming the expected path.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف أول محاولة فشلت، وبعدين الملف اتعمل وقرأ بنجاح.',
    en: '<b>Try this:</b> the first attempt fails, then the file is created and read successfully.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اكتب رسالة الخطأ وفيها المسار المتوقع. اللي هيقرأها بعد سنة هو أنت.',
    en: '<b>Takeaway:</b> put the expected path in the error message. The person reading it in a year is you.'
  },
  source: { label: 'Python docs, FileNotFoundError and open() modes', url: 'https://docs.python.org/3/library/functions.html#open' },
  ratio: 0.58,
  code: [
    'path = "settings.txt"',
    'text = ""',
    'try:',
    '    f = open(path, "r")',
    '    text = f.read()',
    '    f.close()',
    'except FileNotFoundError:',
    '    print("مفيش ملف إعدادات، بننشئ واحد")',
    '    f = open(path, "w")',
    '    f.write("theme=dark")',
    '    f.close()',
    '    text = "theme=dark"',
    'print(text)'
  ].join('\n'),
  metrics: [
    { key: 'exists', label: { ar: 'الملف موجود', en: 'file exists' } },
    { key: 'text', label: { ar: 'المحتوى', en: 'content' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var fs = snap.fs || {};
    var exists = Object.prototype.hasOwnProperty.call(fs, 'settings.txt');
    var failed = (snap.notes || []).some(function (n) { return n.kind === 'except'; });
    LAB.viz.title(ctx, 12, 14, api.t('شجرة مجلد العمل', 'the working folder'), '#6f8199');
    // المجلد
    LAB.viz.box(ctx, 20, 30, w - 40, 26, { fill: 'rgba(124,140,248,.10)', stroke: 'rgba(124,140,248,.4)', r: 5, label: '📁  ./', size: 10, color: '#c9d0ff', mono: true, align: 'left', labelX: 34 });
    // الملف
    LAB.viz.box(ctx, 44, 70, w - 80, 54, {
      fill: exists ? 'rgba(74,210,192,.12)' : 'rgba(60,20,24,.35)',
      stroke: exists ? 'rgba(74,210,192,.55)' : 'rgba(239,100,114,.5)', r: 6
    });
    LAB.viz.text(ctx, 56, 86, 'settings.txt', { size: 11, color: exists ? '#bff3ea' : '#ff9aa4', mono: true, bold: true });
    LAB.viz.text(ctx, 56, 106, exists ? (fs['settings.txt'] || []).join(' | ') : (failed ? api.t('مش موجود، المحاولة فشلت', 'missing,  the attempt failed') : api.t('لسه الحالة مش معروفة', 'state unknown yet')), { size: 10, color: exists ? '#bfe6dd' : '#ffb3bb', mono: true });
    // المسار
    LAB.viz.text(ctx, 20, 150, api.t('المسار المتوقع: ', 'expected path: ') + './settings.txt', { size: 10, color: '#6f8199', mono: true });
    LAB.viz.box(ctx, 20, h - 46, w - 40, 30, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: failed ? api.t('الخطأ اتمسك والبرنامج كمّل بخطة بديلة', 'the error was caught and the program continued with a fallback') : api.t('لسه بيحاول', 'still trying'), size: 10.5, color: failed ? '#ffd79a' : '#6f8199' });
    if (m.exists) m.exists.set(exists ? api.t('أيوه', 'yes') : api.t('لأ', 'no'));
    if (m.text) m.text.set(exists ? (fs['settings.txt'] || []).join(' ') : '·');
  }
});
