// المحطة 1 · المتغيّرات والأنواع
// الفكرة: المتغيّر اسم مربوط بمكان في الذاكرة، والنوع بيحدد شكل القيمة وحجمها.
// الرسم: خانات ذاكرة بعناوين، كل خانة فيها الاسم والنوع والقيمة، مع تمثيل ثنائي للأعداد.
LAB.define({
  num: 1, id: 'types', category: 'vars',
  title: { ar: 'المتغيّر: اسم مربوط بمكان في الذاكرة', en: 'A variable: a name tied to a slot in memory' },
  subtitle: { ar: 'الأنواع الأساسية', en: 'core types' },
  card: { ar: 'كل متغيّر له نوع بيحدد حجمه في الذاكرة والعمليات المسموحة عليه.', en: 'Every variable has a type that fixes its size in memory and the operations allowed on it.' },
  fact: {
    ar: 'المتغيّر مش «علبة سحرية»: هو اسم بيشير لمكان في الذاكرة. النوع (عدد صحيح، عدد عشري، نص، منطقي) بيحدد كم بايت بياخد المكان، وإيه العمليات المسموحة. جمع نص مع عدد مش هينفع من غير تحويل صريح، وده مش تعنّت من اللغة، ده لأن البايتات بتاعة الاتنين مختلفة.',
    en: 'A variable is not a magic box: it is a name pointing at a place in memory. The type (int, float, string, bool) fixes how many bytes that place takes and which operations make sense. Adding a string to a number fails without an explicit conversion, because the two are stored as different bytes.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شغّل لحد آخر سطر، وبعدين غيّر القيمة في الكود وأعد التشغيل. لاحظ إن العنوان بيفضل واللي بيتغيّر هو المحتوى.',
    en: '<b>Try this:</b> run to the end, then change a value in the code and reset. The address stays; the contents change.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الاسم مش القيمة. الاسم مربوط بمكان، والنوع بيحدد حجم المكان والعمليات المسموحة. لما بتغيّر القيمة، المكان بيفضل والبايتات هي اللي بتتغيّر.',
    en: '<b>Takeaway:</b> the name is not the value. The name is tied to a slot, and the type fixes that slot\'s size and the operations allowed on it. Change the value and the slot stays; the bytes change.'
  },
  source: { label: 'Python Data model, objects, values and types (docs.python.org)', url: 'https://docs.python.org/3/reference/datamodel.html' },
  code: [
    '# كل سطر بيربط اسم بقيمة من نوع معين',
    'age = 44            # int  (عدد صحيح)',
    'price = 19.99       # float (عدد عشري)',
    'name = "Salem"      # str  (نص)',
    'ok = True           # bool (منطقي)',
    '',
    'next_age = age + 1        # نفس النوع: int + int',
    'greeting = name + "!"     # نص + نص = نص',
    'mixed = age + price       # int + float = float',
    '',
    'print(name, age, next_age)'
  ].join('\n'),

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var TYPES = {
      int: { color: '#4ad2c0', size: '28 bytes*', note: { ar: 'عدد صحيح', en: 'integer' } },
      float: { color: '#f7b23f', size: '24 bytes*', note: { ar: 'عدد عشري', en: 'float' } },
      str: { color: '#f0b57a', size: '49+ bytes', note: { ar: 'نص', en: 'text' } },
      bool: { color: '#7c8cf8', size: '28 bytes*', note: { ar: 'منطقي', en: 'boolean' } }
    };
    var mCount = api.metric({ label: { ar: 'متغيّرات', en: 'variables' } });
    var mTypes = api.metric({ label: { ar: 'أنواع مختلفة', en: 'distinct types' } });
    var mLine = api.metric({ label: { ar: 'السطر', en: 'line' } });

    function draw() {
      var snap = api.snap();
      var ctx = st.ctx, w = st.w, h = st.h;
      LAB.viz.clear(ctx, w, h);
      var names = Object.keys(snap.globals).filter(function (k) { return !snap.globals[k] || !snap.globals[k].__fn; });
      var typesSeen = {};
      LAB.viz.title(ctx, 12, 14, api.t('ذاكرة البرنامج، كل اسم في خانة', 'program memory,  one slot per name'), '#6f8199');
      // رسم الخانات: كل متغيّر في صف فيه الاسم، النوع، القيمة، والعنوان
      var rowH = Math.min(30, (h - 40) / Math.max(1, names.length));
      names.forEach(function (n, i) {
        var v = snap.globals[n];
        var t = window.ProgLab.typeName(v);
        typesSeen[t] = 1;
        var meta = TYPES[t] || { color: '#93a6c0', size: '·' };
        var y = 26 + i * rowH;
        var isNew = snap.line && snap.line > 0;
        LAB.viz.box(ctx, 12, y, w - 24, rowH - 4, { fill: 'rgba(16,28,42,.92)', stroke: meta.color + '55' });
        LAB.viz.text(ctx, 22, y + (rowH - 4) / 2, '0x' + (4096 + i * 8).toString(16).toUpperCase(), { size: 9.5, color: '#40566f', mono: true });
        LAB.viz.text(ctx, 76, y + (rowH - 4) / 2, n, { size: 11.5, color: '#dbe8fb', mono: true, bold: true });
        // شارة النوع
        var tx = 76 + Math.min(150, n.length * 8 + 22);
        LAB.viz.box(ctx, tx, y + 4, 54, rowH - 12, { fill: meta.color + '22', stroke: meta.color + '66', r: 5, label: t, size: 9.5, color: meta.color, mono: true });
        LAB.viz.text(ctx, tx + 62, y + (rowH - 4) / 2, window.ProgLab.repr(v).slice(0, 26), { size: 11.5, color: meta.color, mono: true });
        // تمثيل ثنائي للأعداد الصحيحة: يوضّح إن القيمة بتتخزن كبتات
        if (t === 'int') {
          var bits = (v >>> 0).toString(2).padStart(8, '0');
          LAB.viz.text(ctx, w - 20, y + (rowH - 4) / 2, bits, { size: 10, color: '#3f7d72', mono: true, align: 'right' });
        } else {
          LAB.viz.text(ctx, w - 20, y + (rowH - 4) / 2, meta.size, { size: 9.5, color: '#40566f', align: 'right' });
        }
      });
      if (!names.length) {
        LAB.viz.text(ctx, w / 2, h / 2, api.t('اضغط «خطوة» لتبدأ التنفيذ', 'press Step to start running'), { size: 12, color: '#4c627d', align: 'center' });
      }
      mCount.set(names.length);
      mTypes.set(Object.keys(typesSeen).length);
      mLine.set(snap.line || 0);
    }

    api.onStep(draw);
    st.redraw = draw;
  }
});
