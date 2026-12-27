// المحطة 89 · الوحيد: نسخة واحدة مشتركة
// الفكرة: الإعدادات لازم تكون نسخة واحدة، فأي تعديل بيظهر لكل الكود.
// الرسم: نسخة واحدة في النص، وأسماء كتير بتشاور عليها.
LAB.def({
  num: 89, id: 'singleton', category: 'patterns',
  title: { ar: 'الوحيد: نسخة واحدة مشتركة', en: 'Singleton: one shared instance' },
  subtitle: { ar: 'الحالة المشتركة', en: 'shared state' },
  card: { ar: 'إعدادات البرنامج نسخة واحدة؛ لو كل جزء عمل نسخته، كل واحد هيقرأ قيمة مختلفة.', en: 'Configuration is one object; if every part makes its own copy, each reads a different value.' },
  fact: {
    ar: 'نمط الوحيد بيضمن إن فيه نسخة واحدة من كائن معيّن، وكل الكود بيوصلها. مفيد للإعدادات والسجل. خطره إنه حالة عامة: أي جزء بيعدّله بيأثر على الكل، والاختبار بيبقى صعب لأن الحالة بتفضل بين الاختبارات. عشان كده بينستخدم بحذر، وأحيانًا بنمرّر الكائن بدل ما نستدعيه.',
    en: 'The singleton pattern guarantees one instance of an object that all code reaches. Useful for configuration and logging. Its danger is global state: any part that edits it affects everyone, and tests get hard because state persists between them. Use it sparingly, and sometimes pass the object explicitly instead of reaching for it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف القيمة اتغيّرت من مكان واحد، والقراءة من مكان تاني شافتها.',
    en: '<b>Try this:</b> the value changed in one place and a read elsewhere saw it.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الوحيد مفيد لما الحالة فعلًا واحدة، ومؤذي لما بيبقى غطاء لحالة عامة.',
    en: '<b>Takeaway:</b> a singleton helps when the state is truly single, and hurts when it becomes a cover for global state.'
  },
  source: { label: 'Singleton pattern, intent and criticisms', url: 'https://refactoring.guru/design-patterns/singleton' },
  ratio: 0.56,
  code: [
    'class Config:',
    '    def __init__(self):',
    '        self.values = {}',
    '    def set(self, key, value):',
    '        self.values[key] = value',
    '    def get(self, key):',
    '        return self.values.get(key, None)',
    '',
    'config = Config()',
    'config.set("theme", "dark")',
    '',
    'def render():',
    '    return config.get("theme")',
    '',
    'config.set("theme", "light")',
    'print(render())'
  ].join('\n'),
  metrics: [
    { key: 'v', label: { ar: 'القيمة الحالية', en: 'current value' } },
    { key: 'keys', label: { ar: 'مفاتيح', en: 'keys' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var cfg = snap.globals.config;
    var vals = (cfg && cfg.__inst && cfg.fields.values instanceof Map) ? cfg.fields.values : null;
    LAB.viz.title(ctx, 12, 14, api.t('نسخة واحدة، قراءات كتيرة', 'one instance, many readers'), '#6f8199');
    LAB.viz.box(ctx, w / 2 - 100, 40, 200, 90, { fill: 'rgba(242,161,192,.10)', stroke: 'rgba(242,161,192,.5)', r: 9 });
    LAB.viz.text(ctx, w / 2, 58, 'config', { size: 11.5, color: '#f2a1c0', align: 'center', mono: true, bold: true });
    if (vals) {
      var i = 0;
      vals.forEach(function (v, k) {
        LAB.viz.text(ctx, w / 2, 82 + i * 18, k + ' = ' + window.ProgLab.repr(v), { size: 10.5, color: '#dbe8fb', align: 'center', mono: true });
        i++;
      });
    }
    ['set("theme")', 'render()', 'other()'].forEach(function (t, i) {
      var x = w * (i + 1) / 4;
      var y = 180;
      LAB.viz.arrow(ctx, x, y - 30, w / 2, 132, { color: 'rgba(242,161,192,.55)' });
      LAB.viz.box(ctx, x - 56, y, 112, 34, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.85)', r: 6, label: t, size: 9.5, color: '#a9bad2', mono: true });
    });
    LAB.viz.box(ctx, 20, h - 46, w - 40, 28, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: api.t('render() قرأ: ', 'render() read: ') + window.ProgLab.repr(snap.out[0]) + api.t('  ← نفس النسخة', '  ← the same instance'), size: 10.5, color: '#bff3ea', mono: true });
    if (m.v) m.v.set(snap.out.length ? String(snap.out[0]) : '·');
    if (m.keys) m.keys.set(vals ? vals.size : 0);
  }
});
