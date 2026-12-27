// المحطة 54 · عنوان IP والشبكة الفرعية
// الفكرة: العنوان 32 بت، والقناع بيقسّمه لجزء شبكة وجزء جهاز.
// الرسم: ٤ خانات عشرية وتمثيلها الثنائي، وتلوين بتات الشبكة والجهاز.
LAB.def({
  num: 54, id: 'subnet', category: 'network',
  title: { ar: 'عنوان IP: شبكة وجهاز في ٣٢ بت', en: 'An IP address: network and host in 32 bits' },
  subtitle: { ar: 'القناع والبادئة', en: 'mask and prefix' },
  card: { ar: 'القناع /24 معناه أول ٢٤ بت للشبكة والباقي للأجهزة، يعني ٢٥٤ جهاز.', en: 'A /24 mask means the first 24 bits are the network and the rest are hosts,  254 usable devices.' },
  fact: {
    ar: 'عنوان IPv4 أربع خانات، كل واحدة ٨ بت. القناع (أو البادئة /n) بيقول كام بت للشبكة وكام للجهاز. /24 = ٢٥٦ عنوان، منهم عنوان الشبكة وآخر عنوان بث، فالمتاح ٢٥٤. اختيار البادئة قرار: شبكة أوسع = عناوين أكتر وأجهزة أكتر في نفس النطاق، وشبكة أضيق = بث أقل وتنظيم أحسن.',
    en: 'An IPv4 address is four numbers of eight bits each. The mask (or prefix /n) says how many bits are network and how many are host. /24 gives 256 addresses, minus the network and broadcast addresses, so 254 usable. Choosing the prefix is a decision: wider means more addresses and more devices in one broadcast domain; narrower means less broadcast and tidier organisation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر البادئة لـ 28 وشوف عدد الأجهزة بينزل لـ 14.',
    en: '<b>Try this:</b> set the prefix to 28 and watch usable hosts drop to 14.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> البادئة مش ترف: هي اللي بتحدد حجم الشبكة وعدد الأجهزة اللي تشيلها.',
    en: '<b>Takeaway:</b> the prefix is not decoration: it fixes the network size and how many devices fit.'
  },
  source: { label: 'RFC 950 / CIDR, subnet masks and prefix lengths', url: 'https://www.rfc-editor.org/rfc/rfc4632.html' },
  ratio: 0.62,
  code: [
    'ip = "192.168.1.10"',
    'prefix = 24',
    'parts = ip.split(".")',
    'bits = 0',
    'for p in parts:',
    '    bits = bits + 1',
    'hosts = 1',
    'for i in range(32 - prefix):',
    '    hosts = hosts * 2',
    'usable = hosts - 2',
    'print(bits, hosts, usable)'
  ].join('\n'),
  metrics: [
    { key: 'hosts', label: { ar: 'عناوين', en: 'addresses' } },
    { key: 'usable', label: { ar: 'قابلة للاستخدام', en: 'usable' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var ip = snap.globals.ip || '192.168.1.10';
    var prefix = snap.globals.prefix || 24;
    var octets = ip.split('.');
    LAB.viz.title(ctx, 12, 14, api.t('٣٢ بت: شبكة (أزرق) وجهاز (أخضر)', '32 bits: network (blue) and host (green)'), '#6f8199');
    var bw = (w - 40) / 32;
    for (var i = 0; i < 32; i++) {
      var oct = Math.floor(i / 8);
      var val = parseInt(octets[oct] || '0', 10);
      var bit = (val >> (7 - (i % 8))) & 1;
      var isNet = i < prefix;
      LAB.viz.box(ctx, 20 + i * bw + 0.5, 34, bw - 1, 26, {
        fill: isNet ? 'rgba(74,168,224,.25)' : 'rgba(91,217,122,.22)',
        stroke: isNet ? 'rgba(74,168,224,.6)' : 'rgba(91,217,122,.6)', r: 2,
        label: String(bit), size: Math.min(9, bw * 0.7), color: '#dbe8fb', mono: true
      });
    }
    // الفواصل بين الخانات
    for (var o = 1; o < 4; o++) {
      var x = 20 + o * 8 * bw;
      ctx.strokeStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, 64); ctx.stroke();
    }
    LAB.viz.text(ctx, 20, 82, ip + ' / ' + prefix, { size: 13, color: '#e7eefb', mono: true, bold: true });
    LAB.viz.text(ctx, 20, 104, api.t('شبكة: ', 'network: ') + prefix + api.t(' بت   ·   جهاز: ', ' bits   ·   host: ') + (32 - prefix) + api.t(' بت', ' bits'), { size: 10, color: '#8fa7c2' });
    var hosts = snap.globals.hosts || 0;
    var usable = snap.globals.usable || 0;
    LAB.viz.box(ctx, 20, h - 60, (w - 50) / 2, 44, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,168,224,.4)', r: 6, label: api.t('عناوين: ', 'addresses: ') + hosts, size: 11, color: '#a9d6f5', mono: true });
    LAB.viz.box(ctx, 30 + (w - 50) / 2, h - 60, (w - 50) / 2, 44, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(91,217,122,.4)', r: 6, label: api.t('قابلة للاستخدام: ', 'usable: ') + usable, size: 11, color: '#b8f0c5', mono: true });
    if (m.hosts) m.hosts.set(hosts);
    if (m.usable) m.usable.set(usable);
  }
});
