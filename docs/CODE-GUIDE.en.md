# Code guide · Programming Lab

How the lab is built, how the interpreter works, how one station is put together, what each of the
hundred programs does, and how to add the next one.

Arabic version: `docs/CODE-GUIDE.ar.md`. Behaviour and simplifications per station: `SOURCES.md`.

---

## 1. The shape of the project

| File | Role |
|---|---|
| `engine.js` | The LabLang interpreter: lexer, parser, step VM, snapshot, `repr`. No DOM, no UI. |
| `core.js` | The app: routing, Arabic/English, index, station page, code panel, variables, call stack, console, canvas stage, metrics. |
| `station-NN-*.js` | One station per file: its program, its text, its drawing. |
| `styles.css`, `template.html` | Look and the single-page shell. |
| `build.mjs` | Inlines everything into `Programming-Lab.html`. |
| `SOURCES.md` | Per station: claim, real behaviour, what is simplified, source URL. |

`node build.mjs` writes one self-contained file: no server, no network, no dependencies. Opening it
from a USB stick works.

---

## 2. LabLang · the language the stations are written in

It is Python-shaped on purpose, so the code in a station reads like the code a student already knows.

| Construct | Works |
|---|---|
| Numbers | `1`, `2.5`, `1e3`; `+ - * / // % **`, comparisons, `and or not`, `^` (XOR), `&`, `|` |
| Strings | `"text"`, `'text'`, escapes `\n \t \\ \"`, `+`, `len`, indexing `s[0]`, `ord`, `str`, `int`, `float` |
| Lists | `[1, 2, 3]`, indexing and assignment, `append`, `remove`, `pop`, `len`, `in` |
| Dicts | `{"a": 1}`, `d[k]`, `d.get(k, default)`, `keys`, `in`, `len` |
| Control | `if / elif / else`, `while`, `for x in <list or range>`, `break`, `continue` |
| Functions | `def`, `return`, recursion, closures, functions as values, `fn.name` |
| Classes | `class`, `__init__`, `self`, methods, single inheritance, `super()`-style parent call |
| Errors | `try / except / except X / finally`, `raise`, real error types (ZeroDivisionError, KeyError, …) |
| Files | `open`, `read`, `write`, `close` on an in-memory virtual filesystem |
| Output | `print(...)` with several arguments |

**Not supported** (the parser rejects it): tuples (`return a, b`), slicing (`a[1:]`), list
comprehensions, f-strings, `with`, decorator syntax `@`, `import` of real modules. A parse error is
thrown, `core.js` catches it and the station shows the error line instead of running.

Each **step** executes one statement. That is the whole trick: the drawing is a function of the state
after a statement, so stepping is honest by construction.

---

## 3. How the engine runs a station

```
source text
   ↓ lex()        tokens, with INDENT / DEDENT from indentation (Python-style)
   ↓ parse()      a tree of statements, every node carries its line number
   ↓ new VM()     a generator that yields once per statement
   ↓ step()       executes exactly one statement
   ↓ snapshot()   the state the station draws from
```

`ProgLab` (exported on `window`) gives you:

```js
const vm = new ProgLab.VM(code, { files: { "a.txt": "hello" } });
vm.start();
vm.step();                 // one statement
vm.runToEnd(20000);        // to the end or the step limit, returns the last snapshot
ProgLab.repr(value);       // how a value is printed in the panels
```

A snapshot looks like this:

```js
{
  line: 7,                       // the line about to run / just ran
  steps: 12,
  done: false,
  error: null,                   // or { type, message, line }
  frames: [ { name: "build", line: 5, depth: 1, vars: {...} } ],   // the call stack, innermost last
  globals: { ... },              // module-level variables
  heap: [ { id: 1, kind: "list", value: [...] } ],                 // objects with stable ids
  out: [ "line printed", ... ],  // console output so far
  calls: [ ... ]                 // call/return records, used by the recursion-tree stations
}
```

`heap` is what makes pointer and reference drawings real: an object's `id` stays the same for its
whole life, so an arrow from a frame to `#3` means something.

---

## 4. How one station file is shaped

```js
LAB.def({
  num: 42, id: 'file-lines', category: 'files',
  title:    { ar: '…', en: '…' },
  subtitle: { ar: '…', en: '…' },
  card:     { ar: '…', en: '…' },   // one line under the title
  fact:     { ar: '…', en: '…' },   // the explanation
  tryThis:  { ar: '…', en: '…' },   // one thing to change
  takeaway: { ar: '…', en: '…' },   // the sentence to remember
  source:   { label: '…', url: '…' },
  ratio: 0.58,                       // height of the drawing relative to its width
  code: [ '…', '…' ].join('\n'),     // the program, the real one
  metrics: [ { key: 'lines', label: { ar: 'أسطر', en: 'lines' } } ],
  draw: function (ctx, w, h, snap, api, m) { … }
});
```

