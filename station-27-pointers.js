// المحطة 27 · المؤشر: اسمين لنفس الكائن
// الفكرة: تعديل الكائن من اسم بيظهر على الاسم التاني، لأن الاسمين بيشاوروا على نفس المكان.
// الرسم: أسماء في المكدّس، وأسهم لنفس الكائن في الكومة، والتغيير بيتحرك على الكائن.
LAB.def({
  num: 27, id: 'pointers', category: 'memory',
  title: { ar: 'المؤشر: اسمين، كائن واحد', en: 'A pointer: two names, one object' },
  subtitle: { ar: 'المراجع والتعديل', en: 'references and mutation' },
  card: { ar: 'التعديل من أي اسم بيظهر على التاني، لأن مفيش نسختين أصلاً.', en: 'An edit through either name shows in the other, because there were never two copies.' },
  fact: {
    ar: 'المؤشر (pointer/reference) قيمة معناها «مكان الكائن». لما تنادي دالة بقائمة، الدالة بتاخد المؤشر مش القائمة، فأي تعديل جوه الدالة بيحصل على الكائن الأصلي. ده مفيد (بتعدّل نفس البيانات) وخطر (بتعدّل حاجة مش بتاعتك). الحل: نسخة صريحة وقت الحاجة.',
    en: 'A pointer is a value that means "the place of the object". Pass a list to a function and the function receives the pointer, not the list, so an edit inside the function lands on the original object. That is useful (you edit the same data) and dangerous (you edit something that is not yours). The fix is an explicit copy when needed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف القيمة بتتغير في الكائن مرة واحدة، والاسمين بيعرضوا نفس الرقم الجديد.',
    en: '<b>Try this:</b> the value changes once on the object and both names show the new number.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> اسأل دايمًا: أنا بمتلك الكائن ده ولا مستلفه؟ لو مستلف، خد نسخة قبل التعديل.',
    en: '<b>Takeaway:</b> always ask: do I own this object or am I borrowing it? If borrowed, copy before editing.'
  },
  source: { label: 'Python docs, objects, references and mutation', url: 'https://docs.python.org/3/reference/datamodel.html#objects-values-and-types' },
  ratio: 0.6,
  code: [
    'box = [5]',
    'alias = box',
    'def bump(target):',
    '    target[0] = target[0] + 1',
    '',
    'bump(box)',
    'bump(alias)',
    'print(box, alias)',
    'same = box is alias',
    'print(same)'
  ].join('\n'),
  metrics: [
    { key: 'v', label: { ar: 'القيمة', en: 'value' } },
    { key: 'same', label: { ar: 'نفس الكائن', en: 'same object' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var val = Array.isArray(g.box) ? g.box[0] : null;
    LAB.viz.title(ctx, 12, 14, api.t('الاسم → المؤشر → الكائن', 'name → pointer → object'), '#6f8199');
    // الأسماء
    ['box', 'alias', 'target'].forEach(function (nm, i) {
      var y = 44 + i * 44;
      var exists = (nm !== 'target') || snap.frames.length > 1;
      if (!exists) return;
      LAB.viz.box(ctx, 20, y, 96, 30, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(70,90,130,.9)', r: 6, label: nm, size: 11.5, color: '#dbe8fb', mono: true });
      LAB.viz.arrow(ctx, 120, y + 15, w * 0.44, 92, { color: 'rgba(247,178,63,.7)' });
    });
    // الكائن
    LAB.viz.box(ctx, w * 0.46, 66, w * 0.34, 52, { fill: 'rgba(74,210,192,.12)', stroke: 'rgba(74,210,192,.55)', r: 8 });
    LAB.viz.text(ctx, w * 0.46 + 10, 80, api.t('كائن القائمة', 'the list object'), { size: 9.5, color: '#6f8199' });
    LAB.viz.text(ctx, w * 0.46 + 10, 102, '[ ' + window.ProgLab.repr(val) + ' ]', { size: 16, color: '#bff3ea', mono: true, bold: true });
    // عدّاد التعديلات من المخرجات
    LAB.viz.box(ctx, 20, h - 44, w - 40, 28, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('التعديل حصل مرة واحدة على الكائن، والاسمين شايفينه', 'the edit happened once on the object,  both names see it'), size: 10, color: '#a9bad2' });
    if (m.v) m.v.set(val == null ? '·' : String(val));
    if (m.same) m.same.set(g.same === true ? 'True' : (g.same === false ? 'False' : '·'));
  }
});
