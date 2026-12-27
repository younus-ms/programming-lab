// المحطة 55 · التوجيه و TTL: كل قفزة بتنقص واحد
// الفكرة: الحزمة بتعدي راوترات، وكل قفزة بتنقص TTL؛ لو وصل صفر، الحزمة بتموت.
// الرسم: مسار قفزات، وعدّاد TTL بينزل، وسهم أحمر عند الموت.
LAB.def({
  num: 55, id: 'routing-ttl', category: 'network',
  title: { ar: 'التوجيه: كل قفزة بتنقص TTL', en: 'Routing: every hop costs one TTL' },
  subtitle: { ar: 'القفزات والحلقات', en: 'hops and loops' },
  card: { ar: 'TTL بيمنع الحزمة إنها تلفّ للأبد: بيقلّ كل قفزة، وعند صفر بتموت.', en: 'TTL stops a packet circling forever: it drops at each hop and the packet dies at zero.' },
  fact: {
    ar: 'كل راوتر بيستقبل الحزمة بينقص TTL واحد ويبعتها للخطوة الجاية. لو الراوترات غلطت في التوجيه وعملت حلقة، TTL بيوصل صفر والحزمة بتُرمى، فالشبكة مابتتخنقش. الأمر traceroute بيستخدم الفكرة دي: بيبعت حزم بـ TTL صغير ويكشف كل قفزة.',
    en: 'Each router decrements TTL by one and forwards. If routing loops, TTL reaches zero and the packet is dropped, so the network does not choke. traceroute uses exactly this: it sends packets with small TTLs and reveals each hop.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد القفزات لحد ما TTL يخلص، وشوف الحزمة بتُرمى فين.',
    en: '<b>Try this:</b> raise the hop count until TTL runs out and see where the packet is dropped.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> TTL حماية من الحلقات، وتشخيص مجاني: منه تعرف المسار وطوله.',
    en: '<b>Takeaway:</b> TTL is loop protection and free diagnostics: it reveals the path and its length.'
  },
  source: { label: 'RFC 791, IPv4 time to live', url: 'https://www.rfc-editor.org/rfc/rfc791.html' },
  ratio: 0.58,
  code: [
    'ttl = 6',
    'hops = ["router1", "router2", "router3", "router4", "router5", "router6", "router7"]',
    'alive = True',
    'travelled = 0',
    'for h in hops:',
    '    if ttl == 0:',
    '        alive = False',
    '        break',
    '    ttl = ttl - 1',
    '    travelled = travelled + 1',
    'print(travelled, ttl, alive)'
  ].join('\n'),
  metrics: [
    { key: 'hops', label: { ar: 'قفزات', en: 'hops' } },
    { key: 'ttl', label: { ar: 'TTL المتبقي', en: 'ttl left' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var hops = g.hops || [];
    var travelled = g.travelled || 0;
    var ttl = g.ttl == null ? 0 : g.ttl;
    var alive = g.alive !== false;
    LAB.viz.title(ctx, 12, 14, api.t('المسار: كل راوتر بياخد واحد من TTL', 'the path: each router takes one TTL'), '#6f8199');
    var n = hops.length;
    var cw = (w - 40) / n;
    hops.forEach(function (hp, i) {
      var x = 20 + i * cw;
      var reached = i < travelled;
      var dropped = !alive && i === travelled;
      LAB.viz.box(ctx, x + 3, 40, cw - 8, 40, {
        fill: dropped ? 'rgba(239,100,114,.22)' : reached ? 'rgba(74,210,192,.16)' : 'rgba(16,28,42,.9)',
        stroke: dropped ? 'rgba(239,100,114,.8)' : reached ? 'rgba(74,210,192,.55)' : 'rgba(45,70,98,.8)', r: 5,
        label: 'R' + (i + 1), size: 10, color: dropped ? '#ffb3bb' : reached ? '#bff3ea' : '#4c627d', mono: true
      });
      if (i < n - 1) LAB.viz.arrow(ctx, x + cw - 4, 60, x + cw + 3, 60, { color: reached ? 'rgba(74,210,192,.5)' : 'rgba(80,100,125,.3)', head: 4 });
      if (reached) LAB.viz.text(ctx, x + cw / 2, 92, 'TTL ' + Math.max(0, (snap.globals.ttl_start || 6) - (i + 1)), { size: 8.5, color: '#40566f', align: 'center', mono: true });
    });
    LAB.viz.box(ctx, 20, 112, w - 40, 34, {
      fill: alive ? 'rgba(20,34,52,.92)' : 'rgba(60,20,24,.85)',
      stroke: alive ? 'rgba(45,70,98,.9)' : 'rgba(239,100,114,.55)', r: 6,
      label: alive ? api.t('الحزمة وصلت، TTL متبقي: ', 'packet arrived,  TTL left: ') + ttl : api.t('الحزمة ماتت: TTL وصل صفر', 'packet died: TTL hit zero'),
      size: 11, color: alive ? '#bff3ea' : '#ffb3bb', mono: true
    });
    LAB.viz.text(ctx, 20, h - 20, api.t('traceroute بيستخدم نفس الفكرة لكشف المسار', 'traceroute uses the same idea to reveal the path'), { size: 10, color: '#6f8199' });
    if (m.hops) m.hops.set(travelled);
    if (m.ttl) m.ttl.set(ttl);
  }
});