`LAB.def` builds the stage and the metric cards, wires the redraw to every step, and calls your `draw`
with:

- `ctx, w, h`, the canvas and its size in CSS pixels;
- `snap`, the snapshot above;
- `api.t(ar, en)`, the current language, `api.snap()`, `api.redraw()`;
- `m`, one handle per metric: `m.lines.set(12)`.

Stations that need their own controls use `LAB.define` with an `init(api)` instead, as station 1 does.

---

## 5. The drawing API and the two-language rules

```js
LAB.viz.clear(ctx, w, h);                                  // background
LAB.viz.title(ctx, 12, 14, text, color);                   // small caption
LAB.viz.text(ctx, x, y, str, { size, color, align, mono, bold, dir });
LAB.viz.box(ctx, x, y, w, h, { fill, stroke, r, label, size, color, mono, sub });
LAB.viz.arrow(ctx, x1, y1, x2, y2, { color, lw, dash, curve, head, label });
LAB.viz.line(ctx, x1, y1, x2, y2, color, width);
```

Rules the whole lab follows:

- **Everything on screen comes from the snapshot.** No timers, no `setTimeout`, no stored animation
  state. If a value is on the canvas, the program computed it.
- **Code and values are left-to-right even in the Arabic UI.** Canvas text passes `dir: 'ltr'` and
  `mono: true` for anything that is code, a value, an address or a number; the Arabic labels around it
  stay RTL. In the HTML panels the same rule is `direction: ltr; unicode-bidi: plaintext`.
- **Nothing depends on a single moment.** Fast run feeds every step to `draw`, so a visual that only
  exists mid-loop (a frame being pushed, a page fault) still appears.
- Colours carry meaning and stay consistent: teal = data/ok, amber = a reference or a warning, pink =
  pattern/string, red = failure, grey = swept/unused.

---

## 6. What each station's program does

One row per station: the program that actually runs, and the drawing it drives.

### Variables & types (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 1 | المتغيّر: اسم مربوط بمكان في الذاكرة | ٩ إسنادات، وجمع int+float | خانات ذاكرة بعناوين وأنواع وتمثيل ثنائي |
| 2 | العدد ليه سقف: الطوفان في 8 بت | حلقة `% 256` بتحاكي خانة ٨ بت | ٨ خانات بت + عدّاد بيلفّ |
| 3 | النص سلسلة حروف لها أماكن | حلقة على النص و `ord()` | خانات حروف بأماكنها ورموز Unicode |
| 4 | إيه اللي يُعتبر «صح» في الشرط؟ | حلقة على ٨ قيم مع if/else | قمع حقيقة ومصباح لكل قيمة |
| 5 | التحويل بين الأنواع | `int/float/str` مع try/except | ماكينة تحويل وسكة خطأ |

### Conditions & loops (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 6 | التفريع: طريق واحد بس | سلسلة if/elif/else | مخطط بوابات والبوابة المضيئة |
| 7 | حلقة while: الخطأ على الحد | حلقتان `<=` و `<` | سلّم دورات مزدوج |
| 8 | for: مراكم بيتبني دورة بدورة | حلقة على range وجمع | شريط مراكم بيطول |
| 9 | حلقة جوه حلقة | حلقتان متداخلتان ٣×٤ | جدول بيتعبّى خانة خانة |
| 10 | break و continue | بحث مع تخطّي ووقوف | صف عناصر بألوان الحالة |

### Functions & recursion (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 11 | نداء الدالة: إطار جديد فوق المكدّس | نداء متداخل مع رجوع | برج إطارات والإطار الحالي مضيء |
| 12 | النطاق: الأرقام تنسخ، والقوائم تشارك | محلي/عام ومرجع القائمة | نطاقان + كائن قائمة بسهمين |
| 13 | التكرار الذاتي: الدالة بتنادي نفسها | `fact(5)` مع حالة أساسية | برج إطارات بيطلع وينزل |
| 14 | شجرة النداءات: الشغل المكرّر | `fib(6)`، ٢٥ نداء | شجرة النداءات الحقيقية وعددها |
| 15 | الإغلاق: الدالة بتشيل ذاكرتها | `make_counter` مرتين | صندوقان لعدّادين مستقلين |

