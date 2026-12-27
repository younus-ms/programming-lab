// المحطة 76 · قيصر: إزاحة بسيطة
// الفكرة: كل حرف بيتزحزح بعدد ثابت، وفك التشفير إزاحة معاكسة.
// الرسم: حلقة الحروف والأصل/المشفّر جنب بعض.
LAB.def({
  num: 76, id: 'caesar', category: 'crypto',
  title: { ar: 'شفرة قيصر: إزاحة بسيطة', en: 'The Caesar cipher: a simple shift' },
  subtitle: { ar: 'التشفير وفكّه', en: 'encrypt and decrypt' },
  card: { ar: 'زحزح كل حرف ٣ خطوات، وفكّه بزحزحة ٢٣، لكن ٢٥ مفتاح بس، يعني ينكسر بسهولة.', en: 'Shift each letter by three, undo with twenty-three,  but only 25 keys exist, so it breaks easily.' },
  fact: {
    ar: 'الشفرة دي بتستبدل كل حرف بحرف آخر بمسافة ثابتة. فيها مفتاح واحد (الإزاحة) و٢٥ احتمال بس، فممكن تجربهم كلهم في ثانية. عشان كده هي تعليمية مش آمنة: التشفير الحقيقي محتاج مفتاح كبير وخلط، مش إزاحة.',
    en: 'This cipher replaces each letter with another at a fixed distance. It has one key (the shift) and only 25 possibilities, so all of them can be tried in a second. That makes it educational, not secure: real encryption needs a large key and mixing, not a shift.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف النص المشفّر ثم النص اللي رجع بعد الفك، لازم يرجع زي الأصل.',
    en: '<b>Try this:</b> the ciphertext and the decrypted text: the second must match the original.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> عدد المفاتيح الممكنة هو أول مقياس لأمان أي تشفير. ٢٥ مفتاح = صفر أمان.',
    en: '<b>Takeaway:</b> the size of the key space is the first measure of security. 25 keys means no security.'
  },
  source: { label: 'Caesar cipher, key space of 25 and frequency analysis', url: 'https://en.wikipedia.org/wiki/Caesar_cipher' },
  ratio: 0.58,
  code: [
    'text = "HELLO"',
    'shift = 3',
    'cipher = ""',
    'for ch in text:',
    '    code = ord(ch) - 65',
    '    code = (code + shift) % 26',
    '    cipher = cipher + chr(code + 65)',
    '',
    'plain = ""',
    'for ch in cipher:',
    '    code = ord(ch) - 65',
    '    code = (code - shift + 26) % 26',
    '    plain = plain + chr(code + 65)',
    'print(cipher, plain)'
  ].join('\n'),
  metrics: [
    { key: 'keys', label: { ar: 'عدد المفاتيح', en: 'key space' } },
    { key: 'shift', label: { ar: 'الإزاحة', en: 'shift' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var text = snap.globals.text || '';
    var cipher = snap.globals.cipher || '';
    var plain = snap.globals.plain || '';
    var shift = snap.globals.shift || 0;
    LAB.viz.title(ctx, 12, 14, api.t('الأصل ← المشفّر ← المفكوك', 'original → ciphertext → decrypted'), '#6f8199');
    function row(y, label, str, color) {
      LAB.viz.text(ctx, 20, y - 8, label, { size: 9.5, color: '#6f8199' });
      var cw = Math.min(42, (w - 60) / Math.max(1, str.length));
      for (var i = 0; i < str.length; i++) {
        LAB.viz.box(ctx, 20 + i * cw + 2, y, cw - 4, 32, { fill: color + '22', stroke: color + '88', r: 5, label: str[i], size: 13, color: '#e7eefb', mono: true });
      }
    }
    row(44, api.t('الأصل', 'original'), text, '#4ad2c0');
    row(104, api.t('بعد الإزاحة +', 'shifted +') + shift, cipher, '#f7b23f');
    row(164, api.t('بعد الفك', 'decrypted'), plain, '#7c8cf8');
    LAB.viz.box(ctx, 20, h - 46, w - 40, 28, {
      fill: plain === text ? 'rgba(91,217,122,.10)' : 'rgba(60,20,24,.8)',
      stroke: plain === text ? 'rgba(91,217,122,.45)' : 'rgba(239,100,114,.5)', r: 6,
      label: plain === text ? api.t('الفك رجّع الأصل ✓', 'decryption returned the original ✓') : api.t('الفك ماطابقش', 'decryption did not match'),
      size: 10.5, color: plain === text ? '#b8f0c5' : '#ffb3bb'
    });
    if (m.keys) m.keys.set(25);
    if (m.shift) m.shift.set(shift);
  }
});
