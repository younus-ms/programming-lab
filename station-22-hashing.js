// المحطة 22 · دالة التجزئة: النص بيتحول لرقم خانة
// الفكرة: القاموس بيحوّل المفتاح لرقم، والرقم بيحدد الخانة. الحساب هنا حقيقي حرف بحرف.
// الرسم: حروف المفتاح داخلة في ماكينة، والهاش الجاري بيتغيّر، والخانة الناتجة بتضيء.
LAB.def({
  num: 22, id: 'hashing', category: 'dicts',
  title: { ar: 'دالة التجزئة: من النص لرقم الخانة', en: 'A hash function: from text to slot number' },
  subtitle: { ar: 'حساب الهاش', en: 'computing a hash' },
  card: { ar: 'كل حرف بيتحوّل لرقمه، والهاش بيتحدّث، وفي الآخر باقي القسمة بيحدد الخانة.', en: 'Each character becomes its code, the hash updates, and the remainder picks the slot.' },
  fact: {
    ar: 'دالة التجزئة بتحوّل مفتاح متغيّر الطول لرقم ثابت المدى. الكود هنا بيعمل اللي بتعمله الدوال الحقيقية: h = (h × 31 + رمز الحرف) ثم باقي القسمة على عدد الخانات. النتيجة نفسها لكل مرة لنفس النص، وده شرط أساسي، وإلا القاموس مش هيلاقي المفتاح اللي خزّنه.',
    en: 'A hash function turns a variable-length key into a number in a fixed range. The code does what real functions do: h = (h × 31 + code point), then the remainder modulo the number of slots. The same text always gives the same number, a hard requirement, or the dictionary could never find the key it stored.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> غيّر الاسم في السطر الأول، وشوف الهاش والخانة بيتغيّروا، ولو غيّرت حرف واحد بس.',
    en: '<b>Try this:</b> change one letter of the name and watch the hash and slot change.'
  },
  takeaway: {
    ar: '<b>الخلاصة:</b> الهاش مش تشفير، هو رقم سريع الحساب، وأي حد يقدر يعيد حسابه. سرّية القاموس مش من الهاش.',
    en: '<b>Takeaway:</b> a hash is not encryption, it is a fast number anyone can recompute. A dictionary\'s privacy does not come from hashing.'
  },
  source: { label: 'CPython string hash (siphash), the station uses the classic h*31 + code model', url: 'https://docs.python.org/3/reference/datamodel.html#object.__hash__' },
  ratio: 0.6,
  code: [
    'key = "Sara"',
    'size = 8',
    'h = 0',
    'for ch in key:',
    '    h = (h * 31 + ord(ch)) % 100000',
    '    print(ch, ord(ch), h)',
    'slot = h % size',
    'print("slot:", slot)'
  ].join('\n'),
  metrics: [
    { key: 'h', label: { ar: 'الهاش', en: 'hash' } },
    { key: 'slot', label: { ar: 'الخانة', en: 'slot' } }
  ],
  draw: function (ctx, w, h, snap, api, m) {
    LAB.viz.clear(ctx, w, h);
    var key = snap.globals.key || '';
    var hval = snap.globals.h || 0;
    var slot = snap.globals.slot;
    LAB.viz.title(ctx, 12, 14, api.t('حرف حرف: الهاش الجاري', 'character by character: the running hash'), '#6f8199');
    var cw = Math.min(46, (w - 60) / Math.max(1, key.length));
    var x0 = (w - cw * key.length) / 2;
    for (var i = 0; i < key.length; i++) {
      var x = x0 + i * cw;
      LAB.viz.box(ctx, x + 2, 30, cw - 4, 40, { fill: 'rgba(16,28,42,.92)', stroke: 'rgba(45,70,98,.9)', r: 6, label: key[i], size: 15, color: '#f2d6f2', mono: true });
      LAB.viz.text(ctx, x + cw / 2, 82, String(key.charCodeAt(i)), { size: 9.5, color: '#6f8199', align: 'center', mono: true });
    }
    LAB.viz.box(ctx, 20, 100, w - 40, 40, { fill: 'rgba(224,123,224,.10)', stroke: 'rgba(224,123,224,.5)', r: 7 });
    LAB.viz.text(ctx, 32, 120, 'h = (h × 31 + code) % 100000  =  ' + hval, { size: 11.5, color: '#f2d6f2', mono: true });
    // الخانات
    var size = snap.globals.size || 8;
    var bw = (w - 40) / size;
    for (var s = 0; s < size; s++) {
      var bx = 20 + s * bw;
      var on = (slot === s);
      LAB.viz.box(ctx, bx + 2, h - 74, bw - 4, 40, { fill: on ? 'rgba(74,210,192,.28)' : 'rgba(16,28,42,.9)', stroke: on ? 'rgba(74,210,192,.85)' : 'rgba(45,70,98,.85)', r: 5, label: String(s), size: 11, color: on ? '#bff3ea' : '#4c627d', mono: true });
    }
    LAB.viz.text(ctx, 20, h - 26, api.t('الخانة = الهاش % عدد الخانات', 'slot = hash % number of slots'), { size: 10, color: '#6f8199' });
    if (m.h) m.h.set(hval);
    if (m.slot) m.slot.set(slot == null ? '·' : slot);
  }
});
