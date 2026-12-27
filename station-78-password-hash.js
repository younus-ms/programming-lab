// المحطة 78 · تخزين كلمات السر: هاش وملح
// الفكرة: بنخزّن الهاش مش كلمة السر، والملح بيمنع تطابق الهاشات لنفس الكلمة.
// الرسم: مستخدمان بنفس الكلمة وملحين مختلفين ونتيجتين مختلفتين.
LAB.def({
  num: 78, id: 'password-hash', category: 'crypto',
  title: { ar: 'كلمات السر: هاش وملح', en: 'Passwords: hash and salt' },
  subtitle: { ar: 'الهاش أحادي الاتجاه', en: 'one-way hashing' },
  card: { ar: 'بنخزّن الهاش مش الكلمة. والملح بيمنع إن اتنين بنفس الكلمة يبانوا متطابقين.', en: 'We store the hash, not the password. A salt stops two identical passwords from looking identical.' },
  fact: {
    ar: 'الهاش دالة اتجاه واحد: من الكلمة تطلع بصمة، ومفيش رجوع. لو قاعدة البيانات اتسرّبت، المهاجم مش بيلاقي كلمات السر، بيلاقي بصمات. لكن بدون ملح، كلمتان متطابقتان بيطلعوا نفس البصمة، والجداول الجاهزة (rainbow tables) بتكسر البصمات الشائعة. الملح قيمة عشوائية لكل مستخدم بتتخزّن مع البصمة.',
    en: 'A hash is one-way: a password produces a fingerprint and cannot be reversed. If the database leaks, the attacker gets fingerprints, not passwords. Without a salt, two identical passwords produce the same fingerprint, and precomputed rainbow tables break common ones. A salt is a random per-user value stored beside the hash.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> الكلمة واحدة للاتنين، والبصمة مختلفة بسبب الملح.',
    en: '<b>Try this:</b> the password is the same for both users, and the fingerprints differ because of the salt.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> ممنوع تخزين كلمة السر كنص. هاش + ملح + دالة بطيئة (bcrypt/argon2) هي القاعدة.',
    en: '<b>Takeaway:</b> never store a password as text. Hash + salt + a slow function (bcrypt/argon2) is the rule.'
  },
  source: { label: 'OWASP Password Storage Cheat Sheet, salting and slow hashes', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
  ratio: 0.58,
  code: [
    'def simple_hash(text):',
    '    h = 7',
    '    for ch in text:',
    '        h = (h * 31 + ord(ch)) % 100000',
    '    return h',
    '',
    'password = "secret123"',
    'salt_a = "x9"',
    'salt_b = "k2"',
    'hash_a = simple_hash(salt_a + password)',
    'hash_b = simple_hash(salt_b + password)',
    'no_salt = simple_hash(password)',
    'print(hash_a, hash_b, no_salt)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'هاش المستخدم A', en: 'hash A' } },
    { key: 'b', label: { ar: 'هاش المستخدم B', en: 'hash B' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('نفس الكلمة، بصمتان مختلفتان', 'one password, two different fingerprints'), '#6f8199');
    function card(x, label, salt, hash, color) {
      LAB.viz.box(ctx, x, 34, (w - 60) / 2, h - 120, { fill: 'rgba(16,28,42,.92)', stroke: color + '55', r: 8 });
      LAB.viz.text(ctx, x + 12, 52, label, { size: 11, color: color, bold: true });
      LAB.viz.text(ctx, x + 12, 76, api.t('الكلمة: ', 'password: ') + 'secret123', { size: 10, color: '#dbe8fb', mono: true });
      LAB.viz.text(ctx, x + 12, 98, api.t('الملح: ', 'salt: ') + salt, { size: 10, color: '#f7b23f', mono: true });
      LAB.viz.text(ctx, x + 12, 122, api.t('المخزّن: ', 'stored: '), { size: 9.5, color: '#6f8199' });
      LAB.viz.text(ctx, x + 12, 142, String(hash), { size: 14, color: color, mono: true, bold: true });
    }
    card(20, api.t('مستخدم A', 'user A'), 'x9', g.hash_a, '#4ad2c0');
    card(40 + (w - 60) / 2, api.t('مستخدم B', 'user B'), 'k2', g.hash_b, '#7c8cf8');
    LAB.viz.box(ctx, 20, h - 74, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('بدون ملح: ', 'without salt: ') + g.no_salt + api.t('  ← نفس البصمة لأي مستخدم بنفس الكلمة', '  ← the same fingerprint for anyone with that password'), size: 9.5, color: '#ff9aa4', mono: true });
    LAB.viz.text(ctx, 20, h - 34, api.t('الملح بيخلي كل بصمة فريدة، فجداول الكسر الجاهزة مابتشتغلش', 'the salt makes each fingerprint unique, so precomputed tables fail'), { size: 10, color: '#8fa7c2' });
    if (m.a) m.a.set(g.hash_a == null ? '·' : g.hash_a);
    if (m.b) m.b.set(g.hash_b == null ? '·' : g.hash_b);
  }
});