### Arrays & lists (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 16 | القائمة: خانات متجاورة بأماكن | قراءة بالمكان وإضافة | شريط خانات وعدّاد طول |
| 17 | نمو القائمة: السعة بتتضاعف | حلقة بتحاكي تضاعف السعة | شريط سعة/طول وعلامات النسخ |
| 18 | الإضافة في النص: مين اتحرك؟ | `insert` و `remove` | صف بأسهم زحزحة |
| 19 | مرجع ولا نسخة؟ | `b = a` مقابل `a.copy()` | ثلاثة أسماء وصندوقان |
| 20 | المصفوفة: قائمة من صفوف | `grid[1][2]` ومجموع | شبكة خانات بصفوف منفصلة |

### Dictionaries & hashing (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 21 | القاموس: بتدوّر بالمفتاح مش بالمكان | إنشاء، قراءة، `get`، مجموع | خانات مفتاح ← قيمة |
| 22 | دالة التجزئة: من النص لرقم الخانة | `h = h×31 + code` | حروف ورقم هاش جارٍ وخانة |
| 23 | التصادم: مفتاحان في نفس الخانة | ٦ مفاتيح في ٥ خانات | خمس خانات بسلاسل |
| 24 | معامل التحميل: إمتى الجدول يكبر | تضاعف الخانات وإعادة حساب | شريط امتلاء وجدول بعد التوزيع |
| 25 | قاموس ولا قائمة؟ عدّ الخطوات | عدّ مقارنات فعلي | مقارنة خطوات البحث |

### Pointers & memory (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 26 | المكدّس والكومة: مين ساكن فين | إطار بيفضل بعد الرجوع | عمودان وأسهم من الإطار للكائن |
| 27 | المؤشر: اسمين، كائن واحد | تعديل من دالتين | أسماء وأسهم لنفس الكائن |
| 28 | عدّ المراجع: إمتى الكائن يتحرّر | اسمان ثم `None` | عدّاد مراجع وسهم بيتشال |
| 29 | عمق المكدّس: التكرار اللي بيوقع | حد صغير بيرمي استثناء | عمود إطارات وسقف مرسوم |
| 30 | قرب الذاكرة: المتصل أسرع | عدّ الكتل المقروءة | كتل متصلة مقابل متفرقة |

### Objects & inheritance (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 31 | الكلاس مخطط، والكائن نسخة | كلاس بحقلين ودالة | مخطط + كائنات بحقولها |
| 32 | الباني: الكائن بيتولد بحقوله | `__init__` وإيداع | خط حياة الكائن والحقول |
| 33 | الوراثة: الابن بياخد من الأب | `Dog(Animal)` و `Cat(Animal)` | شجرة كلاسات وإعادة تعريف |
| 34 | تعدد الأشكال: نفس النداء | حلقة على `zoo` | صف كائنات ونداء واحد |
| 35 | التركيب: كائن جوه كائن | `Car` فيه `Engine` | كائنان بسهم بينهم |

### Errors & exceptions (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 36 | أنواع الأخطاء: كل خطأ وسببه | `IndexError`/`KeyError`/`ZeroDivision` | ثلاثة أخطاء وأسبابها |
| 37 | try/except: خطة بديلة | تحويل فاشل وقيمة افتراضية | مساران: نجاح وبديل |
| 38 | finally: التنظيف في كل الحالات | فتح/كتابة/خطأ/إغلاق | دورة حياة الملف |
| 39 | ارفع خطأ بنفسك | `raise ValueError` | بوابة تحقق ورسالة |
| 40 | قراءة الأثر: من الرسالة للسطر | traceback من نداءين | سلسلة نداءات + الخطأ |

### Files & I/O (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 41 | ملف: نكتب، نقفل، نقرأ | كتابة ٣ أسطر ثم قراءتها | صفحة الملف والأسطر بتظهر |
| 42 | قراءة سطر سطر: المؤشر بيتحرك | `readlines` وحلقة عدّ | مؤشر قراءة بينزل |
| 43 | CSV: من سطر لصف في جدول | تقسيم وتحويل ومجموع | أسطر خام ← جدول |
| 44 | المخزن المؤقت: ليه لازم تقفل | تجميع ثم تفريغ عند الإغلاق | مخزن فوق وملف تحت |
| 45 | المسار: الملف مش موجود | `FileNotFoundError` وخطة بديلة | شجرة مجلد والملف بيظهر |

### Concurrency (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 46 | حالة التسابق: تحديث ضايع | جدول تبادل بيضيّع تحديث | خطان زمنيان وعدّاد |
| 47 | القفل: مهمة واحدة جوه | نفس الجدول مع قفل | باب قفل ومهمتان |
| 48 | الجمود: كل واحد ماسك ومستني | ترتيب أقفال معاكس | دائرة انتظار |
| 49 | المنتج والمستهلك: طابور بسعة | سعة محدودة وحالات انتظار | طابور خانات وعدّاد انتظار |
| 50 | مجمع العمال: تسلسلي ولا متوازي | ٨ مهام على ٤ عمال | مخطط جانت |

