// المحطة 77 · XOR: نفس العملية بتقفل وبتفتح
// الفكرة: XOR بالمفتاح بيشفّر، وXOR بنفس المفتاح بيرجّع الأصل.
// الرسم: بتات قبل وبعد، والمفتاح بينهم.
LAB.def({
  num: 77, id: 'xor-cipher', category: 'crypto',
  title: { ar: 'XOR: نفس العملية بتقفل وبتفتح', en: 'XOR: the same operation locks and unlocks' },
  subtitle: { ar: 'البتات والمفتاح', en: 'bits and the key' },
  card: { ar: 'a XOR k ثم XOR k تاني = a. العملية عكس نفسها، وده أساس تشفير كتير.', en: 'a XOR k, then XOR k again, gives a back. The operation is its own inverse,  the basis of much encryption.' },
  fact: {
    ar: 'XOR بيرجّع 1 لو البتان مختلفين و0 لو متساويين. لو ضربت الناتج في نفس المفتاح، البتات ترجع لأصلها. الخطر: لو استخدمت نفس المفتاح على رسائل كتير، أو المفتاح أقصر من الرسالة واتكرر، التحليل بيكشف النمط. التشفير الحقيقي (AES) بيستخدم XOR جوه بنية خلط كبيرة، مش لوحده.',
    en: 'XOR gives 1 when the bits differ and 0 when they match. Apply the same key again and the bits return. The danger: reuse one key across many messages, or repeat a short key, and patterns leak. Real encryption (AES) uses XOR inside a large mixing structure, never alone.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف البتات: كل بت في المشفّر = الأصل XOR المفتاح، وفك التشفير بيرجّعها.',
    en: '<b>Try this:</b> each ciphertext bit is the plaintext bit XOR the key bit, and decryption restores it.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> XOR أداة، مش تشفير. الأمان بييجي من إدارة المفاتيح والخلط، مش من العملية نفسها.',
    en: '<b>Takeaway:</b> XOR is a tool, not a cipher. Security comes from key management and mixing, not the operation alone.'
  },
  source: { label: 'XOR cipher, self-inverse property and its weaknesses', url: 'https://en.wikipedia.org/wiki/XOR_cipher' },
  ratio: 0.58,
  code: [
    'text = "Hi"',
    'key = 42',
    'enc = []',
    'for ch in text:',
    '    enc.append(ord(ch) ^ key)',
    'dec = ""',
    'for v in enc:',
    '    dec = dec + chr(v ^ key)',
    'print(enc, dec)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'حروف', en: 'characters' } },
    { key: 'ok', label: { ar: 'رجّع الأصل', en: 'round-trip' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var text = snap.globals.text || '';
    var key = snap.globals.key || 0;
    var enc = snap.globals.enc || [];
    var dec = snap.globals.dec || '';
    LAB.viz.title(ctx, 12, 14, api.t('بتات: الأصل XOR المفتاح = المشفّر', 'bits: plaintext XOR key = ciphertext'), '#6f8199');
    var bw = Math.min(22, (w - 160) / 8);
    function bits(y, label, value, color) {
      LAB.viz.text(ctx, 20, y + 10, label, { size: 9.5, color: '#6f8199', mono: true });
      var s = (value & 255).toString(2).padStart(8, '0');
      for (var i = 0; i < 8; i++) {
        var on = s[i] === '1';
        LAB.viz.box(ctx, 110 + i * (bw + 4), y, bw, 20, { fill: on ? color + '44' : 'rgba(16,28,42,.9)', stroke: color + '88', r: 3, label: s[i], size: 9, color: on ? '#fff' : '#40566f', mono: true });
      }
    }
    var first = text.length ? text.charCodeAt(0) : 0;
    bits(36, api.t('الأصل', 'plain'), first, '#4ad2c0');
    bits(66, 'XOR ' + key, key, '#f7b23f');
    bits(96, api.t('المشفّر', 'cipher'), enc.length ? enc[0] : 0, '#ef6472');
    bits(126, api.t('بعد الفك', 'decrypt'), dec.length ? dec.charCodeAt(0) : 0, '#7c8cf8');
    LAB.viz.box(ctx, 20, h - 46, w - 40, 28, {
      fill: dec === text ? 'rgba(91,217,122,.10)' : 'rgba(60,20,24,.8)',
      stroke: dec === text ? 'rgba(91,217,122,.45)' : 'rgba(239,100,114,.5)', r: 6,
      label: api.t('النص: ', 'text: ') + text + api.t('   → مشفّر: ', '   → cipher: ') + enc.join(',') + api.t('   → مفكوك: ', '   → back: ') + dec,
      size: 10, color: dec === text ? '#b8f0c5' : '#ffb3bb', mono: true
    });
    if (m.n) m.n.set(text.length);
    if (m.ok) m.ok.set(dec === text ? api.t('أيوه', 'yes') : api.t('لأ', 'no'));
  }
});
