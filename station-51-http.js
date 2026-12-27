// المحطة 51 · طلب HTTP: رسالة ليها شكل
// الفكرة: الطلب نص منظم: سطر بداية + ترويسات + جسم، والرد زيه مع كود حالة.
// الرسم: عميل وسيرفر، والرسالة بتتبني سطر ورا سطر.
LAB.def({
  num: 51, id: 'http-request', category: 'network',
  title: { ar: 'طلب HTTP: رسالة ليها شكل', en: 'An HTTP request: a message with a shape' },
  subtitle: { ar: 'الترويسات وكود الحالة', en: 'headers and status' },
  card: { ar: 'GET /page HTTP/1.1 ثم ترويسات ثم سطر فاضي. الرد بيبدأ بكود حالة.', en: 'GET /page HTTP/1.1, then headers, then a blank line. The reply starts with a status code.' },
  fact: {
    ar: 'HTTP نص مقروء، مش سحر: سطر بداية فيه الطريقة والمسار والإصدار، ثم ترويسات على شكل اسم: قيمة، ثم سطر فاضي، ثم الجسم إن وجد. الرد بنفس الشكل لكن بيبدأ بكود الحالة: 200 نجاح، 404 مش موجود، 500 خطأ في السيرفر. الكود هنا بيبني الرسالة سطر ورا سطر ويطبعها.',
    en: 'HTTP is readable text, not magic: a start line with method, path and version, then headers as name: value, then a blank line, then an optional body. The reply has the same shape but starts with a status code: 200 success, 404 not found, 500 server error. The code builds the message line by line and prints it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الأسطر بتتجمّع في صندوق الرسالة، ولاحظ السطر الفاضي قبل الجسم.',
    en: '<b>Try this:</b> watch the lines accumulate in the message box, and note the blank line before the body.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو عرفت شكل الرسالة، تقدر تقرأ أي طلب من أدوات المتصفح من غير تخمين.',
    en: '<b>Takeaway:</b> once you know the message shape, you can read any request in the browser tools without guessing.'
  },
  source: { label: 'RFC 9110, HTTP semantics (request line, headers, status codes)', url: 'https://www.rfc-editor.org/rfc/rfc9110.html' },
  ratio: 0.6,
  code: [
    'lines = []',
    'lines.append("GET /page HTTP/1.1")',
    'lines.append("Host: example.com")',
    'lines.append("Accept: text/html")',
    'lines.append("")',
    'status = 200',
    'reply = "HTTP/1.1 " + str(status)',
    'print(lines)',
    'print(reply)'
  ].join('\n'),
  metrics: [
    { key: 'n', label: { ar: 'أسطر الطلب', en: 'request lines' } },
    { key: 'code', label: { ar: 'كود الحالة', en: 'status' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var lines = snap.globals.lines;
    lines = Array.isArray(lines) ? lines : [];
    var status = snap.globals.status;
    LAB.viz.title(ctx, 12, 14, api.t('العميل → السيرفر', 'client → server'), '#6f8199');
    // العميل والسيرفر
    LAB.viz.box(ctx, 16, 30, 74, 40, { fill: 'rgba(74,210,192,.12)', stroke: 'rgba(74,210,192,.5)', r: 6, label: api.t('عميل', 'client'), size: 10, color: '#bff3ea' });
    LAB.viz.box(ctx, w - 90, 30, 74, 40, { fill: 'rgba(124,140,248,.12)', stroke: 'rgba(124,140,248,.5)', r: 6, label: api.t('سيرفر', 'server'), size: 10, color: '#c9d0ff' });
    LAB.viz.arrow(ctx, 94, 50, w - 94, 50, { color: 'rgba(74,210,192,.6)', label: 'GET /page', size: 9 });
    // الرسالة
    LAB.viz.box(ctx, 20, 84, w - 40, h - 150, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 7 });
    LAB.viz.text(ctx, 32, 100, api.t('الطلب', 'the request'), { size: 9, color: '#40566f' });
    lines.forEach(function (ln, i) {
      LAB.viz.text(ctx, 32, 120 + i * 18, ln === '' ? api.t('(سطر فاضي)', '(blank line)') : ln, { size: 10.5, color: ln === '' ? '#40566f' : '#bfe6dd', mono: true });
    });
    if (status != null) {
      LAB.viz.box(ctx, 20, h - 54, w - 40, 34, { fill: status === 200 ? 'rgba(91,217,122,.12)' : 'rgba(239,100,114,.12)', stroke: status === 200 ? 'rgba(91,217,122,.5)' : 'rgba(239,100,114,.5)', r: 6, label: 'HTTP/1.1 ' + status + (status === 200 ? ' OK' : ''), size: 11.5, color: status === 200 ? '#b8f0c5' : '#ffb3bb', mono: true });
    }
    if (m.n) m.n.set(lines.length);
    if (m.code) m.code.set(status == null ? '·' : status);
  }
});
