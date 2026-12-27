// المحطة 97 · تراجع وإعادة: مكدّسان
// الفكرة: كل عملية بتتحفظ في مكدّس التراجع، والتراجع بينقلها لمكدّس الإعادة.
// الرسم: مكدّسان جنب بعض، والعملية بتتنقل بينهم.
LAB.def({
  num: 97, id: 'undo-redo', category: 'mixed',
  title: { ar: 'تراجع وإعادة: مكدّسان بيتنقلوا', en: 'Undo and redo: two stacks trading items' },
  subtitle: { ar: 'الأوامر والحالة', en: 'commands and state' },
  card: { ar: 'التراجع بينقل آخر أمر لمكدّس الإعادة، والإعادة بترجّعه، أي عملية جديدة بتفضّي الإعادة.', en: 'Undo moves the last command to the redo stack; redo brings it back,  and a new action clears redo.' },
  fact: {
    ar: 'محرّر بيدعم التراجع بيحتفظ بمكدّس أوامر: كل عملية بتتحفظ معناها. التراجع بيسحب آخر أمر وينفّذ عكسه، والإعادة بترجّعه. قاعدة مهمة: أي عملية جديدة بعد التراجع بتفضّي مكدّس الإعادة، لأن التاريخ اتفرّع. الكود هنا بيوري الحالتين.',
    en: 'An editor with undo keeps a stack of commands: each action is stored with its meaning. Undo pops the last command and applies its inverse; redo puts it back. An important rule: a new action after an undo clears the redo stack, because history forked. The code shows both cases.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الإعادة فضيت بعد العملية الجديدة.',
    en: '<b>Try this:</b> the redo stack emptied after the new action.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> التراجع مش «رجوع بالزمن»، هو تنفيذ عكس العملية. عشان كده لازم كل عملية يكون لها عكس.',
    en: '<b>Takeaway:</b> undo is not time travel, it is applying the inverse. Every action needs one.'
  },
  source: { label: 'Command pattern, undo/redo with two stacks', url: 'https://refactoring.guru/design-patterns/command' },
  ratio: 0.56,
  code: [
    'text = ""',
    'undo_stack = []',
    'redo_stack = []',
    '',
    'def do(part):',
    '    text = text + part',
    '    undo_stack.append(part)',
    '    while len(redo_stack) > 0:',
    '        redo_stack.pop()',
    '    return text',
    '',
    'def undo():',
    '    if len(undo_stack) == 0:',
    '        return text',
    '    part = undo_stack.pop()',
    '    redo_stack.append(part)',
    '    return text',
    '',
    'do("Hello")',
    'do(" world")',
    'undo()',
    'do("!")',
    'print(len(undo_stack), len(redo_stack))'
  ].join('\n'),
  metrics: [
    { key: 'u', label: { ar: 'تراجع', en: 'undo stack' } },
    { key: 'r', label: { ar: 'إعادة', en: 'redo stack' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var undo = snap.globals.undo_stack || [];
    var redo = snap.globals.redo_stack || [];
    LAB.viz.title(ctx, 12, 14, api.t('مكدّس التراجع ومكدّس الإعادة', 'the undo stack and the redo stack'), '#6f8199');
    function stack(x, label, items, color) {
      LAB.viz.text(ctx, x, 32, label, { size: 10, color: color, bold: true });
      LAB.viz.box(ctx, x - 6, 42, w * 0.36, h - 140, { fill: 'rgba(16,28,42,.6)', stroke: 'rgba(45,70,98,.7)', r: 7 });
      items.forEach(function (it, i) {
        var y = h - 150 - i * 34;
        LAB.viz.box(ctx, x, y, w * 0.34, 28, { fill: color + '22', stroke: color + '77', r: 5, label: it, size: 10, color: '#e7eefb', mono: true });
      });
      if (!items.length) LAB.viz.text(ctx, x + w * 0.17, h - 120, api.t('فاضي', 'empty'), { size: 9.5, color: '#40566f', align: 'center' });
    }
    stack(20, api.t('تراجع', 'undo'), undo, '#4ad2c0');
    stack(w / 2 + 10, api.t('إعادة', 'redo'), redo, '#7c8cf8');
    LAB.viz.box(ctx, 20, h - 40, w - 40, 26, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 5, label: api.t('الإعادة فضيت بعد العملية الجديدة، التاريخ اتفرّع', 'redo cleared by the new action,  history forked'), size: 10, color: '#a9bad2' });
    if (m.u) m.u.set(undo.length);
    if (m.r) m.r.set(redo.length);
  }
});