### Networking (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 51 | طلب HTTP: رسالة ليها شكل | بناء طلب ورد بكود حالة | عميل/سيرفر وبناء الرسالة |
| 52 | مصافحة TCP: ثلاث خطوات | SYN → SYN-ACK → ACK | ثلاثة أسهم وحالة كل طرف |
| 53 | DNS: من الاسم لعنوان | خطوات باردة مقابل كاش | سلسلة استعلام وكاش |
| 54 | عنوان IP: شبكة وجهاز | قناع /24 وحساب الأجهزة | ٣٢ بت ملوّنة |
| 55 | التوجيه و TTL | نقص TTL حتى الصفر | مسار قفزات وموت الحزمة |

### Databases (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 56 | استعلام: اختيار صفوف بشرط | فلترة ومجموع | جدول وصفوف مختارة |
| 57 | الربط: صفوف بتلتقي بمفتاح | inner join بحلقتين | جدولان ومفتاح مشترك |
| 58 | الفهرس: من مرور كامل لوصول مباشر | 10,000 مقابل 14 | مقارنة مقارنات |
| 59 | المعاملة: الكل أو لا شيء | خصم وإضافة و rollback | سجل معاملة وتراجع |
| 60 | المفتاح الأساسي: منع التكرار | قيد فريد على id | محاولة مكررة بترتد |

### Complexity & Big-O (3)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 61 | عدّ العمليات: إزاي نقيس التعقيد | عدّ فعلي n(n+1)/2 | أعمدة خطوات لكل حجم |
| 62 | منحنيات النمو: n و n² و log n | قيم محسوبة لأحجام متزايدة | ثلاثة منحنيات بمقياس لوغاريتمي |
| 63 | البحث الخطي والثنائي | عدّ مقارنات البحثين | نطاق بيتقلّص على الصف |

### Sorting & searching (7)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 64 | ترتيب الفقاعات | مقارنات وتبديلات حقيقية | أعمدة بتبدّل مكانها |
| 65 | ترتيب الاختيار | تبديلات ≤ عدد العناصر | جزء مرتّب وأصغر متبقٍّ |
| 66 | ترتيب الإدراج | حركات بتقلّ على بيانات مرتبة | عنصر بيتحرك لمكانه |
| 67 | ترتيب الدمج | دمج تكرارى وعدّ مقارنات | نطاقات lo/mid/hi |
| 68 | الترتيب السريع | تقسيم حقيقي وعدّ | محور وقسمة |
| 69 | مقارنة الترتيبات | ثلاثة ترتيبات على نفس البيانات | ثلاثة أعمدة عدّادات |
| 70 | من n² لـ n: زوج مجموعه هدف | حل ساذج مقابل قاموس | مقارنة محاولات |

### Trees & graphs (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 71 | الشجرة الثنائية: عقدة وفروع | بناء و in-order حقيقي | شجرة مرسومة وترتيب المرور |
| 72 | شجرة البحث: نص الشجرة بيتبعد | ٤ خطوات للوصول لـ 7 | مسار البحث مضيء |
| 73 | ارتفاع الشجرة والتوازن | حساب الارتفاع تكراريًا | شجرة وعمود ارتفاع |
| 74 | الرسم البياني: BFS بالموجات | BFS بطابور حقيقي | رسم بياني ومسافات |
| 75 | DFS: النزول في العمق | كشف دايرة بعلامات رمادية | ثلاث حالات للعقد |

### Cryptography (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 76 | شفرة قيصر | تشفير وفك بإزاحة | صفوف حروف وتحويلها |
| 77 | XOR: نفس العملية بتقفل وتفتح | تشفير وفك بـ XOR | بتات ومفتاح |
| 78 | كلمات السر: هاش وملح | هاش + ملح مقابل بدون | مستخدمان وبصمتان |
| 79 | المفتاح العام: RSA صغير | تشفير وفك بأس معياري | طرفان ومفتاحان |
| 80 | السلامة: تعديل حرف بيكشف نفسه | بصمة قبل وبعد التعديل | بصمتان ومقارنة |

