// المحطة 11 · نداء الدالة ومكدّس الاستدعاء
// الفكرة: كل نداء دالة بيدخل إطارًا جديدًا فوق المكدّس، ولما يرجع بيتشال.
// الرسم: برج إطارات · الإطار الحالي مضيء، واللي فوقه هو اللي بيرجع بعده.
LAB.def({
  num: 11, id: 'call-stack', category: 'funcs',
  title: { ar: 'نداء الدالة: إطار جديد فوق المكدّس', en: 'A function call pushes a new frame' },
  subtitle: { ar: 'المكدّس والرجوع', en: 'stack and return' },
  card: { ar: 'كل دالة شغّالة ليها إطارها الخاص: وسائطها ومتغيّراتها. ولما ترجع، الإطار بيتشال.', en: 'Every running function has its own frame: its arguments and locals. When it returns, the frame is popped.' },
  fact: {
    ar: 'المكدّس (call stack) هو اللي بيخلّي البرنامج يعرف «أنا فين وراجع لفين». لما total بتنادي area، بيتحط إطار area فوق إطار total. area بتحسب وترجع، فإطارها بيتشال، و total بتكمّل من نفس المكان. لو الدالة نادت نفسها، الإطارات بتتراكم، وده أساس التكرار (recursion) في المحطة اللي بعدها.',
    en: 'The call stack is how the program knows where it is and where to return to. When total calls area, area\'s frame goes on top of total\'s. area computes and returns, its frame is popped, and total continues from the same place. If a function calls itself, frames pile up, which is the basis of recursion in the next station.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> امشي بخطوة واحدة ولاحظ لحظة ما إطار area بيظهر فوق وإمتى بيختفي.',
    en: '<b>Try this:</b> step one line at a time and watch the moment area\'s frame appears and the moment it disappears.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> كل دالة ليها ذاكرتها المؤقتة. عشان كده نفس أسماء المتغيّرات في دالتين مختلفتين مش بتتصادم.',
    en: '<b>Takeaway:</b> each function has its own temporary memory. That is why the same variable name in two functions never collides.'
  },
  source: { label: 'Python reference, calls and the frame stack (execution model)', url: 'https://docs.python.org/3/reference/executionmodel.html' },
  ratio: 0.62,
  code: [
    'def area(w, h):',
    '    a = w * h',
    '    return a',
    '',
    'def total(w, h, count):',
    '    one = area(w, h)',
    '    return one * count',
    '',
    'room = total(3, 4, 2)',
    'print(room)'
  ].join('\n'),
  metrics: [
    { key: 'depth', label: { ar: 'عمق المكدّس', en: 'stack depth' } },
    { key: 'result', label: { ar: 'الناتج', en: 'result' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    LAB.viz.title(ctx, 12, 14, api.t('مكدّس الاستدعاء: الأعلى هو اللي شغّال دلوقتي', 'call stack: the top frame is the one running'), '#6f8199');
    var frames = snap.frames;
    var bw = w - 40, bh = Math.min(52, (h - 60) / 4);
    // نرسم من تحت لفوق: <module> في القاع
    frames.forEach(function (f, i) {
      var y = h - 24 - (i + 1) * (bh + 8);
      var cur = i === frames.length - 1;
      var color = i === 0 ? '#7c8cf8' : cur ? '#4ad2c0' : '#5f7f9a';
      LAB.viz.box(ctx, 20, y, bw, bh, {
        fill: cur ? 'rgba(74,210,192,.14)' : 'rgba(16,28,42,.92)',
        stroke: cur ? 'rgba(74,210,192,.75)' : 'rgba(40,62,86,.85)', r: 8
      });
      LAB.viz.text(ctx, 32, y + 16, f.name, { size: 12.5, color: cur ? '#bff3ea' : '#dbe8fb', mono: true, bold: true });
      LAB.viz.text(ctx, bw + 8, y + 16, 'line ' + f.line, { size: 9.5, color: '#40566f', align: 'right', mono: true });
      var keys = Object.keys(f.vars).filter(function (k) { return k !== '__parent' && k !== 'self'; });
      var shown = keys.filter(function (k) { var v = f.vars[k]; return !(v && (v.__fn || v.__class)); }).slice(0, 5);
      var parts = shown.map(function (k) { return k + '=' + window.ProgLab.repr(f.vars[k]).slice(0, 14); }).join('   ');
      LAB.viz.text(ctx, 32, y + bh - 14, parts || '·', { size: 10, color: '#8fa7c2', mono: true });
      if (cur && frames.length > 1) {
        LAB.viz.arrow(ctx, bw + 2, y + bh / 2, bw + 2, y + bh + 6, { color: '#4ad2c0' });
      }
      LAB.viz.text(ctx, bw + 14, y + bh - 12, i === 0 ? api.t('القاعدة', 'base') : '', { size: 8.5, color: color, align: 'right' });
    });
    // سهم الرجوع: قيمة آخر خروج
    var rets = snap.calls.filter(function (c) { return c.type === 'return'; });
    if (rets.length) {
      var last = rets[rets.length - 1];
      LAB.viz.box(ctx, 20, h - 18, bw, 16, { fill: 'rgba(20,34,52,.9)', stroke: 'rgba(74,210,192,.35)', r: 4, label: api.t('آخر رجوع: ', 'last return: ') + window.ProgLab.repr(last.value), size: 9.5, color: '#7fe0c8', mono: true });
    }
    if (m.depth) m.depth.set(frames.length - 1);
    if (m.result) m.result.set(window.ProgLab.repr(snap.globals.room));
  }
});
