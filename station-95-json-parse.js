// المحطة 95 — محلّل JSON: من نص لبنية
// الفكرة: المحلّل بيمشي على النص حرف حرف ويبني القاموس — مفيش سحر.
// الرسم: النص والمؤشر عليه، والبنية الناتجة.
LAB.def({
  num: 95, id: 'json-parse', category: 'mixed',
  title: { ar: 'محلّل JSON: من نص لبنية', en: 'A JSON parser: from text to structure' },
  subtitle: { ar: 'التحليل حرف بحرف', en: 'parsing character by character' },
  card: { ar: 'المحلّل بيمشي على النص، بيقرأ الاسم، بيتخطى النقطتين، وبياخد القيمة.', en: 'The parser walks the text, reads the name, skips the colon, and takes the value.' },
  fact: {
    ar: 'JSON نص، وتحويله لبنية عملية تحليل: مؤشر بيمشي على الحروف، وحالة بتحدد إنت فين (اسم/قيمة). الكود هنا محلّل مبسّط للشكل {"key": number} — بيدوّر على علامات الاقتباس والنقطتين ويحوّل الرقم. المحلّلات الحقيقية بتتعامل مع التداخل والهروب والأخطاء، لكن الفكرة واحدة.',
    en: 'JSON is text, and turning it into a structure is parsing: a cursor walking the characters and a state saying where you are (name or value). The code is a simplified parser for the shape {"key": number} — it finds the quotes and the colon and converts the number. Real parsers handle nesting, escapes and errors, but the idea is the same.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الرقم في النص وشوف البنية بتتغيّر معاه.',
    en: '<b>Try this:</b> change the number in the text and the structure follows.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> أي تنسيق بيانات بيتحوّل بخطوات: اقرأ، تحقق، حوّل. المكتبة بتخفي الخطوات مش بتلغيها.',
    en: '<b>Takeaway:</b> any data format converts in steps: read, validate, convert. A library hides the steps, it does not remove them.'
  },
  source: { label: 'JSON — syntax and parsing (RFC 8259)', url: 'https://www.rfc-editor.org/rfc/rfc8259.html' },
  ratio: 0.56,
  code: [
    'text = "{\\"port\\": 8080}"',
    'result = {}',
    'i = 1',
    'name = ""',
    'value = ""',
    'mode = "name"',
    'while i < len(text) - 1:',
    '    ch = text[i]',
    '    if ch == "\\"":',
    '        if mode == "name":',
    '            mode = "in_name"',
    '        elif mode == "in_name":',
    '            mode = "value"',
    '    elif mode == "in_name":',
    '        name = name + ch',
    '    elif mode == "value" and ch != ":" and ch != " ":',
    '        value = value + ch',
    '    i = i + 1',
    'result[name] = int(value)',
    'print(result)'
  ].join('\n'),
  metrics: [
    { key: 'k', label: { ar: 'مفاتيح', en: 'keys' } },
    { key: 'p', label: { ar: 'موضع المؤشر', en: 'cursor' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var text = snap.globals.text || '';
    var i = snap.globals.i || 0;
    var result = snap.globals.result;
    LAB.viz.title(ctx, 12, 14, api.t('النص والمؤشر', 'the text and the cursor'), '#6f8199');
    var cw = Math.min(26, (w - 60) / Math.max(1, text.length));
    var x0 = (w - cw * text.length) / 2;
    for (var k = 0; k < text.length; k++) {
      var x = x0 + k * cw;
      var active = (k === i);
      LAB.viz.box(ctx, x + 1, 40, cw - 2, 32, {
        fill: active ? 'rgba(110,231,215,.30)' : 'rgba(16,28,42,.9)',
        stroke: active ? 'rgba(110,231,215,.85)' : 'rgba(45,70,98,.7)', r: 3,
        label: text[k] === ' ' ? '␣' : text[k], size: Math.min(11, cw * 0.5), color: active ? '#fff' : '#8fa7c2', mono: true
      });
    }
    LAB.viz.text(ctx, x0, 90, api.t('المؤشر بيتحرك حرف حرف', 'the cursor moves one character at a time'), { size: 9.5, color: '#6f8199' });
    // البنية
    LAB.viz.box(ctx, 20, 110, w - 40, h - 170, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(74,210,192,.35)', r: 7 });
    LAB.viz.text(ctx, 30, 126, api.t('البنية الناتجة', 'the resulting structure'), { size: 9, color: '#40566f' });
    if (result instanceof Map) {
      var row = 0;
      result.forEach(function (v, key) {
        LAB.viz.text(ctx, 30, 150 + row * 20, key + ' → ' + window.ProgLab.repr(v), { size: 11, color: '#bff3ea', mono: true });
        row++;
      });
    }
    if (m.k) m.k.set(result instanceof Map ? result.size : 0);
    if (m.p) m.p.set(i);
  }
});
