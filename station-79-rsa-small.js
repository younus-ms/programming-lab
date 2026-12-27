// المحطة 79 · المفتاح العام: تشفير بمفتاح وفك بمفتاح تاني
// الفكرة: RSA صغير: مفتاح للتشفير (عام) ومفتاح للفك (خاص)، والربط رياضيات.
// الرسم: طرفان بمفتاحين، والقيمة بتتحوّل ذهابًا وعودة.
LAB.def({
  num: 79, id: 'rsa-small', category: 'crypto',
  title: { ar: 'المفتاح العام: قفل بمفتاح وفتح بآخر', en: 'Public key: lock with one key, open with another' },
  subtitle: { ar: 'RSA بأرقام صغيرة', en: 'RSA with small numbers' },
  card: { ar: 'التشفير بـ e والفك بـ d. اللي معاه e يقدر يبعت لك، ومايقدرش يفك رسايلك.', en: 'Encrypt with e, decrypt with d. Anyone with e can write to you, and cannot read your mail.' },
  fact: {
    ar: 'RSA بيعتمد على إن ضرب عددين كبيرين سهل، لكن تحليل الناتج لعوامله صعب. الكود هنا بأرقام صغيرة (n=187) عشان تشوف الخطوات، وده غير آمن تمامًا: نفس الحساب بأرقام 2048 بت هو المستخدم فعليًا. العملية الأساسية هي الأس المعياري المتكرر.',
    en: 'RSA relies on multiplying two large primes being easy and factoring the product being hard. The code uses tiny numbers (n = 187) so you can follow it, completely insecure; real use is the same arithmetic at 2048 bits. The core operation is modular exponentiation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الرسالة بعد التشفير وبعد الفك، لازم ترجع زي الأصل.',
    en: '<b>Try this:</b> the message after encryption and after decryption, the second must match the original.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الأمان هنا في حجم الأرقام، مش في الفكرة. 187 ينكسر في لمح البصر.',
    en: '<b>Takeaway:</b> the security is in the size of the numbers, not the idea. 187 breaks instantly.'
  },
  source: { label: 'RSA, modular exponentiation, key sizes and factoring difficulty', url: 'https://en.wikipedia.org/wiki/RSA_(cryptosystem)' },
  ratio: 0.58,
  code: [
    'p = 17',
    'q = 11',
    'n = p * q',
    'phi = (p - 1) * (q - 1)',
    'e = 7',
    'd = 23',
    'message = 88',
    '',
    'def power_mod(base, exp, mod):',
    '    result = 1',
    '    for i in range(exp):',
    '        result = (result * base) % mod',
    '    return result',
    '',
    'cipher = power_mod(message, e, n)',
    'back = power_mod(cipher, d, n)',
    'print(n, cipher, back)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'n', en: 'n' } },
    { key: 'c', label: { ar: 'المشفّر', en: 'cipher' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('طرفان: مفتاح عام ومفتاح خاص', 'two sides: a public and a private key'), '#6f8199');
    // المرسل
    LAB.viz.box(ctx, 16, 40, w * 0.3, 96, { fill: 'rgba(74,210,192,.10)', stroke: 'rgba(74,210,192,.45)', r: 8 });
    LAB.viz.text(ctx, 28, 58, api.t('المرسل', 'sender'), { size: 10.5, color: '#bff3ea', bold: true });
    LAB.viz.text(ctx, 28, 80, 'e = ' + (g.e || 0), { size: 11, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, 28, 100, 'n = ' + (g.n || 0), { size: 11, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, 28, 120, api.t('(المفتاح العام)', '(public key)'), { size: 9, color: '#6f8199' });
    // المستقبل
    LAB.viz.box(ctx, w - 16 - w * 0.3, 40, w * 0.3, 96, { fill: 'rgba(124,140,248,.10)', stroke: 'rgba(124,140,248,.45)', r: 8 });
    LAB.viz.text(ctx, w - 28 - w * 0.3 + 12, 58, api.t('المستقبل', 'receiver'), { size: 10.5, color: '#c9d0ff', bold: true });
    LAB.viz.text(ctx, w - 28 - w * 0.3 + 12, 80, 'd = ' + (g.d || 0), { size: 11, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, w - 28 - w * 0.3 + 12, 100, api.t('(المفتاح الخاص)', '(private key)'), { size: 9, color: '#6f8199' });
    // المسار
    LAB.viz.arrow(ctx, w * 0.32, 74, w * 0.62, 74, { color: 'rgba(247,178,63,.7)', label: api.t('تشفير', 'encrypt'), size: 9 });
    LAB.viz.box(ctx, w * 0.4, 88, w * 0.2, 34, { fill: 'rgba(247,178,63,.14)', stroke: 'rgba(247,178,63,.5)', r: 6, label: 'c = ' + (g.cipher == null ? '·' : g.cipher), size: 11, color: '#ffd79a', mono: true });
    LAB.viz.arrow(ctx, w * 0.62, 130, w * 0.32, 130, { color: 'rgba(124,140,248,.7)', label: api.t('فك', 'decrypt'), size: 9 });
    LAB.viz.box(ctx, 20, h - 50, w - 40, 32, {
      fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.4)', r: 6,
      label: api.t('الرسالة: ', 'message: ') + window.ProgLab.repr(g.message) + api.t('  → مشفّرة: ', '  → cipher: ') + window.ProgLab.repr(g.cipher) + api.t('  → مفكوكة: ', '  → back: ') + window.ProgLab.repr(g.back),
      size: 10.5, color: '#bff3ea', mono: true
    });
    if (m.n) m.n.set(g.n || 0);
    if (m.c) m.c.set(g.cipher == null ? '·' : g.cipher);
  }
});
