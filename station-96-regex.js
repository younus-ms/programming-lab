// المحطة 96 — مطابقة النمط: نقطة ونجمة
// الفكرة: نقطة = أي حرف، نجمة = تكرار الحرف اللي قبلها؛ والمطابقة بترجع لورا لو فشلت.
// الرسم: النمط والنص فوق بعض، والخانات المتطابقة مضيئة.
LAB.def({
  num: 96, id: 'regex-match', category: 'mixed',
  title: { ar: 'مطابقة النمط: نقطة ونجمة', en: 'Pattern matching: dot and star' },
  subtitle: { ar: 'الرجوع للخلف', en: 'backtracking' },
  card: { ar: '«a*b» معناها: صفر أو أكثر من a، وبعدها b. المطابقة بترجع خطوة لو الطريق مسدود.', en: '"a*b" means zero or more a, then b. The matcher backs up a step when the path is blocked.' },
  fact: {
    ar: 'المطابقة بتقارن النمط بالنص حرف حرف. النجمة بتخلي فيه أكتر من طريق، والبرنامج بيجرّب طريق ويرجع لو فشل — وده الاسم الشهير backtracking. الكود هنا بيطابق نمط فيه نقطة ونجمة بس؛ المحرّكات الحقيقية بتضيف أقواس وخيارات وبتستخدم تقنيات لتقليل الرجوع.',
    en: 'Matching compares the pattern with the text character by character. A star creates more than one path, and the program tries one and backs up on failure — the well-known backtracking. The code matches only dot and star; real engines add groups, alternatives, and techniques to limit backtracking.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر النص لـ "aab" وشوف المطابقة بتنجح، ثم لـ "abx" وشوفها بتفشل.',
    en: '<b>Try this:</b> change the text to "aab" (match) then "abx" (no match).'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التعبيرات النمطية بسيطة في الكتابة، لكن تكلفتها ممكن تنفجر — خصوصًا مع رجوع كتير.',
    en: '<b>Takeaway:</b> regular expressions are easy to write but can explode in cost — especially with heavy backtracking.'
  },
  source: { label: 'Regular expression matching with . and * (classic dynamic-programming problem)', url: 'https://en.wikipedia.org/wiki/Regular_expression' },
  ratio: 0.56,
  code: [
    'def matches(text, ti, pattern, pi):',
    '    if pi == len(pattern):',
    '        return ti == len(text)',
    '    first = False',
    '    if ti < len(text):',
    '        if pattern[pi] == "." or pattern[pi] == text[ti]:',
    '            first = True',
    '    if pi + 1 < len(pattern):',
    '        if pattern[pi + 1] == "*":',
    '            if matches(text, ti, pattern, pi + 2):',
    '                return True',
    '            if first:',
    '                return matches(text, ti + 1, pattern, pi)',
    '            return False',
    '    if first:',
    '        return matches(text, ti + 1, pattern, pi + 1)',
    '    return False',
    '',
    'text = "aab"',
    'pattern = "a*b"',
    'ok = matches(text, 0, pattern, 0)',
    'print(ok)'
  ].join('\n'),
  metrics: [
    { key: 'ok', label: { ar: 'مطابقة', en: 'match' } },
    { key: 'calls', label: { ar: 'نداءات', en: 'calls' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var text = snap.globals.text || 'aab';
    var pattern = snap.globals.pattern || 'a*b';
    LAB.viz.title(ctx, 12, 14, api.t('النمط فوق والنص تحت', 'pattern above, text below'), '#6f8199');
    var cw = Math.min(46, (w - 60) / Math.max(text.length, pattern.length));
    var x0 = (w - cw * Math.max(text.length, pattern.length)) / 2;
    pattern.split('').forEach(function (ch, i) {
      LAB.viz.box(ctx, x0 + i * cw + 2, 34, cw - 4, 34, { fill: ch === '*' ? 'rgba(247,178,63,.22)' : 'rgba(242,161,192,.16)', stroke: ch === '*' ? 'rgba(247,178,63,.7)' : 'rgba(242,161,192,.55)', r: 5, label: ch, size: 13, color: '#ffd0e2', mono: true });
    });
    text.split('').forEach(function (ch, i) {
      LAB.viz.box(ctx, x0 + i * cw + 2, 80, cw - 4, 34, { fill: 'rgba(74,210,192,.14)', stroke: 'rgba(74,210,192,.5)', r: 5, label: ch, size: 13, color: '#bff3ea', mono: true });
    });
    var ok = snap.globals.ok === true;
    LAB.viz.box(ctx, 20, h - 70, w - 40, 44, {
      fill: ok ? 'rgba(91,217,122,.12)' : 'rgba(60,20,24,.8)',
      stroke: ok ? 'rgba(91,217,122,.5)' : 'rgba(239,100,114,.5)', r: 7,
      label: ok ? api.t('مطابقة: النص يوافق النمط', 'match: the text fits the pattern') : api.t('مش مطابقة', 'no match'),
      size: 11.5, color: ok ? '#b8f0c5' : '#ffb3bb'
    });
    LAB.viz.text(ctx, 20, h - 14, api.t('النجمة بتفتح طرق، والبرنامج بيرجع لما يفشل', 'the star opens paths; the program backs up when one fails'), { size: 10, color: '#6f8199' });
    if (m.ok) m.ok.set(ok ? 'True' : 'False');
    if (m.calls) m.calls.set(snap.calls ? snap.calls.filter(function (c) { return c.type === 'call'; }).length : 0);
  }
});
