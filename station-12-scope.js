// المحطة 12 · النطاق (scope): مين يشوف إيه
// الفكرة: المتغيّر المحلي بيعيش جوه الدالة؛ لكن القائمة بتتبعت بالمرجع فالتغيير بيوصل برّه.
// الرسم: صندوقان للنطاقات + كائن القائمة مع سهمين من اسمين مختلفين.
LAB.def({
  num: 12, id: 'scope', category: 'funcs',
  title: { ar: 'النطاق: الأرقام تنسخ، والقوائم تشارك', en: 'Scope: numbers copy, lists share' },
  subtitle: { ar: 'محلي وعام والمراجع', en: 'local, global, references' },
  card: { ar: 'الرقم اللي جوه الدالة مش بيغيّر اللي برّاها، لكن القائمة نفسها بتتغيّر لأنها مرجع.', en: 'A number inside a function does not change the one outside, but a list does change because both names point at the same object.' },
  fact: {
    ar: 'المتغيّر المحلي بيتولد جوه إطار الدالة ويموت بمجرد الرجوع، فـ count جوه bump مش هو count برّا. لكن لما تبعت قائمة، اللي بيتبعت هو «عنوانها» في الذاكرة، مش نسخة منها، فـ items و nums بيشاوروا على نفس الكائن، وأي إضافة من جوه الدالة بتظهر برّا. الفرق ده سبب نصف أخطاء البرمجة العملية.',
    en: 'A local variable is born inside the function frame and dies on return, so count inside bump is not the outer count. But when you pass a list, what travels is its address in memory, not a copy, items and nums point at the same object, and an append inside the function shows up outside. This difference causes half the bugs in real code.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي add_item تستقبل items.copy() بدل items، وشوف القائمة برّا هتفضل زي ما هي.',
    en: '<b>Try this:</b> pass items.copy() instead of items and watch the outside list stay as it was.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> لو مش عايز الدالة تغيّر القائمة الأصلية، ابعت نسخة (.copy()) ووقّع بالفرق في تعليق.',
    en: '<b>Takeaway:</b> if a function must not change the caller\'s list, pass a copy (.copy()) and say so in a comment.'
  },
  source: { label: 'Python reference, naming, binding and scopes', url: 'https://docs.python.org/3/reference/executionmodel.html#naming-and-binding' },
  ratio: 0.6,
  code: [
    'count = 10',
    '',
    'def bump(n):',
    '    count = n + 1      # محلي: بيموت مع الإطار',
    '    return count',
    '',
    'def add_item(items):',
    '    items.append(99)   # نفس القائمة: مرجع مش نسخة',
    '',
    'r1 = bump(5)',
    'nums = [1, 2]',
    'add_item(nums)',
    'print(count, r1, nums)'
  ].join('\n'),
  metrics: [
    { key: 'g', label: { ar: 'count العام', en: 'global count' } },
    { key: 'len', label: { ar: 'طول nums', en: 'nums length' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('نطاقان منفصلان، وكائن واحد مشترك', 'two separate scopes, one shared object'), '#6f8199');
    // النطاق العام
    var bw = (w - 50) / 2;
    LAB.viz.box(ctx, 16, 30, bw, 96, { fill: 'rgba(124,140,248,.10)', stroke: 'rgba(124,140,248,.5)', r: 9 });
    LAB.viz.text(ctx, 26, 46, api.t('النطاق العام', 'global scope'), { size: 10.5, color: '#9aa7ff', bold: true });
    LAB.viz.text(ctx, 26, 68, 'count = ' + window.ProgLab.repr(g.count), { size: 11.5, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, 26, 88, 'r1 = ' + window.ProgLab.repr(g.r1), { size: 11.5, color: '#dbe8fb', mono: true });
    LAB.viz.text(ctx, 26, 108, 'nums = ' + window.ProgLab.repr(g.nums), { size: 11.5, color: '#7fe0c8', mono: true });
    // النطاق المحلي
    var frames = snap.frames;
    var local = frames[frames.length - 1];
    LAB.viz.box(ctx, 26 + bw, 30, bw, 96, { fill: 'rgba(74,210,192,.08)', stroke: 'rgba(74,210,192,.45)', r: 9 });
    LAB.viz.text(ctx, 36 + bw, 46, api.t('الإطار الحالي', 'current frame') + ': ' + local.name, { size: 10.5, color: '#7fe0c8', bold: true });
    var keys = Object.keys(local.vars).filter(function (k) { return k !== '__parent' && k !== 'self'; });
    keys.slice(0, 4).forEach(function (k, i) {
      LAB.viz.text(ctx, 36 + bw, 68 + i * 18, k + ' = ' + window.ProgLab.repr(local.vars[k]).slice(0, 20), { size: 11, color: '#dbe8fb', mono: true });
    });
    if (!keys.length) LAB.viz.text(ctx, 36 + bw, 70, api.t('(إطار الموديول)', '(module frame)'), { size: 10, color: '#6f8199' });
    // كائن القائمة في الكومة + سهمان
    var nums = g.nums;
    var listY = h - 76;
    if (Array.isArray(nums)) {
      var cw = Math.min(46, (w - 80) / Math.max(1, nums.length));
      var lx = w / 2 - (cw * nums.length) / 2;
      LAB.viz.text(ctx, w / 2, listY - 16, api.t('كائن القائمة في الذاكرة', 'the list object in memory'), { size: 10, color: '#6f8199', align: 'center' });
      nums.forEach(function (v, i) {
        LAB.viz.box(ctx, lx + i * cw + 2, listY, cw - 4, 34, { fill: 'rgba(74,210,192,.14)', stroke: 'rgba(74,210,192,.55)', r: 5, label: String(v), size: 12, color: '#bff3ea', mono: true });
        LAB.viz.text(ctx, lx + i * cw + cw / 2, listY + 46, String(i), { size: 8.5, color: '#40566f', align: 'center', mono: true });
      });
      LAB.viz.arrow(ctx, 26 + bw * 0.6, 114, lx + 10, listY - 6, { color: 'rgba(124,140,248,.75)', label: 'nums', size: 9 });
      if (local.name === 'add_item') LAB.viz.arrow(ctx, 36 + bw * 0.7, 120, lx + 30, listY - 6, { color: 'rgba(74,210,192,.75)', label: 'items', size: 9 });
    }
    if (m.g) m.g.set(window.ProgLab.repr(g.count));
    if (m.len) m.len.set(Array.isArray(nums) ? nums.length : 0);
  }
});
