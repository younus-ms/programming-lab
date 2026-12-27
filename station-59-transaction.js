// المحطة 59 · المعاملة: الكل أو لا شيء
// الفكرة: المعاملة بتجمّع عمليات، ولو واحدة فشلت، الكل بيترجع (rollback).
// الرسم: سجل عمليات، وخط فاصل عند نقطة التراجع.
LAB.def({
  num: 59, id: 'transaction', category: 'db',
  title: { ar: 'المعاملة: الكل أو لا شيء', en: 'A transaction: all of it or none of it' },
  subtitle: { ar: 'commit و rollback', en: 'commit and rollback' },
  card: { ar: 'تحويل فلوس: خصم من حساب وإضافة لتاني. لو الإضافة فشلت، الخصم لازم يترجع.', en: 'A money transfer: debit one account, credit another. If the credit fails, the debit must be undone.' },
  fact: {
    ar: 'المعاملة (transaction) بتضمن أربع خصائص: الذرّية (كلها أو لا شيء)، والاتساق (من حالة صحيحة لحالة صحيحة)، والعزل (المعاملات المتوازية مابتشوفش نص شغل بعض)، والدوام (بعد commit البيانات بتفضل). الكود هنا بيوري الذرّية: خصم نجح، إضافة فشلت، فرجعنا الخصم.',
    en: 'A transaction guarantees four things: atomicity (all or nothing), consistency (valid state to valid state), isolation (concurrent transactions do not see half-work), and durability (after commit the data stays). The code here shows atomicity: the debit succeeded, the credit failed, so the debit was rolled back.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ الرصيدين في الآخر: رجعوا لحالتهم قبل المحاولة.',
    en: '<b>Try this:</b> check the two balances at the end: both are back to their pre-attempt state.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> أي عملية بتمسّ أكثر من مكان محتاجة معاملة، وإلا هتسيب بيانات نص-صحيحة.',
    en: '<b>Takeaway:</b> anything touching more than one place needs a transaction, or it leaves half-correct data.'
  },
  source: { label: 'PostgreSQL docs, transactions and ACID', url: 'https://www.postgresql.org/docs/current/tutorial-transactions.html' },
  ratio: 0.58,
  code: [
    'a = 100',
    'b = 50',
    'amount = 120',
    'log = []',
    'a = a - amount',
    'log.append("debit a")',
    'ok = b >= 0',
    'if amount > 60:',
    '    ok = False',
    'if ok == False:',
    '    a = a + amount      # rollback',
    '    log.append("rollback")',
    'else:',
    '    b = b + amount',
    '    log.append("commit")',
    'print(a, b, log)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'رصيد a', en: 'balance a' } },
    { key: 'b', label: { ar: 'رصيد b', en: 'balance b' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var log = Array.isArray(g.log) ? g.log : [];
    LAB.viz.title(ctx, 12, 14, api.t('سجل المعاملة', 'the transaction log'), '#6f8199');
    var rh = Math.min(34, (h - 90) / Math.max(1, log.length + 1));
    log.forEach(function (step, i) {
      var y = 34 + i * rh;
      var isRollback = step === 'rollback';
      var isCommit = step === 'commit';
      LAB.viz.box(ctx, 20, y, w - 40, rh - 6, {
        fill: isRollback ? 'rgba(239,100,114,.14)' : isCommit ? 'rgba(91,217,122,.14)' : 'rgba(16,28,42,.9)',
        stroke: isRollback ? 'rgba(239,100,114,.55)' : isCommit ? 'rgba(91,217,122,.55)' : 'rgba(45,70,98,.8)', r: 5,
        label: step + (isRollback ? api.t('  ← تراجع', '  ← rollback') : isCommit ? api.t('  ← تثبيت', '  ← commit') : ''),
        size: 10.5, color: isRollback ? '#ffb3bb' : isCommit ? '#b8f0c5' : '#a9bad2', mono: true
      });
    });
    // الأرصدة
    LAB.viz.box(ctx, 20, h - 66, (w - 50) / 2, 40, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.4)', r: 6, label: 'a = ' + window.ProgLab.repr(g.a), size: 12, color: '#bff3ea', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 66, (w - 50) / 2, 40, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(124,140,248,.4)', r: 6, label: 'b = ' + window.ProgLab.repr(g.b), size: 12, color: '#c9d0ff', mono: true });
    LAB.viz.text(ctx, 20, h - 14, api.t('الرصيدان رجعوا لحالتهم الأصلية، مفيش فلوس ضاعت', 'both balances are back to their original state,  no money lost'), { size: 10, color: '#8fa7c2' });
    if (m.a) m.a.set(window.ProgLab.repr(g.a));
    if (m.b) m.b.set(window.ProgLab.repr(g.b));
  }
});
