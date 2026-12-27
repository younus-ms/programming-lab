// المحطة 38 · finally: التنظيف بيحصل في كل الحالات
// الفكرة: finally بيتنفّذ سواء نجح try أو فشل · عشان كده بنقفل الملف فيه.
// الرسم: دورة حياة الملف: مفتوح ← كتابة ← إغلاق، مع مسار الخطأ والنجاح.
LAB.def({
  num: 38, id: 'finally', category: 'errors',
  title: { ar: 'finally: التنظيف في كل الحالات', en: 'finally: cleanup in every case' },
  subtitle: { ar: 'الملفات والمقابض', en: 'files and handles' },
  card: { ar: 'لو الملف اتقفل جوه try بس، الخطأ هيسيبه مفتوح. finally بيضمن الإغلاق.', en: 'Close the file only inside try and an error leaves it open. finally guarantees the close.' },
  fact: {
    ar: 'الملف المفتوح مقبض بيستهلك من النظام، ولو سبته مفتوح بعد خطأ، ممكن توصل لحد المقابض المسموحة وتسدّ البرنامج. finally بيتنفّذ في كل الحالات: نجاح، خطأ ممسوك، أو خطأ خارج. عشان كده قاعدة: افتح برّه، ونظّف في finally.',
    en: 'An open file is a handle consuming a system resource; leave it open after an error and you can hit the handle limit and stall. finally runs in every case: success, caught error, or an error leaving the block. Hence the rule: open outside, clean up in finally.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شوف الملف اتقفل حتى بعد الخطأ، الحالة في الرسم بتقول «مقفول».',
    en: '<b>Try this:</b> the file closes even after the error, the drawing says "closed".'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> أي مورد (ملف، اتصال، قفل) لازم يتقفل في finally، مش في آخر try.',
    en: '<b>Takeaway:</b> any resource (file, connection, lock) belongs in finally, not at the end of try.'
  },
  source: { label: 'Python tutorial, defining clean-up actions (finally)', url: 'https://docs.python.org/3/tutorial/errors.html#defining-clean-up-actions' },
  ratio: 0.56,
  code: [
    'log = open("notes.txt", "w")',
    'status = "open"',
    'try:',
    '    log.write("line one")',
    '    raise ValueError("disk full")',
    'except ValueError, e:',
    '    print("caught:", e.message)',
    'finally:',
    '    log.close()',
    '    status = "closed"',
    'print(status)'
  ].join('\n'),
  metrics: [
    { key: 'status', label: { ar: 'حالة الملف', en: 'file state' } },
    { key: 'lines', label: { ar: 'أسطر مكتوبة', en: 'lines written' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var g = snap.globals;
    var status = g.status || '·';
    var file = g.log;
    var lines = 0;
    if (file && file.__file && Array.isArray(file.buf)) lines = file.buf.length;
    LAB.viz.title(ctx, 12, 14, api.t('دورة حياة الملف', 'file lifecycle'), '#6f8199');
    var stages = [
      { t: api.t('فتح', 'open'), done: !!file },
      { t: api.t('كتابة', 'write'), done: lines > 0 },
      { t: api.t('خطأ', 'error'), done: (snap.notes || []).some(function (n) { return n.kind === 'except'; }) },
      { t: api.t('إغلاق', 'close'), done: status === 'closed' }
    ];
    var cw = (w - 40) / stages.length;
    stages.forEach(function (s, i) {
      var x = 20 + i * cw;
      LAB.viz.box(ctx, x + 4, 36, cw - 12, 44, {
        fill: s.done ? (i === 2 ? 'rgba(239,100,114,.18)' : 'rgba(74,210,192,.16)') : 'rgba(16,28,42,.9)',
        stroke: s.done ? (i === 2 ? 'rgba(239,100,114,.7)' : 'rgba(74,210,192,.6)') : 'rgba(45,70,98,.8)', r: 6,
        label: s.t, size: 10.5, color: s.done ? (i === 2 ? '#ffb3bb' : '#bff3ea') : '#4c627d'
      });
      if (i < stages.length - 1) LAB.viz.arrow(ctx, x + cw - 8, 58, x + cw + 2, 58, { color: 'rgba(120,160,200,.5)' });
    });
    // محتوى الملف
    LAB.viz.box(ctx, 20, 100, w - 40, h - 168, { fill: 'rgba(7,13,21,.95)', stroke: 'rgba(45,70,98,.9)', r: 7 });
    LAB.viz.text(ctx, 32, 116, 'notes.txt', { size: 9.5, color: '#40566f', mono: true });
    if (file && Array.isArray(file.buf)) {
      file.buf.forEach(function (ln, i) {
        LAB.viz.text(ctx, 32, 136 + i * 18, (i + 1) + '  ' + ln, { size: 10.5, color: '#bfe6dd', mono: true });
      });
    }
    LAB.viz.box(ctx, 20, h - 54, w - 40, 40, { fill: 'rgba(20,34,52,.92)', stroke: 'rgba(74,210,192,.4)', r: 7 });
    LAB.viz.text(ctx, 32, h - 40, api.t('الحالة النهائية', 'final state'), { size: 9, color: '#6f8199' });
    LAB.viz.text(ctx, 32, h - 22, status + (status === 'closed' ? api.t('  ✓ اتقفل رغم الخطأ', '  ✓ closed despite the error') : ''), { size: 11.5, color: status === 'closed' ? '#bff3ea' : '#ffb3bb', mono: true, bold: true });
    if (m.status) m.status.set(status);
    if (m.lines) m.lines.set(lines);
  }
});
