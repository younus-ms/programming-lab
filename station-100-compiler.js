// المحطة 100 · خط الترجمة: من نص لنتيجة
// الفكرة: التقطيع (tokens) ← التحليل (تجميع حسب الأولوية) ← التقييم.
// الرسم: ثلاث مراحل، والنص بيتحول لتوكنز وبعدين لنتيجة.
LAB.def({
  num: 100, id: 'compiler-pipeline', category: 'mixed',
  title: { ar: 'خط الترجمة: من نص لنتيجة', en: 'The compiler pipeline: from text to a result' },
  subtitle: { ar: 'تقطيع، تحليل، تقييم', en: 'tokenize, parse, evaluate' },
  card: { ar: '«3 + 4 * 2» بتتقسم لتوكنز، والتحليل بيجمّع الضرب الأول، والتقييم بيطلع 11 مش 14.', en: '"3 + 4 * 2" splits into tokens, parsing groups the multiply first, and evaluation gives 11, not 14.' },
  fact: {
    ar: 'كل لغة بتتنفّذ على مراحل. التقطيع بيحوّل النص لوحدات: رقم، عامل، قوس. التحليل بيرتّب الوحدات في شجرة حسب الأولوية. التقييم بيمشي على الشجرة ويطلع القيمة. وهنا المراحل الثلاثة بتشتغل على تعبير واحد: الضرب الأول، وبعده الجمع.',
    en: 'Every language runs in stages. Tokenizing turns text into units: a number, an operator, a paren. Parsing arranges the units into a tree by precedence. Evaluation walks the tree and returns a value. Here the three stages run on one expression: multiply first, then add.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر النص لـ "10 - 2 * 3" وشوف النتيجة 4، ثم لـ "10 - 2 - 3" وشوف إن الطرح شمال-يمين.',
    en: '<b>Try this:</b> change the source to "10 - 2 * 3" (4), then "10 - 2 - 3" (left-to-right subtraction).'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الكود اللي بتكتبه بيعدّي على مراحل قبل ما يشتغل، وكل مرحلة ليها شكل بياناتها.',
    en: '<b>Takeaway:</b> the code you write passes through stages before it runs, and each stage has its own data shape.'
  },
  source: { label: 'Compiler design: lexing, parsing, evaluation', url: 'https://en.wikipedia.org/wiki/Compiler' },
  ratio: 0.58,
  code: [
    'src = "3 + 4 * 2"',
    'tokens = []',
    'num = ""',
    'for ch in src:',
    '    if ch == " ":',
    '        if num != "":',
    '            tokens.append(num)',
    '            num = ""',
    '    else:',
    '        num = num + ch',
    'if num != "":',
    '    tokens.append(num)',
    '',
    'values = [int(tokens[0])]',
    'ops = []',
    'i = 1',
    'while i < len(tokens):',
    '    op = tokens[i]',
    '    val = int(tokens[i + 1])',
    '    if op == "*":',
    '        values[len(values) - 1] = values[len(values) - 1] * val',
    '    else:',
    '        ops.append(op)',
    '        values.append(val)',
    '    i = i + 2',
    '',
    'result = values[0]',
    'for k in range(len(ops)):',
    '    if ops[k] == "+":',
    '        result = result + values[k + 1]',
    '    elif ops[k] == "-":',
    '        result = result - values[k + 1]',
    'print(tokens, result)'
  ].join('\n'),
  metrics: [
    { key: 'tokens', label: { ar: 'توكنز', en: 'tokens' } },
    { key: 'result', label: { ar: 'نتيجة', en: 'result' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var tokens = snap.globals.tokens || [];
    var values = snap.globals.values || [];
    var ops = snap.globals.ops || [];
    var src = snap.globals.src || '3 + 4 * 2';
    var result = snap.globals.result;

    function stageHead(x, y, n, ar, en) {
      LAB.viz.box(ctx, x, y, 18, 18, { fill: 'rgba(124,140,248,.22)', stroke: 'rgba(124,140,248,.6)', r: 9, label: String(n), size: 10, color: '#c7cfff' });
      LAB.viz.text(ctx, x + 24, y + 4, api.t(ar, en), { size: 10.5, color: '#9db0c9', bold: true });
    }

    stageHead(20, 14, 1, 'تقطيع', 'tokenize');
    LAB.viz.box(ctx, 20, 40, w - 40, 30, { fill: 'rgba(16,28,42,.85)', stroke: 'rgba(45,70,98,.8)', r: 5, label: src, size: 12, color: '#e7eefb', mono: true });
    var chips = tokens.length ? tokens : ['3', '+', '4', '*', '2'];
    var cw = 34;
    var cx = 20 + 12;
    chips.forEach(function (tk) {
      var isOp = tk === '+' || tk === '-' || tk === '*';
      LAB.viz.box(ctx, cx, 80, cw, 26, {
        fill: isOp ? 'rgba(247,178,63,.18)' : 'rgba(74,210,192,.14)',
        stroke: isOp ? 'rgba(247,178,63,.6)' : 'rgba(74,210,192,.5)', r: 4,
        label: tk, size: 11, color: isOp ? '#ffe0a3' : '#bff3ea', mono: true
      });
      cx += cw + 6;
    });

    stageHead(20, 124, 2, 'تحليل: الضرب الأول', 'parse: multiply first');
    var py = 150;
    LAB.viz.box(ctx, 20, py, w - 40, 44, { fill: 'rgba(16,28,42,.8)', stroke: 'rgba(45,70,98,.7)', r: 6 });
    LAB.viz.text(ctx, 34, py + 22, (values.length ? values.join(', ') : '·') + '   |   ' + (ops.length ? ops.join(' ') : '·'),
      { size: 11, color: '#a9bad2', mono: true, dir: 'ltr', align: 'left' });
    LAB.viz.text(ctx, w - 34, py + 22, api.t('القيم ثم العوامل', 'values | operators'),
      { size: 9.5, color: '#6f8199', align: 'right' });

    stageHead(20, 210, 3, 'تقييم', 'evaluate');
    var out = result === undefined ? '·' : result;
    LAB.viz.box(ctx, 20, 236, w - 40, 52, {
      fill: 'rgba(91,217,122,.12)', stroke: 'rgba(91,217,122,.5)', r: 7,
      label: String(out), size: 22, color: '#b8f0c5', mono: true
    });
    LAB.viz.text(ctx, 20, h - 34, api.t('3 + (4 * 2) = 11، الأولوية متغيّرت النتيجة', '3 + (4 * 2) = 11,  precedence changed the answer'), { size: 10, color: '#6f8199' });
    if (m.tokens) m.tokens.set(chips.length);
    if (m.result) m.result.set(out);
  }
});