### Testing (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 81 | الاختبار: الكود بيثبت نفسه | دالة `add` وأربع حالات مقارنة وعدّادين | صف اختبارات بـ متوقع/فعلي وعلامة لكل حالة |
| 82 | حالات الحدود: الغلط بيسكن في الأطراف | متوسط قائمة مع `try/except` للفاضي | خمس حالات طرفية وعدّاد نجاح/فشل |
| 83 | البديل الوهمي: اختبار من غير الاعتماد | دالة وهمية بترجّع "OK" وبتسجّل النداء | سجل نداءات وسهم للبديل |
| 84 | التغطية: أي فروع اتجرّبت فعلًا؟ | ثلاثة اختبارات على `classify` | ثلاثة فروع بعلامة ✓ وفرع ميت |
| 85 | الانحدار: اختبار بيمنع الرجوع | `max_of` الغلط مقابل `max_fixed` | قبل الإصلاح وبعده والنتيجة |

### Design patterns (5)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 86 | الاستراتيجية: الخوارزمية قابلة للتبديل | قاموس دوال واختيار واحدة بالاسم | ثلاث استراتيجيات والعميل واحد |
| 87 | المراقب: تغيير واحد بيبلّغ الكل | قائمة مستمعين ونداء كل واحد | مخزن ومشتركين وإشعاراتهم |
| 88 | المصنع: الإنشاء في مكان واحد | `make(kind)` بترجّع كائن | المصنع بيقرر الكلاس |
| 89 | الوحيد: نسخة واحدة مشتركة | `Config` واحد مع `set/get` | قراءات كتير لنفس النسخة |
| 90 | المزيّن: تغليف دالة بدالة | `logged(fn)` بترجّع wrapper | طبقات النداء وسجل المزيّن |

### Mixed capstones (10)

| # | Station | What the program does | What you see |
|---|---|---|---|
| 91 | كاش LRU: الأقل استخدامًا بيخرج | `put/get` وطرد الأقدم لما يتملي | ترتيب الاستخدام والطرد |
| 92 | مرشّح بلوم: «مش موجود» إجابة قاطعة | هاشان و`maybe` بيفحص البتات | مصفوفة بتات ونتائج فعلية |
| 93 | محدّد المعدل: دلو الرموز | ٩ أحداث مع تجديد ورفض | دلو ورموز وأحداث الخدمة |
| 94 | حلقة الأحداث: طابور بيمشي بالترتيب | مهام بتضيف `parse` للطابور | الطابور والحلقة |
| 95 | محلّل JSON: من نص لبنية | قراءة اسم وقيمة من `{"port": 8080}` | مؤشر بيتحرك حرف حرف والبنية |
| 96 | مطابقة النمط: نقطة ونجمة | مطابقة تكراري مع رجوع للخلف | النمط والنص والخانات |
| 97 | تراجع وإعادة: مكدّسان | `do/undo` ومسح الإعادة بعملية جديدة | مكدّسا التراجع والإعادة |
| 98 | ذاكرة مقسّمة لصفحات | ترجمة عنوان و page fault | عنوان وجدول صفحات وإطارات |
| 99 | جمع القمامة: علّم وامسح | `mark` تكراري من الجذر ثم كنس | كائنات بأسهم والمتعلّم أخضر |
| 100 | خط الترجمة: من نص لنتيجة | تقطيع، أولوية الضرب، تقييم 11 | ثلاث مراحل وتوكنز ونتيجة |
---

## 7. Adding station 101

1. Copy the closest station file, rename it `station-101-<name>.js`, change `num`, `id`, `category`.
2. Write the program first, in `code`. Run it: `node -e` with the engine and `runToEnd`, or open the
   page with `?autorun=1#/s101`. If it throws, fix the program, never the drawing.
3. Write `draw` from `snap` only. Ask: which field of the snapshot proves this sentence? Draw that.
4. Add the row to the README table and an entry to `SOURCES.md` (claim, behaviour, simplified, source).
5. `node build.mjs`, then check both languages:
   `google-chrome --headless=new --screenshot=shot.png "file://…/Programming-Lab.html?autorun=1&lang=ar#/s101"`
   and look at the PNG. Then `lang=en`.
6. Re-run the sweep (section 8). A station is done when the sweep passes and the screenshot reads.

---

## 8. Build, test, publish

```bash
node build.mjs                      # → Programming-Lab.html
node /tmp/sweep.mjs                 # all 100 programs run + both-language draw, 0 failures
```

The sweep loads `engine.js` and `core.js` against a stub DOM, registers every station file, runs each
program to the end on the real VM, then calls `draw` twice (Arabic, English) on a stub canvas. It
catches exactly the two mistakes that are easy to make here: a program the parser cannot handle, and a
drawing that throws halfway and leaves a blank panel.

Publishing keeps the same Drive file IDs (update in place, never re-upload) and pushes the same files
to the private repo. `docs/STATE.md` records both.
