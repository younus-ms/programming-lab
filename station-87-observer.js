// المحطة 87 · المراقب: تغيير واحد بيبلّغ الكل
// الفكرة: الكائن بيتغيّر، وبيبلّغ قائمة المشتركين من غير ما يعرفهم بالاسم.
// الرسم: كائن في النص، وأسهم إشعار لكل مشترك.
LAB.def({
  num: 87, id: 'observer', category: 'patterns',
  title: { ar: 'المراقب: تغيير واحد بيبلّغ الكل', en: 'Observer: one change notifies everyone' },
  subtitle: { ar: 'الاشتراك والإشعار', en: 'subscribe and notify' },
  card: { ar: 'المخزن بيبلّغ المشتركين لما يتغيّر، من غير ما يعرفهم، فتقدر تضيف مستمع جديد بسهولة.', en: 'The store notifies its subscribers on change without knowing them,  so adding a new listener is easy.' },
  fact: {
    ar: 'نمط المراقب بيفصل «اللي بيحصل» عن «مين عايز يعرف». المخزن بيحتفظ بقائمة دوال، وبيناديها كلها عند التغيير. الفايدة: تقدر تضيف عرض جديد (سجل، شاشة، تنبيه) من غير تعديل المخزن. الخطر: لو المشتركين كتير أو الإشعار اتكرر، الأداء بيتأثر، وترتيب الإشعارات مش مضمون.',
    en: 'The observer pattern separates what happens from who wants to know. The store keeps a list of functions and calls them all on change. The win: add a new view (log, screen, alert) without touching the store. The risk: many subscribers or repeated notifications hurt performance, and notification order is not guaranteed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف المخزن غيّر قيمته مرة، وكل المشتركين استقبلوا.',
    en: '<b>Try this:</b> the store changed once and every subscriber received it.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> المراقب بيحوّل «نادِ كل واحد» لـ«سجّل نفسك»، فالكود القديم مابيتعدّلش.',
    en: '<b>Takeaway:</b> observer turns "call everyone" into "register yourself", so old code stays untouched.'
  },
  source: { label: 'Observer pattern, subject, subscribers and notification', url: 'https://refactoring.guru/design-patterns/observer' },
  ratio: 0.56,
  code: [
    'subscribers = []',
    '',
    'def log_change(value):',
    '    print("log:", value)',
    '    return 0',
    '',
    'def show_badge(value):',
    '    print("badge:", value)',
    '    return 0',
    '',
    'subscribers.append(log_change)',
    'subscribers.append(show_badge)',
    '',
    'def set_price(value):',
    '    for s in subscribers:',
    '        s(value)',
    '    return value',
    '',
    'set_price(120)',
    'print(len(subscribers))'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'مشتركين', en: 'subscribers' } },
    { key: 'notified', label: { ar: 'إشعارات', en: 'notifications' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var subs = snap.globals.subscribers || [];
    var out = snap.out || [];
    LAB.viz.title(ctx, 12, 14, api.t('المخزن بيبلّغ المشتركين', 'the store notifies its subscribers'), '#6f8199');
    LAB.viz.box(ctx, w / 2 - 80, 34, 160, 54, { fill: 'rgba(242,161,192,.12)', stroke: 'rgba(242,161,192,.5)', r: 8 });
    LAB.viz.text(ctx, w / 2, 54, 'store', { size: 11, color: '#f2a1c0', align: 'center', mono: true, bold: true });
    LAB.viz.text(ctx, w / 2, 74, 'set_price(120)', { size: 9.5, color: '#8fa7c2', align: 'center', mono: true });
    subs.forEach(function (s, i) {
      var x = w * (i + 1) / (subs.length + 1);
      var y = 140;
      LAB.viz.arrow(ctx, w / 2, 92, x, y - 6, { color: 'rgba(242,161,192,.6)' });
      LAB.viz.box(ctx, x - 62, y, 124, 46, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 7, label: (s && s.name) ? s.name + '()' : api.t('مشترك', 'subscriber'), size: 10, color: '#dbe8fb', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 76, w - 40, 56, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 6 });
    LAB.viz.text(ctx, 30, h - 62, api.t('الإشعارات الفعلية', 'actual notifications'), { size: 9, color: '#40566f' });
    out.slice(0, 2).forEach(function (line, i) {
      LAB.viz.text(ctx, 30, h - 44 + i * 16, '› ' + line, { size: 10, color: '#bfe6dd', mono: true });
    });
    if (m.n) m.n.set(subs.length);
    if (m.notified) m.notified.set(out.length);
  }
});
