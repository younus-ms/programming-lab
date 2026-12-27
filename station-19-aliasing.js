// المحطة 19 · الاسم والكائن: مرجع ولا نسخة؟
// الفكرة: b = a مش بينسخ القائمة، بينسخ العنوان. النسخة الحقيقية بتيجي من a.copy().
// الرسم: اسمان بيشاوروا على نفس الصندوق، واسم تالت على صندوق منفصل.
LAB.def({
  num: 19, id: 'aliasing', category: 'lists',
  title: { ar: 'مرجع ولا نسخة؟ نفس الصندوق باسمين', en: 'Reference or copy? One box, two names' },
  subtitle: { ar: 'الأسماء والكائنات', en: 'names and objects' },
  card: { ar: 'b = a مابيعملش قائمة جديدة؛ بيعمل اسم تاني لنفس القائمة. التغيير بيظهر في الاتنين.', en: 'b = a does not make a new list; it makes a second name for the same one. A change shows in both.' },
  fact: {
    ar: 'في بايثون الاسم بيشير لكائن، والإسناد بينقل الإشارة مش المحتوى. عشان كده b = a ثم b.append(4) بيغيّر a كمان، لأنهم نفس الكائن. النسخة المستقلة بتيجي من a.copy() أو list(a). الفرق ده سبب أخطاء صعبة جدًا في الكود الحقيقي لأن التغيير بيحصل بعيد عن مكان القراءة.',
    en: 'In Python a name points at an object, and assignment moves the pointer, not the contents. So b = a then b.append(4) also changes a: same object. An independent copy comes from a.copy() or list(a). This difference causes very hard bugs in real code because the change happens far from where you read it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لاحظ إن a بقى فيه 4 بعد ما كتبنا في b، لكن c فضل لوحده.',
    en: '<b>Try this:</b> notice a gained the 4 written through b, while c stayed on its own.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> قبل ما تعدّل قائمة جاية من برّه، اسأل: أنا عايز أعدّل الأصل ولا نسخة؟',
    en: '<b>Takeaway:</b> before editing a list you were handed, ask whether you mean the original or a copy.'
  },
  source: { label: 'Python docs, assignment binds names to objects; copy() makes a shallow copy', url: 'https://docs.python.org/3/library/copy.html' },
  ratio: 0.6,
  code: [
    'a = [1, 2, 3]',
    'b = a            # نفس الكائن: اسم تاني',
    'c = a.copy()     # كائن جديد',
    '',
    'b.append(4)',
    'c.append(9)',
    'print(a)',
    'print(b)',
    'print(c)',
    'print(a is b, a is c)'
  ].join('\n'),
  metrics: [
    { key: 'a', label: { ar: 'طول a', en: 'len a' } },
    { key: 'c', label: { ar: 'طول c', en: 'len c' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    LAB.viz.title(ctx, 12, 14, api.t('ثلاثة أسماء، صندوقان', 'three names, two boxes'), '#6f8199');
    function listBox(x, y, label, arr, color) {
      arr = Array.isArray(arr) ? arr : [];
      LAB.viz.text(ctx, x, y - 8, label, { size: 10.5, color: color, mono: true, bold: true });
      var cw = Math.min(40, 190 / Math.max(1, arr.length));
      arr.forEach(function (v, i) {
        LAB.viz.box(ctx, x + i * cw, y, cw - 3, 32, { fill: color + '22', stroke: color + '88', r: 4, label: String(v), size: 11, color: '#e7eefb', mono: true });
      });
    }
    // الأسماء على اليسار، الصناديق على اليمين
    LAB.viz.box(ctx, 20, 40, 90, 30, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'a', size: 13, color: '#dbe8fb', mono: true });
    LAB.viz.box(ctx, 20, 80, 90, 30, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'b', size: 13, color: '#dbe8fb', mono: true });
    LAB.viz.box(ctx, 20, 120, 90, 30, { fill: 'rgba(16,28,42,.9)', stroke: 'rgba(45,70,98,.9)', r: 6, label: 'c', size: 13, color: '#dbe8fb', mono: true });
    var bx = w * 0.42;
    listBox(bx, 46, api.t('الصندوق الأصلي', 'the original box'), g.a, '#4ad2c0');
    listBox(bx, 126, api.t('صندوق النسخة', 'the copy'), g.c, '#f7b23f');
    LAB.viz.arrow(ctx, 112, 55, bx - 6, 60, { color: 'rgba(74,210,192,.8)' });
    LAB.viz.arrow(ctx, 112, 95, bx - 6, 66, { color: 'rgba(74,210,192,.8)' });
    LAB.viz.arrow(ctx, 112, 135, bx - 6, 140, { color: 'rgba(247,178,63,.8)' });
    LAB.viz.text(ctx, 20, h - 26, api.t('a و b على نفس الصندوق · c على صندوق تاني', 'a and b share a box · c has its own'), { size: 10.5, color: '#8fa7c2' });
    if (m.a) m.a.set(Array.isArray(g.a) ? g.a.length : 0);
    if (m.c) m.c.set(Array.isArray(g.c) ? g.c.length : 0);
  }
});
