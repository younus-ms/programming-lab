// المحطة 98 — ذاكرة مقسّمة لصفحات
// الفكرة: العنوان الافتراضي بيتقسّم لصفحة وإزاحة، وجدول الصفحات بيوصّلك للإطار في الذاكرة الفعلية.
// الرسم: عنوان افتراضي، جدول صفحات، وإطارات فعلية — والصفحة الغايبة بترمي page fault.
LAB.def({
  num: 98, id: 'paging', category: 'mixed',
  title: { ar: 'ذاكرة مقسّمة لصفحات', en: 'Memory split into pages' },
  subtitle: { ar: 'عنوان افتراضي ← إطار', en: 'virtual address → frame' },
  card: { ar: 'البرنامج بيشوف عنوان افتراضي، والجهاز بيترجمه لصفحة + إزاحة. صفحة مش في الذاكرة = page fault.', en: 'The program sees a virtual address; the machine translates it to a page plus an offset. A page not in memory is a page fault.' },
  fact: {
    ar: 'الذاكرة الافتراضية بتخلي كل برنامج يشوف مساحة كبيرة ومتّصلة. العنوان بيتقسّم: الجزء العلوي رقم الصفحة والجزء السفلي الإزاحة. جدول الصفحات بيقول الصفحة في أي إطار، أو إنها على القرص. لو الصفحة مش موجودة، المعالج بيعمل page fault ونظام التشغيل بيقرأها من القرص ويرجّع التنفيذ.',
    en: 'Virtual memory gives each program a large, contiguous space. The address splits into a page number and an offset. The page table says which frame holds the page, or that it is on disk. If the page is absent the CPU raises a page fault and the OS reads it in, then resumes.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر العنوان لـ 40 وشوف الصفحة 2 بت fault، ثم لـ 12 وشوفها في الإطار.',
    en: '<b>Try this:</b> change the address to 40 (page 2 faults) then 12 (in a frame).'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> البرنامج مش شايف الذاكرة الحقيقية. الجدول هو اللي بيحوّل العنوان، والـ fault هو اللي بيملى الفراغ.',
    en: '<b>Takeaway:</b> the program never sees physical memory. The table translates, and the fault fills the gap.'
  },
  source: { label: 'Paging and page tables (virtual memory)', url: 'https://en.wikipedia.org/wiki/Paging' },
  ratio: 0.58,
  code: [
    'page_size = 16',
    'page_table = [0, 1, -1, 3]',
    '',
    'def translate(address):',
    '    page = address // page_size',
    '    offset = address % page_size',
    '    frame = page_table[page]',
    '    if frame == -1:',
    '        print("page fault")',
    '        return -1',
    '    physical = frame * page_size + offset',
    '    print("page", page, "offset", offset, "frame", frame)',
    '    return physical',
    '',
    'a = translate(12)',
    'b = translate(40)',
    'c = translate(50)',
    'print(a, b, c)'
  ].join('\n'),
  metrics: [
    { key: 'addr', label: { ar: 'عنوان', en: 'address' } },
    { key: 'phys', label: { ar: 'فعلي', en: 'physical' } },
    { key: 'faults', label: { ar: 'أخطاء', en: 'faults' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var pt = snap.globals.page_table || [0, 1, -1, 3];
    var ps = snap.globals.page_size || 16;
    LAB.viz.title(ctx, 12, 14, api.t('العنوان الافتراضي ← صفحة + إزاحة ← إطار', 'virtual address → page + offset → frame'), '#6f8199');
    var addr = 50;
    var frames = snap.frames || [];
    for (var fi = 0; fi < frames.length; fi++) {
      var loc = frames[fi].vars || {};
      if (typeof loc.address === 'number') addr = loc.address;
    }
    var page = Math.floor(addr / ps);
    var off = addr % ps;
    LAB.viz.text(ctx, 20, 40, api.t('العنوان', 'address'), { size: 9.5, color: '#6f8199' });
    LAB.viz.box(ctx, 20, 48, 90, 34, { fill: 'rgba(124,140,248,.16)', stroke: 'rgba(124,140,248,.6)', r: 5, label: String(addr), size: 13, color: '#c7cfff', mono: true });
    LAB.viz.box(ctx, 120, 48, 80, 34, { fill: 'rgba(74,210,192,.14)', stroke: 'rgba(74,210,192,.5)', r: 5, label: api.t('صفحة ', 'page ') + page, size: 10.5, color: '#bff3ea' });
    LAB.viz.box(ctx, 210, 48, 80, 34, { fill: 'rgba(247,178,63,.14)', stroke: 'rgba(247,178,63,.5)', r: 5, label: api.t('إزاحة ', 'offset ') + off, size: 10.5, color: '#ffe0a3' });

    LAB.viz.text(ctx, 20, 104, api.t('جدول الصفحات', 'page table'), { size: 10, color: '#6f8199', bold: true });
    var tw = (w - 40) / pt.length;
    pt.forEach(function (frame, i) {
      var isTarget = i === page;
      var onDisk = frame === -1;
      LAB.viz.box(ctx, 20 + i * tw + 3, 112, tw - 6, 40, {
        fill: isTarget ? (onDisk ? 'rgba(239,100,114,.2)' : 'rgba(91,217,122,.18)') : 'rgba(20,34,52,.9)',
        stroke: isTarget ? (onDisk ? 'rgba(239,100,114,.7)' : 'rgba(91,217,122,.7)') : 'rgba(45,70,98,.8)', r: 5,
        label: (onDisk ? api.t('قرص', 'disk') : String(frame)), size: 10.5,
        color: onDisk ? '#ffb3bb' : '#dfe9f7'
      });
      LAB.viz.text(ctx, 20 + i * tw + tw / 2, 164, 'p' + i, { size: 9, color: '#5f7a99', align: 'center' });
    });

    LAB.viz.text(ctx, 20, 192, api.t('الإطارات الفعلية', 'physical frames'), { size: 10, color: '#6f8199', bold: true });
    var fw = (w - 40) / 4;
    for (var f = 0; f < 4; f++) {
      var holds = pt.indexOf(f);
      LAB.viz.box(ctx, 20 + f * fw + 3, 200, fw - 6, 34, {
        fill: holds === page ? 'rgba(91,217,122,.16)' : 'rgba(20,34,52,.85)',
        stroke: holds === page ? 'rgba(91,217,122,.6)' : 'rgba(45,70,98,.8)', r: 5,
        label: holds >= 0 ? api.t('صفحة ', 'page ') + holds : api.t('فاضي', 'free'), size: 9.5, color: holds >= 0 ? '#dfe9f7' : '#40566f'
      });
    }
    var last = (snap.out || []).slice(-1)[0] || '';
    var fault = String(last).indexOf('fault') >= 0;
    LAB.viz.box(ctx, 20, h - 60, w - 40, 30, {
      fill: fault ? 'rgba(60,20,24,.85)' : 'rgba(16,34,30,.85)',
      stroke: fault ? 'rgba(239,100,114,.55)' : 'rgba(91,217,122,.45)', r: 5,
      label: fault ? api.t('page fault: الصفحة على القرص', 'page fault: the page is on disk') : api.t('ترجمة ناجحة', 'translation ok'),
      size: 10, color: fault ? '#ffb3bb' : '#b8f0c5'
    });
    if (m.addr) m.addr.set(addr);
    if (m.phys) m.phys.set(snap.globals.a === undefined ? '—' : snap.globals.a);
    if (m.faults) m.faults.set((snap.out || []).filter(function (l) { return String(l).indexOf('fault') >= 0; }).length);
  }
});
