// المحطة 80 · السلامة: تعديل حرف بيكشف نفسه
// الفكرة: بصمة الرسالة بتتغيّر لو أي حرف اتغيّر، فالمستقبل بيكشف التلاعب.
// الرسم: رسالة أصلية وبصمتها، ثم نسخة معدّلة وبصمة مختلفة.
LAB.def({
  num: 80, id: 'integrity', category: 'crypto',
  title: { ar: 'السلامة: تعديل حرف بيكشف نفسه', en: 'Integrity: one changed letter shows itself' },
  subtitle: { ar: 'البصمة والتحقق', en: 'fingerprint and verification' },
  card: { ar: 'البصمة بتُحسب قبل الإرسال وتُقارن بعده، أي فرق معناه الرسالة اتغيّرت.', en: 'A fingerprint is computed before sending and compared after,  any difference means the message changed.' },
  fact: {
    ar: 'التحقق من السلامة مش تشفير: الرسالة ممكن تكون مقروءة، لكن البصمة بتضمن إنها ماجاتش معدّلة. البصمة هنا بسيطة (مبلغ رقمي)، والبصمات الحقيقية (SHA-256) مصممة بحيث تغيير بت واحد يغيّر نص البصمة، وده اللي اسمه تأثير الانهيار. لاحظ إن بصمة بسيطة زي دي ممكن تتلاعب، فالتوقيع الرقمي بيستخدم مفتاح.',
    en: 'Integrity checking is not encryption: the message may be readable, yet the fingerprint proves it arrived unmodified. The fingerprint here is simple (a checksum); real ones (SHA-256) are designed so one changed bit changes half the output, the avalanche effect. Note that a simple checksum can be forged, which is why a digital signature uses a key.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر حرف في الرسالة وشوف البصمة بتختلف تمامًا.',
    en: '<b>Try this:</b> change one letter and watch the fingerprint change completely.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> البصمة بتكشف الغلط، والتوقيع بيثبت المصدر. الاتنين مش نفس الحاجة.',
    en: '<b>Takeaway:</b> a fingerprint detects change; a signature proves origin. They are not the same thing.'
  },
  source: { label: 'Cryptographic hash functions, avalanche effect and integrity checks', url: 'https://en.wikipedia.org/wiki/Cryptographic_hash_function' },
  ratio: 0.58,
  code: [
    'def fingerprint(text):',
    '    h = 17',
    '    for ch in text:',
    '        h = (h * 33 + ord(ch)) % 100000',
    '    return h',
    '',
    'sent = "transfer 100"',
    'stamp = fingerprint(sent)',
    'received = "transfer 900"',
    'check = fingerprint(received)',
    'ok = stamp == check',
    'print(stamp, check, ok)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'بصمة الأصل', en: 'sent stamp' } },
    { key: 'b', label: { ar: 'بصمة الواصل', en: 'received stamp' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var ok = g.ok === true;
    LAB.viz.title(ctx, 12, 14, api.t('البصمة قبل وبعد', 'the fingerprint before and after'), '#6f8199');
    function block(x, y, label, text, stamp, color) {
      LAB.viz.box(ctx, x, y, (w - 60) / 2, 96, { fill: 'rgba(16,28,42,.92)', stroke: color + '55', r: 8 });
      LAB.viz.text(ctx, x + 12, y + 18, label, { size: 10, color: color, bold: true });
      LAB.viz.text(ctx, x + 12, y + 42, text, { size: 11, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, x + 12, y + 68, api.t('البصمة: ', 'stamp: ') + stamp, { size: 12, color: color, mono: true, bold: true });
    }
    block(20, 34, api.t('المرسل', 'sent'), g.sent || '', g.stamp == null ? '·' : g.stamp, '#4ad2c0');
    block(40 + (w - 60) / 2, 34, api.t('الواصل', 'received'), g.received || '', g.check == null ? '·' : g.check, '#ef6472');
    // المقارنة
    LAB.viz.text(ctx, w / 2, 152, ok ? '=' : '≠', { size: 26, color: ok ? '#5bd97a' : '#ef6472', align: 'center', bold: true });
    LAB.viz.box(ctx, 20, h - 54, w - 40, 36, {
      fill: ok ? 'rgba(91,217,122,.10)' : 'rgba(60,20,24,.85)',
      stroke: ok ? 'rgba(91,217,122,.5)' : 'rgba(239,100,114,.55)', r: 7,
      label: ok ? api.t('البصمتان متطابقتان: الرسالة وصلت زي ما هي', 'fingerprints match: the message arrived unchanged') : api.t('البصمتان مختلفتان: الرسالة اتغيّرت في الطريق', 'fingerprints differ: the message changed in transit'),
      size: 10.5, color: ok ? '#b8f0c5' : '#ffb3bb'
    });
    if (m.a) m.a.set(g.stamp == null ? '·' : g.stamp);
    if (m.b) m.b.set(g.check == null ? '·' : g.check);
  }
});
