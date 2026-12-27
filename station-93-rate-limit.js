// المحطة 93 · محدّد المعدل: دلو الرموز
// الفكرة: كل طلب بياخد رمز؛ لو الدلو فاضي، الطلب بيُرفض لحد ما الرموز تتجدد.
// الرسم: دلو رموز بينقص ويزيد مع الوقت.
LAB.def({
  num: 93, id: 'rate-limit', category: 'mixed',
  title: { ar: 'محدّد المعدل: دلو الرموز', en: 'Rate limiting: the token bucket' },
  subtitle: { ar: 'السعة والتجديد', en: 'capacity and refill' },
  card: { ar: 'الدلو بيشيل ٣ رموز، وبيتجدد رمز كل خطوة. طلب بدون رمز بيترفض.', en: 'The bucket holds three tokens and refills one per step. A request with no token is refused.' },
  fact: {
    ar: 'دلو الرموز بيسمح بدفعة قصيرة (لحد سعة الدلو) وبعدها بيحدّ المعدل للتجديد. ده أفضل من عدّاد ثابت لأنه بيسمح بالانفجارات الطبيعية، وبيحمي الخدمة في نفس الوقت. الكود هنا بيمشي على جدول طلبات وخطوات زمنية ويعدّ الرفض فعلًا.',
    en: 'A token bucket allows a short burst (up to the bucket size) and then limits to the refill rate. That beats a fixed counter because it tolerates natural bursts while still protecting the service. The code walks a schedule of requests and time steps and counts refusals for real.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد السعة لـ 5 وشوف عدد الرفض بيقل.',
    en: '<b>Try this:</b> raise the capacity to 5 and watch refusals fall.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> السعة بتحدد الانفجار المسموح، والتجديد بيحدد المعدل المستقر. الاتنين قرار تصميم.',
    en: '<b>Takeaway:</b> capacity sets the allowed burst, refill sets the steady rate. Both are design decisions.'
  },
  source: { label: 'Token bucket, burst capacity and refill rate', url: 'https://en.wikipedia.org/wiki/Token_bucket' },
  ratio: 0.56,
  code: [
    'capacity = 3',
    'tokens = 3',
    'refused = 0',
    'served = 0',
    'events = ["req", "req", "req", "req", "tick", "req", "tick", "req", "req"]',
    'for e in events:',
    '    if e == "tick":',
    '        if tokens < capacity:',
    '            tokens = tokens + 1',
    '    else:',
    '        if tokens > 0:',
    '            tokens = tokens - 1',
    '            served = served + 1',
    '        else:',
    '            refused = refused + 1',
    'print(served, refused, tokens)'
  ].join('\n'),
  metrics: [
    { key: 's', label: { ar: 'خدمة', en: 'served' } },
    { key: 'r', label: { ar: 'رفض', en: 'refused' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var tokens = snap.globals.tokens || 0;
    var cap = snap.globals.capacity || 3;
    LAB.viz.title(ctx, 12, 14, api.t('الدلو: كل رمز = طلب مسموح', 'the bucket: one token per allowed request'), '#6f8199');
    var cw = Math.min(64, (w - 120) / cap);
    var x0 = (w - cw * cap) / 2;
    for (var i = 0; i < cap; i++) {
      var full = i < tokens;
      LAB.viz.box(ctx, x0 + i * cw + 4, 46, cw - 8, 50, {
        fill: full ? 'rgba(110,231,215,.30)' : 'rgba(16,28,42,.9)',
        stroke: full ? 'rgba(110,231,215,.8)' : 'rgba(45,70,98,.8)', r: 8,
        label: full ? '●' : '', size: 16, color: '#bff3ea'
      });
    }
    LAB.viz.text(ctx, w / 2, 118, api.t('رموز متاحة: ', 'tokens: ') + tokens + ' / ' + cap, { size: 11, color: '#bff3ea', align: 'center', mono: true });
    LAB.viz.box(ctx, 20, 140, w - 40, 40, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, 156, api.t('الأحداث: ', 'events: ') + (snap.globals.events || []).join(' · '), { size: 9.5, color: '#8fa7c2', mono: true });
    LAB.viz.box(ctx, 20, h - 76, (w - 50) / 2, 34, { fill: 'rgba(91,217,122,.10)', stroke: 'rgba(91,217,122,.45)', r: 6, label: api.t('خدمة: ', 'served: ') + (snap.globals.served || 0), size: 11, color: '#b8f0c5', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 76, (w - 50) / 2, 34, { fill: 'rgba(239,100,114,.10)', stroke: 'rgba(239,100,114,.45)', r: 6, label: api.t('رفض: ', 'refused: ') + (snap.globals.refused || 0), size: 11, color: '#ffb3bb', mono: true });
    LAB.viz.text(ctx, 20, h - 26, api.t('الرفض بيحمي الخدمة، والرسالة للمستخدم لازم تقول إمتى يجرب تاني', 'refusal protects the service,  the reply must say when to retry'), { size: 10, color: '#6f8199' });
    if (m.s) m.s.set(snap.globals.served || 0);
    if (m.r) m.r.set(snap.globals.refused || 0);
  }
});
