// ==========================================================================
// محرّك مختبر البرمجة — Programming Lab engine
// --------------------------------------------------------------------------
// ده مفسّر حقيقي للغة صغيرة شبه بايثون اسمها LabLang، مش رسوم متحركة جاهزة.
// الكود المكتوب في كل محطة بيتنفّذ فعلًا: المحلّل اللغوي (lexer) يقطّعه،
// والمحلّل النحوي (parser) يبني شجرة، والمنفّذ (VM) يمشي على الشجرة سطر سطر
// وينتج حالة حقيقية: المتغيّرات، مكدّس الاستدعاء، الكومة (heap)، والمخرجات.
// كل خطوة (step) بتنفّذ جملة واحدة، فالطالب بيشوف الحالة بتتغيّر أمامه.
//
// المدعوم: أرقام، نصوص، قوائم، قواميس، دوال، تكرار، شروط، استثناءات،
// كلاسات ووراثة، ملفات (نظام ملفات وهمي في الذاكرة)، وطباعة.
// ==========================================================================
(function (root) {
  'use strict';

  // ------------------------------- lexer ---------------------------------
  // المقطّع: بيحوّل النص لمجموعة توكنات. المسافات البادئة (indentation) بتتحوّل
  // لـ INDENT / DEDENT زي بايثون، عشان الكود يبقى مقروء ومألوف للطالب.
  var KEYWORDS = {
    'if': 1, 'elif': 1, 'else': 1, 'while': 1, 'for': 1, 'in': 1, 'def': 1, 'return': 1,
    'break': 1, 'continue': 1, 'pass': 1, 'try': 1, 'except': 1, 'finally': 1, 'raise': 1,
    'class': 1, 'and': 1, 'or': 1, 'not': 1, 'True': 1, 'False': 1, 'None': 1, 'is': 1,
    'import': 1, 'from': 1, 'as': 1, 'global': 1, 'lambda': 1, 'with': 1
  };

  function lex(src) {
    var toks = [];
    var i = 0, line = 1, depth = 0;
    var indents = [0];
    var atLineStart = true;
    var n = src.length;

    function push(t, v, ln) { toks.push({ t: t, v: v, line: ln || line }); }

    while (i < n) {
      if (atLineStart && depth === 0) {
        // حساب المسافة البادئة في أول السطر (مسافات فقط؛ أي تاب = 4 مسافات)
        var col = 0, j = i;
        while (j < n && (src[j] === ' ' || src[j] === '\t')) { col += src[j] === '\t' ? 4 : 1; j++; }
        // سطر فاضي أو تعليق فقط: نتجاهله بدون تغيير المسافة البادئة
        if (j >= n || src[j] === '\n' || src[j] === '#') {
          while (j < n && src[j] !== '\n') j++;
          if (j < n) { j++; line++; }
          i = j; continue;
        }
        if (col > indents[indents.length - 1]) { indents.push(col); push('ind', col); }
        else if (col < indents[indents.length - 1]) {
          while (indents.length > 1 && col < indents[indents.length - 1]) { indents.pop(); push('ded', col); }
          if (col !== indents[indents.length - 1]) throw new Error('IndentationError at line ' + line);
        }
        i = j; atLineStart = false;
      }
      var c = src[i];
      if (c === ' ' || c === '\t' || c === '\r') { i++; continue; }
      if (c === '#') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '\n') { if (depth === 0) push('nl', '\n'); line++; i++; atLineStart = true; continue; }
      // نص: علامات اقتباس مفردة أو مزدوجة، مع دعم \n و \t و \"
      if (c === '"' || c === "'") {
        var q = c, s = '';
        i++;
        while (i < n && src[i] !== q) {
          if (src[i] === '\\') {
            var nx = src[i + 1];
            s += nx === 'n' ? '\n' : nx === 't' ? '\t' : nx === '\\' ? '\\' : nx === q ? q : '\\' + nx;
            i += 2; continue;
          }
          if (src[i] === '\n') line++;
          s += src[i]; i++;
        }
        i++;
        push('str', s); continue;
      }
      if (c >= '0' && c <= '9' || (c === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
        var start = i;
        while (i < n && /[0-9]/.test(src[i])) i++;
        if (src[i] === '.') { i++; while (i < n && /[0-9]/.test(src[i])) i++; }
        if (src[i] === 'e' || src[i] === 'E') { i++; if (src[i] === '-' || src[i] === '+') i++; while (i < n && /[0-9]/.test(src[i])) i++; }
        push('num', Number(src.slice(start, i))); continue;
      }
      if (/[A-Za-z_\u0600-\u06FF]/.test(c)) {
        var s0 = i;
        while (i < n && /[A-Za-z0-9_\u0600-\u06FF]/.test(src[i])) i++;
        var w = src.slice(s0, i);
        push(KEYWORDS[w] ? 'kw' : 'name', w); continue;
      }
      // معاملات: نجرّب الطولين أولًا (== و != و <= و >= و // و ** و += ...)
      var three = src.substr(i, 3), two = src.substr(i, 2);
      if (['//=', '**='].indexOf(three) >= 0) { push('op', three); i += 3; continue; }
      if (['==', '!=', '<=', '>=', '//', '**', '+=', '-=', '*=', '/=', '%=', '->'].indexOf(two) >= 0) { push('op', two); i += 2; continue; }
      if ('+-*/%<>=()[]{},:.^&|'.indexOf(c) >= 0) {
        if ('([{'.indexOf(c) >= 0) depth++;
        if (')]}'.indexOf(c) >= 0) depth--;
        push('op', c); i++; continue;
      }
      throw new Error('Unexpected character ' + JSON.stringify(c) + ' at line ' + line);
    }
    if (toks.length && toks[toks.length - 1].t !== 'nl') push('nl', '\n');
    while (indents.length > 1) { indents.pop(); push('ded', 0); }
    push('eof', null);
    return toks;
  }

  // ------------------------------- parser --------------------------------
  // المحلّل النحوي: تحويل التوكنات لشجرة جمل. كل عقدة بتاخد رقم السطر
  // عشان التمييز (highlight) في لوحة الكود يبقى دقيق.
  function Parser(toks) { this.toks = toks; this.p = 0; }
  Parser.prototype = {
    peek: function (k) { return this.toks[this.p + (k || 0)]; },
    at: function (t, v) { var x = this.peek(); return x.t === t && (v == null || x.v === v); },
    atKw: function (v) { return this.at('kw', v); },
    atOp: function (v) { return this.at('op', v); },
    next: function () { return this.toks[this.p++]; },
    expectOp: function (v) { if (!this.atOp(v)) throw new Error('Expected ' + v + ' at line ' + this.peek().line + ' got ' + this.peek().v); return this.next(); },
    expectKw: function (v) { if (!this.atKw(v)) throw new Error('Expected ' + v + ' at line ' + this.peek().line); return this.next(); },
    skipNl: function () { while (this.at('nl')) this.next(); },

    parseModule: function () {
      var body = [];
      this.skipNl();
      while (!this.at('eof')) { body.push(this.parseStatement()); this.skipNl(); }
      return { type: 'Module', body: body, line: 1 };
    },
    parseBlock: function () {
      // بلوك بعد ':' — سطر واحد على نفس السطر أو بلوك مسافات بادئة
      this.skipNl();
      if (this.at('ind')) {
        this.next();
        var body = [];
        while (!this.at('ded') && !this.at('eof')) {
          body.push(this.parseStatement());
          this.skipNl();
        }
        if (this.at('ded')) this.next();
        return body;
      }
      return [this.parseStatement()];
    },
    parseStatement: function () {
      var tk = this.peek();
      var ln = tk.line;
      if (tk.t === 'kw') {
        switch (tk.v) {
          case 'if': return this.parseIf();
          case 'while': return this.parseWhile();
          case 'for': return this.parseFor();
          case 'def': return this.parseDef();
          case 'class': return this.parseClass();
          case 'try': return this.parseTry();
          case 'return': {
            this.next();
            var val = (this.at('nl') || this.at('eof') || this.at('ded')) ? null : this.parseExpr();
            return { type: 'Return', value: val, line: ln };
          }
          case 'break': this.next(); return { type: 'Break', line: ln };
          case 'continue': this.next(); return { type: 'Continue', line: ln };
          case 'pass': this.next(); return { type: 'Pass', line: ln };
          case 'raise': {
            this.next();
            var ex = this.parseExpr();
            return { type: 'Raise', value: ex, line: ln };
          }
          case 'global': this.next(); this.parseExpr(); return { type: 'Pass', line: ln };
          case 'import': { while (!this.at('nl') && !this.at('eof')) this.next(); return { type: 'Pass', line: ln }; }
          case 'from': { while (!this.at('nl') && !this.at('eof')) this.next(); return { type: 'Pass', line: ln }; }
        }
      }
      // إسناد أو تعبير
      var expr = this.parseExpr();
      var op = this.peek();
      if (op.t === 'op' && (op.v === '=' || /^(\+|-|\*|\/|\/\/|%)=$/.test(op.v))) {
        var ops = [];
        var targets = [expr];
        while (this.at('op') && (this.peek().v === '=' || /=$/.test(this.peek().v))) {
          ops.push(this.next().v);
          targets.push(this.parseExpr());
        }
        var value = targets.pop();
        return { type: 'Assign', targets: targets, op: ops[ops.length - 1] || '=', value: value, line: ln };
      }
      return { type: 'Expr', value: expr, line: ln };
    },
    parseIf: function () {
      var ln = this.peek().line;
      this.expectKw('if');
      var cond = this.parseExpr();
      this.expectOp(':');
      var body = this.parseBlock();
      var orelse = [];
      this.skipNl();
      while (this.atKw('elif')) {
        this.next();
        var c2 = this.parseExpr();
        this.expectOp(':');
        var b2 = this.parseBlock();
        orelse.push({ type: 'If', cond: c2, body: b2, orelse: [], line: this.peek().line });
        this.skipNl();
      }
      if (this.atKw('else')) {
        this.next(); this.expectOp(':');
        orelse = this.parseBlock();
      }
      return { type: 'If', cond: cond, body: body, orelse: orelse, line: ln };
    },
    parseWhile: function () {
      var ln = this.peek().line;
      this.expectKw('while');
      var cond = this.parseExpr();
      this.expectOp(':');
      var body = this.parseBlock();
      return { type: 'While', cond: cond, body: body, line: ln };
    },
    parseFor: function () {
      var ln = this.peek().line;
      this.expectKw('for');
      var names = [this.next().v];
      while (this.atOp(',')) { this.next(); names.push(this.next().v); }
      this.expectKw('in');
      var iter = this.parseExpr();
      this.expectOp(':');
      var body = this.parseBlock();
      return { type: 'For', names: names, iter: iter, body: body, line: ln };
    },
    parseParams: function () {
      this.expectOp('(');
      var ps = [];
      while (!this.atOp(')')) {
        var nm = this.next().v;
        var def = null;
        if (this.atOp('=')) { this.next(); def = this.parseExpr(); }
        ps.push({ name: nm, def: def });
        if (this.atOp(',')) this.next();
      }
      this.expectOp(')');
      return ps;
    },
    parseDef: function () {
      var ln = this.peek().line;
      this.expectKw('def');
      var name = this.next().v;
      var params = this.parseParams();
      if (this.atOp('->')) { this.next(); this.parseExpr(); }
      this.expectOp(':');
      var body = this.parseBlock();
      return { type: 'Def', name: name, params: params, body: body, line: ln };
    },
    parseClass: function () {
      var ln = this.peek().line;
      this.expectKw('class');
      var name = this.next().v;
      var base = null;
      if (this.atOp('(')) { this.next(); if (!this.atOp(')')) base = this.next().v; this.expectOp(')'); }
      this.expectOp(':');
      var body = this.parseBlock();
      return { type: 'Class', name: name, base: base, body: body, line: ln };
    },
    parseTry: function () {
      var ln = this.peek().line;
      this.expectKw('try');
      this.expectOp(':');
      var body = this.parseBlock();
      var handlers = [];
      this.skipNl();
      while (this.atKw('except')) {
        this.next();
        var etype = null, ename = null;
        if (!this.atOp(':')) {
          etype = this.next().v;
          if (this.atOp(',')) { this.next(); ename = this.next().v; }
        }
        this.expectOp(':');
        var hbody = this.parseBlock();
        handlers.push({ type: etype, name: ename, body: hbody });
        this.skipNl();
      }
      var final = null;
      if (this.atKw('finally')) { this.next(); this.expectOp(':'); final = this.parseBlock(); }
      return { type: 'Try', body: body, handlers: handlers, final: final, line: ln };
    },

    // التعبيرات: أسبقية العمليات من الأقل للأعلى
    parseExpr: function () { return this.parseOr(); },
    parseOr: function () {
      var l = this.parseAnd();
      while (this.atKw('or')) { var ln = this.next().line; l = { type: 'Bool', op: 'or', left: l, right: this.parseAnd(), line: ln }; }
      return l;
    },
    parseAnd: function () {
      var l = this.parseNot();
      while (this.atKw('and')) { var ln = this.next().line; l = { type: 'Bool', op: 'and', left: l, right: this.parseNot(), line: ln }; }
      return l;
    },
    parseNot: function () {
      if (this.atKw('not')) { var ln = this.next().line; return { type: 'Unary', op: 'not', operand: this.parseNot(), line: ln }; }
      return this.parseCmp();
    },
    parseCmp: function () {
      var l = this.parseAdd();
      while (true) {
        var t = this.peek();
        if (t.t === 'op' && ['==', '!=', '<', '<=', '>', '>='].indexOf(t.v) >= 0) {
          this.next(); l = { type: 'Compare', op: t.v, left: l, right: this.parseAdd(), line: t.line };
        } else if (t.t === 'kw' && (t.v === 'in' || t.v === 'is')) {
          this.next();
          var neg = false;
          if (t.v === 'is' && this.atKw('not')) { this.next(); neg = true; }
          var r = this.parseAdd();
          l = { type: 'Compare', op: (t.v === 'in' ? (neg ? 'not in' : 'in') : (neg ? 'is not' : 'is')), left: l, right: r, line: t.line };
        } else if (t.t === 'kw' && t.v === 'not' && this.peek(1).t === 'kw' && this.peek(1).v === 'in') {
          this.next(); this.next();
          l = { type: 'Compare', op: 'not in', left: l, right: this.parseAdd(), line: t.line };
        } else break;
      }
      return l;
    },
    parseAdd: function () {
      var l = this.parseMul();
      while (this.atOp('+') || this.atOp('-') || this.atOp('^')) {
        var t = this.next();
        l = { type: 'Bin', op: t.v, left: l, right: this.parseMul(), line: t.line };
      }
      return l;
    },
    parseMul: function () {
      var l = this.parseUnary();
      while (this.atOp('*') || this.atOp('/') || this.atOp('//') || this.atOp('%')) {
        var t = this.next();
        l = { type: 'Bin', op: t.v, left: l, right: this.parseUnary(), line: t.line };
      }
      return l;
    },
    parseUnary: function () {
      if (this.atOp('-')) { var t = this.next(); return { type: 'Unary', op: '-', operand: this.parseUnary(), line: t.line }; }
      if (this.atOp('+')) { this.next(); return this.parseUnary(); }
      return this.parsePow();
    },
    parsePow: function () {
      var l = this.parsePostfix();
      if (this.atOp('**')) { var t = this.next(); return { type: 'Bin', op: '**', left: l, right: this.parseUnary(), line: t.line }; }
      return l;
    },
    parsePostfix: function () {
      var e = this.parseAtom();
      while (true) {
        if (this.atOp('(')) {
          this.next();
          var args = [];
          while (!this.atOp(')')) {
            args.push(this.parseExpr());
            if (this.atOp(',')) this.next();
          }
          this.expectOp(')');
          e = { type: 'Call', fn: e, args: args, line: e.line };
        } else if (this.atOp('[')) {
          this.next();
          var idx = this.parseExpr();
          this.expectOp(']');
          e = { type: 'Index', obj: e, index: idx, line: e.line };
        } else if (this.atOp('.')) {
          this.next();
          var nm = this.next().v;
          e = { type: 'Attr', obj: e, name: nm, line: e.line };
        } else break;
      }
      return e;
    },
    parseAtom: function () {
      var t = this.peek();
      if (t.t === 'num') { this.next(); return { type: 'Num', value: t.v, line: t.line }; }
      if (t.t === 'str') { this.next(); return { type: 'Str', value: t.v, line: t.line }; }
      if (t.t === 'name') { this.next(); return { type: 'Name', name: t.v, line: t.line }; }
      if (t.t === 'kw') {
        if (t.v === 'True') { this.next(); return { type: 'Const', value: true, line: t.line }; }
        if (t.v === 'False') { this.next(); return { type: 'Const', value: false, line: t.line }; }
        if (t.v === 'None') { this.next(); return { type: 'Const', value: null, line: t.line }; }
      }
      if (t.t === 'op' && t.v === '(') {
        this.next();
        if (this.atOp(')')) { this.next(); return { type: 'List', items: [], line: t.line, tuple: true }; }
        var first = this.parseExpr();
        if (this.atOp(',')) {
          var items = [first];
          while (this.atOp(',')) { this.next(); if (this.atOp(')')) break; items.push(this.parseExpr()); }
          this.expectOp(')');
          return { type: 'List', items: items, line: t.line, tuple: true };
        }
        this.expectOp(')');
        return first;
      }
      if (t.t === 'op' && t.v === '[') {
        this.next();
        var arr = [];
        while (!this.atOp(']')) { arr.push(this.parseExpr()); if (this.atOp(',')) this.next(); }
        this.expectOp(']');
        return { type: 'List', items: arr, line: t.line };
      }
      if (t.t === 'op' && t.v === '{') {
        this.next();
        var pairs = [];
        while (!this.atOp('}')) {
          var k = this.parseExpr();
          this.expectOp(':');
          var v = this.parseExpr();
          pairs.push([k, v]);
          if (this.atOp(',')) this.next();
        }
        this.expectOp('}');
        return { type: 'Dict', pairs: pairs, line: t.line };
      }
      throw new Error('Unexpected token ' + JSON.stringify(t.v) + ' at line ' + t.line);
    }
  };

  function parse(src) { return new Parser(lex(src)).parseModule(); }

  // ------------------------------ runtime --------------------------------
  // إشارات التحكّم: return / break / continue بتتنفّذ كاستثناءات داخلية
  // لأن المفسّر بيستخدم مولدات (generators) للتنفيذ خطوة بخطوة.
  function ReturnSig(v) { this.v = v; }
  function BreakSig() {}
  function ContinueSig() {}
  // خطأ وقت التشغيل: النوع + الرسالة + السطر، ويظهر للطالب كرسالة مفهومة
  function LabError(type, msg, line) { this.type = type; this.message = msg; this.line = line; }

  function typeName(v) {
    if (v === null || v === undefined) return 'None';
    if (typeof v === 'number') return Number.isInteger(v) ? 'int' : 'float';
    if (typeof v === 'string') return 'str';
    if (typeof v === 'boolean') return 'bool';
    if (Array.isArray(v)) return 'list';
    if (v instanceof Map) return 'dict';
    if (v && v.__fn) return 'function';
    if (v && v.__class) return 'class';
    if (v && v.__inst) return 'object';
    if (v && v.__file) return 'file';
    return 'object';
  }

  function repr(v, seen) {
    seen = seen || [];
    if (v === null || v === undefined) return 'None';
    if (typeof v === 'string') return JSON.stringify(v);
    if (typeof v === 'number') return String(v);
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (Array.isArray(v)) {
      if (seen.indexOf(v) >= 0) return '[...]';
      seen = seen.concat([v]);
      return '[' + v.map(function (x) { return repr(x, seen); }).join(', ') + ']';
    }
    if (v instanceof Map) {
      if (seen.indexOf(v) >= 0) return '{...}';
      seen = seen.concat([v]);
      var parts = [];
      v.forEach(function (val, k) { parts.push(repr(k, seen) + ': ' + repr(val, seen)); });
      return '{' + parts.join(', ') + '}';
    }
    if (v && v.__inst) return '<' + v.__cls.name + ' object>';
    if (v && v.__class) return '<class ' + v.name + '>';
    if (v && v.__fn) return '<function ' + v.name + '>';
    if (v && v.__file) return '<file ' + v.path + '>';
    return String(v);
  }

  function truthy(v) {
    if (v === null || v === undefined || v === false) return false;
    if (v === 0 || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    if (v instanceof Map) return v.size > 0;
    return true;
  }

  function eq(a, b) {
    if (a === b) return true;
    if (typeof a === 'number' && typeof b === 'number') return a === b;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) if (!eq(a[i], b[i])) return false;
      return true;
    }
    return false;
  }

  // -------------------------------- VM -----------------------------------
  function VM(src, opts) {
    opts = opts || {};
    this.ast = parse(src);
    this.src = src;
    this.globals = {};
    this.frames = [];
    this.out = [];
    this.steps = 0;
    this.maxSteps = opts.maxSteps || 20000;
    this.error = null;
    this.done = false;
    this.curLine = 1;
    this.fs = opts.fs || {};
    this.fsLog = [];
    this.heapIds = new WeakMap();
    this.nextHeapId = 1;
    this.gen = null;
    this.notes = [];        // ملاحظات المحطة (مثل: قراءة/كتابة ملف)
    this.callDepth = 0;
    this.maxDepth = 0;
    this.calls = [];          // سجل النداءات: كل دخول وخروج من دالة (للرسومات الشجرية)
    this.callSeq = 0;
    this.currentCallId = null;
  }

  VM.prototype.heapId = function (obj) {
    if (obj == null || (typeof obj !== 'object')) return null;
    if (!this.heapIds.has(obj)) this.heapIds.set(obj, this.nextHeapId++);
    return this.heapIds.get(obj);
  };

  VM.prototype.start = function () {
    this.gen = this.runProgram();
    var r = this.gen.next();
    return r;
  };

  // خطوة واحدة: تنفيذ جملة واحدة وإرجاع الحالة الجديدة
  VM.prototype.step = function () {
    if (this.done) return this.snapshot();
    this.steps++;
    if (this.steps > this.maxSteps) {
      this.error = new LabError('StepLimit', 'توقف التنفيذ بعد ' + this.maxSteps + ' خطوة — فيه حلقة مش بتخلص؟', this.curLine);
      this.done = true;
      return this.snapshot();
    }
    try {
      var r = this.gen.next();
      if (r.done) this.done = true;
    } catch (e) {
      if (e instanceof LabError) this.error = e;
      else if (e instanceof ReturnSig) { this.done = true; }
      else this.error = new LabError('InternalError', String(e && e.message || e), this.curLine);
      this.done = true;
    }
    return this.snapshot();
  };

  VM.prototype.runToEnd = function (limit) {
    var cap = limit || this.maxSteps;
    var n = 0;
    while (!this.done && n++ < cap) this.step();
    return this.snapshot();
  };

  VM.prototype.snapshot = function () {
    var self = this;
    return {
      line: this.curLine,
      steps: this.steps,
      done: this.done,
      error: this.error ? { type: this.error.type, message: this.error.message, line: this.error.line } : null,
      calls: this.calls.slice(-400),
      frames: this.frames.map(function (f) {
        return { name: f.name, line: f.line, depth: f.depth, vars: f.vars };
      }),
      globals: this.globals,
      out: this.out.slice(),
      heap: this.heapList(),
      fs: this.fs,
      notes: this.notes.slice(),
      maxDepth: this.maxDepth
    };
  };

  // الكومة: كل كائن (قائمة/قاموس/كائن/ملف) بياخد رقم ثابت عشان الرسومات
  // تقدر تشير لنفس الكائن بسهم (pointer) بدل ما تكرّر قيمته.
  VM.prototype.heapList = function () {
    var self = this;
    var list = [];
    var seen = [];
    function walk(v) {
      if (v == null || typeof v !== 'object') return;
      if (seen.indexOf(v) >= 0) return;
      seen.push(v);
      if (Array.isArray(v)) {
        list.push({ id: self.heapId(v), kind: 'list', value: v });
        v.forEach(walk);
      } else if (v instanceof Map) {
        list.push({ id: self.heapId(v), kind: 'dict', value: v });
        v.forEach(function (val, k) { walk(val); });
      } else if (v.__inst) {
        list.push({ id: self.heapId(v), kind: 'object', cls: v.__cls.name, value: v.fields });
        Object.keys(v.fields).forEach(function (k) { walk(v.fields[k]); });
      } else if (v.__file) {
        list.push({ id: self.heapId(v), kind: 'file', path: v.path, value: v.buf });
      }
    }
    Object.keys(this.globals).forEach(function (k) { walk(self.globals[k]); });
    this.frames.forEach(function (f) { Object.keys(f.vars).forEach(function (k) { walk(f.vars[k]); }); });
    return list;
  };

  VM.prototype.lookup = function (env, name) {
    var e = env;
    while (e) {
      if (Object.prototype.hasOwnProperty.call(e, name)) return e[name];
      e = e.__parent;
    }
    return undefined;
  };
  VM.prototype.defined = function (env, name) {
    var e = env;
    while (e) {
      if (Object.prototype.hasOwnProperty.call(e, name)) return true;
      e = e.__parent;
    }
    return false;
  };
  VM.prototype.setVar = function (env, name, val) {
    // الإسناد بيكتب في أقرب نطاق فيه الاسم، وإلا في النطاق الحالي (زي بايثون)
    var e = env;
    while (e) {
      if (Object.prototype.hasOwnProperty.call(e, name)) { e[name] = val; return; }
      e = e.__parent;
    }
    env[name] = val;
  };

  VM.prototype.frame = function () { return this.frames[this.frames.length - 1]; };

  // ------- تنفيذ البرنامج كامل: يبدأ من الجمل العليا -------
  VM.prototype.runProgram = function* () {
    var env = this.globals;
    var f = { name: '<module>', line: 1, vars: env, depth: 0 };
    this.frames = [f];
    try {
      yield* this.execBlock(this.ast.body, env, f);
    } catch (e) {
      if (!(e instanceof LabError)) throw e;
      this.error = e;
    }
    this.done = true;
  };

  VM.prototype.execBlock = function* (stmts, env, frame) {
    for (var i = 0; i < stmts.length; i++) {
      var st = stmts[i];
      this.curLine = st.line;
      frame.line = st.line;
      yield st;   // هنا بيتوقف التنفيذ: الطالب بيشوف السطر والحالة قبل التنفيذ
      yield* this.execStmt(st, env, frame);
    }
  };

  VM.prototype.execStmt = function* (st, env, frame) {
    var self = this;
    switch (st.type) {
      case 'Expr': yield* this.ev(st.value, env); return;
      case 'Pass': return;
      case 'Assign': {
        var val = yield* this.ev(st.value, env);
        for (var i = 0; i < st.targets.length; i++) {
          var tg = st.targets[i];
          var v = val;
          if (st.op !== '=') {
            var cur = yield* this.ev(tg, env);
            v = this.binop(st.op[0], cur, val, st.line);
          }
          yield* this.assignTo(tg, v, env, st.line);
        }
        return;
      }
      case 'If': {
        if (truthy(yield* this.ev(st.cond, env))) yield* this.execBlock(st.body, env, frame);
        else if (st.orelse && st.orelse.length) yield* this.execBlock(st.orelse, env, frame);
        return;
      }
      case 'While': {
        var guard = 0;
        while (truthy(yield* this.ev(st.cond, env))) {
          if (++guard > 100000) throw new LabError('LoopLimit', 'حلقة while بدون نهاية', st.line);
          try { yield* this.execBlock(st.body, env, frame); }
          catch (e) {
            if (e instanceof BreakSig) break;
            if (e instanceof ContinueSig) continue;
            throw e;
          }
        }
        return;
      }
      case 'For': {
        var it = yield* this.ev(st.iter, env);
        var items = this.iterate(it, st.line);
        for (var k = 0; k < items.length; k++) {
          var item = items[k];
          if (st.names.length === 1) this.setVar(env, st.names[0], item);
          else {
            var parts = Array.isArray(item) ? item : [item];
            for (var p = 0; p < st.names.length; p++) this.setVar(env, st.names[p], parts[p]);
          }
          try { yield* this.execBlock(st.body, env, frame); }
          catch (e) {
            if (e instanceof BreakSig) break;
            if (e instanceof ContinueSig) continue;
            throw e;
          }
        }
        return;
      }
      case 'Def': {
        var fn = { __fn: true, name: st.name, params: st.params, body: st.body, closure: env };
        env[st.name] = fn;
        return;
      }
      case 'Class': {
        var cls = { __class: true, name: st.name, methods: {}, base: null };
        if (st.base) {
          var b = this.lookup(env, st.base);
          if (!b || !b.__class) throw new LabError('NameError', "الكلاس الأساسي مش موجود: " + st.base, st.line);
          cls.base = b;
        }
        for (var j = 0; j < st.body.length; j++) {
          var bs = st.body[j];
          if (bs.type === 'Def') {
            cls.methods[bs.name] = { __fn: true, name: bs.name, params: bs.params, body: bs.body, closure: env, isMethod: true };
          }
        }
        env[st.name] = cls;
        return;
      }
      case 'Return': {
        var rv = st.value ? yield* this.ev(st.value, env) : null;
        throw new ReturnSig(rv);
      }
      case 'Break': throw new BreakSig();
      case 'Continue': throw new ContinueSig();
      case 'Raise': {
        var ex = yield* this.ev(st.value, env);
        if (ex && ex.__error) throw new LabError(ex.type, ex.message, st.line);
        throw new LabError('Exception', repr(ex), st.line);
      }
      case 'Try': {
        try {
          yield* this.execBlock(st.body, env, frame);
        } catch (e) {
          if (e instanceof ReturnSig || e instanceof BreakSig || e instanceof ContinueSig) throw e;
          var handled = false;
          if (e instanceof LabError) {
            for (var h = 0; h < st.handlers.length; h++) {
              var hd = st.handlers[h];
              if (!hd.type || hd.type === 'Exception' || hd.type === 'BaseException' || hd.type === e.type ||
                  (hd.type === 'ArithmeticError' && /Division/.test(e.type)) ||
                  (hd.type === 'LookupError' && /(Index|Key)Error/.test(e.type)) ||
                  (hd.type === 'ValueError' && /Value/.test(e.type)) ||
                  (hd.type === 'FileNotFoundError' && /FileNotFound/.test(e.type))) {
                if (hd.name) this.setVar(env, hd.name, { __error: true, type: e.type, message: e.message });
                this.notes.push({ kind: 'except', text: e.type + ': ' + e.message, line: e.line });
                yield* this.execBlock(hd.body, env, frame);
                handled = true;
                break;
              }
            }
          }
          if (!handled) { if (st.final) yield* this.execBlock(st.final, env, frame); throw e; }
        } finally {
          if (st.final) {
            try { yield* this.execBlock(st.final, env, frame); }
            catch (e2) { throw e2; }
          }
        }
        return;
      }
      default: throw new LabError('InternalError', 'جملة غير معروفة: ' + st.type, st.line);
    }
  };

  VM.prototype.assignTo = function* (tg, val, env, line) {
    if (tg.type === 'Name') { this.setVar(env, tg.name, val); return; }
    if (tg.type === 'Index') {
      var obj = yield* this.ev(tg.obj, env);
      var idx = yield* this.ev(tg.index, env);
      if (Array.isArray(obj)) {
        var i = Number(idx);
        if (i < 0) i += obj.length;
        if (i < 0 || i >= obj.length) throw new LabError('IndexError', 'المكان ' + idx + ' مش موجود في القائمة (طولها ' + obj.length + ')', line);
        obj[i] = val; return;
      }
      if (obj instanceof Map) { obj.set(idx, val); return; }
      if (obj && obj.__inst) { obj.fields[String(idx)] = val; return; }
      throw new LabError('TypeError', 'مش ممكن نكتب داخل ' + typeName(obj), line);
    }
    if (tg.type === 'Attr') {
      var o2 = yield* this.ev(tg.obj, env);
      if (o2 && o2.__inst) { o2.fields[tg.name] = val; return; }
      throw new LabError('AttributeError', 'مفيش خاصية ' + tg.name, line);
    }
    throw new LabError('SyntaxError', 'هدف إسناد غير صالح', line);
  };

  VM.prototype.iterate = function (v, line) {
    if (Array.isArray(v)) return v;
    if (typeof v === 'string') return v.split('');
    if (v instanceof Map) {
      var arr = [];
      v.forEach(function (val, k) { arr.push([k, val]); });
      return arr;
    }
    if (v && v.__range) return v.items;
    throw new LabError('TypeError', typeName(v) + ' مش ممكن المرور عليها في for', line);
  };

  VM.prototype.binop = function (op, a, b, line) {
    switch (op) {
      case '+':
        if (typeof a === 'string' || typeof b === 'string') {
          if (typeof a === 'string' && typeof b === 'string') return a + b;
          throw new LabError('TypeError', 'مش ممكن نجمع نص مع ' + typeName(typeof a === 'string' ? b : a) + ' — استخدم str()', line);
        }
        if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
        return a + b;
      case '-': return a - b;
      case '*':
        if (typeof a === 'string' && typeof b === 'number') return a.repeat(Math.max(0, b));
        if (Array.isArray(a) && typeof b === 'number') { var out = []; for (var i = 0; i < b; i++) out = out.concat(a); return out; }
        return a * b;
      case '/':
        if (b === 0) throw new LabError('ZeroDivisionError', 'قسمة على صفر', line);
        return a / b;
      case '//':
        if (b === 0) throw new LabError('ZeroDivisionError', 'قسمة على صفر', line);
        return Math.floor(a / b);
      case '%':
        if (b === 0) throw new LabError('ZeroDivisionError', 'باقي قسمة على صفر', line);
        return ((a % b) + b) % b;
      case '**': return Math.pow(a, b);
      case '^': return (a | 0) ^ (b | 0);
      default: throw new LabError('InternalError', 'معامل غير معروف ' + op, line);
    }
  };

  // --------------------------- evaluation --------------------------------
  VM.prototype.ev = function* (node, env) {
    var self = this;
    switch (node.type) {
      case 'Num': return node.value;
      case 'Str': return node.value;
      case 'Const': return node.value;
      case 'Name': {
        var v = this.lookup(env, node.name);
        if (v === undefined && !this.defined(env, node.name)) {
          if (this.builtins[node.name]) return this.builtins[node.name];
          throw new LabError('NameError', "الاسم '" + node.name + "' مش معرّف", node.line);
        }
        return v;
      }
      case 'List': {
        var arr = [];
        for (var i = 0; i < node.items.length; i++) arr.push(yield* this.ev(node.items[i], env));
        return arr;
      }
      case 'Dict': {
        var m = new Map();
        for (var j = 0; j < node.pairs.length; j++) {
          m.set(yield* this.ev(node.pairs[j][0], env), yield* this.ev(node.pairs[j][1], env));
        }
        return m;
      }
      case 'Bool': {
        var l = yield* this.ev(node.left, env);
        if (node.op === 'and') return truthy(l) ? yield* this.ev(node.right, env) : l;
        return truthy(l) ? l : yield* this.ev(node.right, env);
      }
      case 'Unary': {
        var o = yield* this.ev(node.operand, env);
        if (node.op === 'not') return !truthy(o);
        return -o;
      }
      case 'Bin': {
        var a = yield* this.ev(node.left, env);
        var b = yield* this.ev(node.right, env);
        return this.binop(node.op, a, b, node.line);
      }
      case 'Compare': {
        var x = yield* this.ev(node.left, env);
        var y = yield* this.ev(node.right, env);
        switch (node.op) {
          case '==': return eq(x, y);
          case '!=': return !eq(x, y);
          case '<': return x < y;
          case '<=': return x <= y;
          case '>': return x > y;
          case '>=': return x >= y;
          case 'is': return x === y;
          case 'is not': return x !== y;
          case 'in': return this.contains(y, x, node.line);
          case 'not in': return !this.contains(y, x, node.line);
        }
        throw new LabError('InternalError', 'مقارنة غير معروفة', node.line);
      }
      case 'Index': {
        var obj = yield* this.ev(node.obj, env);
        var idx = yield* this.ev(node.index, env);
        if (Array.isArray(obj) || typeof obj === 'string') {
          var k = Number(idx);
          if (k < 0) k += obj.length;
          if (k < 0 || k >= obj.length) throw new LabError('IndexError', 'المكان ' + idx + ' برّه الحدود (الطول ' + obj.length + ')', node.line);
          return obj[k];
        }
        if (obj instanceof Map) {
          if (!obj.has(idx)) throw new LabError('KeyError', 'المفتاح ' + repr(idx) + ' مش موجود في القاموس', node.line);
          return obj.get(idx);
        }
        if (obj && obj.__inst) return obj.fields[String(idx)];
        throw new LabError('TypeError', typeName(obj) + ' مش ممكن نأخذ منه عنصر بالمكان', node.line);
      }
      case 'Attr': {
        var ob = yield* this.ev(node.obj, env);
        // كائن الخطأ (من except) بيسمح بالوصول لـ type و message مباشرة
        if (ob && ob.__error) {
          if (node.name === 'type' || node.name === 'message') return ob[node.name];
          throw new LabError('AttributeError', 'الخطأ ملهوش خاصية ' + node.name, node.line);
        }
        if (ob && ob.__inst) {
          if (Object.prototype.hasOwnProperty.call(ob.fields, node.name)) return ob.fields[node.name];
          var mth = this.findMethod(ob.__cls, node.name);
          if (mth) return { __fn: true, name: node.name, bound: ob, fn: mth };
        }
        if (ob && ob.__class && ob.methods[node.name]) return { __fn: true, name: node.name, fn: ob.methods[node.name] };
        if (ob && ob.__fn) {
          // خاصية name على الدالة: تُستخدم في المزيّنات ورسائل التسجيل
          if (node.name === 'name') return ob.name;
          if (ob.fn && ob.fn.__fn) return ob; // مقبض دالة متماسك
        }
        throw new LabError('AttributeError', typeName(ob) + ' ملهاش خاصية ' + node.name, node.line);
      }
      case 'Call': {
        var callee;
        if (node.fn.type === 'Attr') {
          var target = yield* this.ev(node.fn.obj, env);
          var nm = node.fn.name;
          // دوال مدمجة على الأنواع: list.append، dict.keys، str.upper ...
          var meth = this.methodOf(target, nm, node.line);
          if (meth) {
            var args0 = [];
            for (var q = 0; q < node.args.length; q++) args0.push(yield* this.ev(node.args[q], env));
            return meth(args0, node.line);
          }
          callee = yield* this.ev(node.fn, env);
        } else {
          callee = yield* this.ev(node.fn, env);
        }
        var args = [];
        for (var a2 = 0; a2 < node.args.length; a2++) args.push(yield* this.ev(node.args[a2], env));
        return yield* this.callValue(callee, args, node.line);
      }
      default: throw new LabError('InternalError', 'تعبير غير معروف: ' + node.type, node.line);
    }
  };

  VM.prototype.contains = function (container, item, line) {
    if (Array.isArray(container)) return container.some(function (x) { return eq(x, item); });
    if (typeof container === 'string') return container.indexOf(String(item)) >= 0;
    if (container instanceof Map) return container.has(item);
    throw new LabError('TypeError', 'in مش ممكن تُستخدم مع ' + typeName(container), line);
  };

  VM.prototype.findMethod = function (cls, name) {
    var c = cls;
    while (c) {
      if (c.methods[name]) return c.methods[name];
      c = c.base;
    }
    return null;
  };

  VM.prototype.callValue = function* (callee, args, line) {
    if (callee && callee.__class) {
      // إنشاء كائن: نجهّز الحقول ثم ننادي __init__
      var inst = { __inst: true, __cls: callee, fields: {} };
      var init = this.findMethod(callee, '__init__');
      if (init) yield* this.invokeMethod(init, inst, args, line);
      else if (args.length) throw new LabError('TypeError', 'الكلاس ' + callee.name + ' مش بياخد وسائط', line);
      return inst;
    }
    if (callee && callee.__fn) {
      if (callee.bound) return yield* this.invokeMethod(callee.fn, callee.bound, args, line);
      if (callee.fn) return yield* this.invokeMethod(callee.fn, null, args, line);
      return yield* this.invokeFn(callee, args, line);
    }
    if (typeof callee === 'function') return callee.apply(this, args);
    throw new LabError('TypeError', typeName(callee) + ' مش دالة', line);
  };

  // نداء دالة عادية: ننشئ نطاق جديد، نربط الوسائط، ننفّذ الجسم، ونرجع القيمة.
  // هنا بيتسجّل إطار جديد في مكدّس الاستدعاء (call stack) — وده اللي بيظهر في لوحة المكدّس.
  VM.prototype.invokeFn = function* (fn, args, line) {
    var env = { __parent: fn.closure };
    for (var i = 0; i < fn.params.length; i++) {
      var p = fn.params[i];
      if (i < args.length) env[p.name] = args[i];
      else if (p.def) env[p.name] = yield* this.ev(p.def, env);
      else throw new LabError('TypeError', "الوسيط '" + p.name + "' ناقص في نداء " + fn.name, line);
    }
    var frame = { name: fn.name, line: line, vars: env, depth: this.frames.length };
    var callId = this.callSeq++;
    var parentId = this.currentCallId;
    this.calls.push({ type: 'call', id: callId, parent: parentId, name: fn.name, args: args.map(function (a) { return a; }), depth: this.frames.length });
    this.currentCallId = callId;
    this.frames.push(frame);
    this.maxDepth = Math.max(this.maxDepth, this.frames.length - 1);
    try {
      yield* this.execBlock(fn.body, env, frame);
    } catch (e) {
      if (e instanceof ReturnSig) {
        this.frames.pop(); this.currentCallId = parentId;
        this.calls.push({ type: 'return', id: callId, value: e.v });
        return e.v;
      }
      this.frames.pop(); this.currentCallId = parentId;
      throw e;
    }
    this.frames.pop(); this.currentCallId = parentId;
    this.calls.push({ type: 'return', id: callId, value: null });
    return null;
  };

  VM.prototype.invokeMethod = function* (fn, self, args, line) {
    var env = { __parent: fn.closure, self: self };
    var all = [self].concat(args);
    for (var i = 0; i < fn.params.length; i++) {
      var p = fn.params[i];
      if (i < all.length) env[p.name] = all[i];
      else if (p.def) env[p.name] = yield* this.ev(p.def, env);
      else throw new LabError('TypeError', "الوسيط '" + p.name + "' ناقص", line);
    }
    var frame = { name: (fn.name === '__init__' ? (self.__cls.name + '()') : fn.name), line: line, vars: env, depth: this.frames.length };
    var callId = this.callSeq++;
    var parentId = this.currentCallId;
    this.calls.push({ type: 'call', id: callId, parent: parentId, name: fn.name, args: args.map(function (a) { return a; }), depth: this.frames.length });
    this.currentCallId = callId;
    this.frames.push(frame);
    this.maxDepth = Math.max(this.maxDepth, this.frames.length - 1);
    try {
      yield* this.execBlock(fn.body, env, frame);
    } catch (e) {
      if (e instanceof ReturnSig) {
        this.frames.pop(); this.currentCallId = parentId;
        this.calls.push({ type: 'return', id: callId, value: e.v });
        return e.v;
      }
      this.frames.pop(); this.currentCallId = parentId;
      throw e;
    }
    this.frames.pop(); this.currentCallId = parentId;
    this.calls.push({ type: 'return', id: callId, value: null });
    return null;
  };

  // دوال/طرق مدمجة على القيم (append, keys, upper ...)
  VM.prototype.methodOf = function (obj, name, line) {
    var self = this;
    if (Array.isArray(obj)) {
      var M = {
        append: function (a) { obj.push(a[0]); return null; },
        pop: function () { if (!obj.length) throw new LabError('IndexError', 'pop من قائمة فاضية', line); return obj.pop(); },
        insert: function (a) { obj.splice(a[0], 0, a[1]); return null; },
        remove: function (a) { var i = obj.findIndex(function (x) { return eq(x, a[0]); }); if (i < 0) throw new LabError('ValueError', 'العنصر مش موجود', line); obj.splice(i, 1); return null; },
        index: function (a) { return obj.findIndex(function (x) { return eq(x, a[0]); }); },
        count: function (a) { return obj.filter(function (x) { return eq(x, a[0]); }).length; },
        sort: function () { obj.sort(function (x, y) { return x - y; }); return null; },
        reverse: function () { obj.reverse(); return null; },
        copy: function () { return obj.slice(); },
        extend: function (a) { for (var i = 0; i < a[0].length; i++) obj.push(a[0][i]); return null; }
      };
      if (M[name]) return function (args) { return M[name](args); };
    }
    if (obj instanceof Map) {
      var D = {
        keys: function () { return Array.from(obj.keys()); },
        values: function () { return Array.from(obj.values()); },
        items: function () { return Array.from(obj.entries()).map(function (e) { return [e[0], e[1]]; }); },
        get: function (a) { return obj.has(a[0]) ? obj.get(a[0]) : (a.length > 1 ? a[1] : null); },
        pop: function (a) { var v = obj.get(a[0]); obj.delete(a[0]); return v; },
        update: function (a) { var o = a[0]; if (o instanceof Map) o.forEach(function (v, k) { obj.set(k, v); }); return null; },
        copy: function () { var m = new Map(); obj.forEach(function (v, k) { m.set(k, v); }); return m; }
      };
      if (D[name]) return function (args) { return D[name](args); };
    }
    if (typeof obj === 'string') {
      var S = {
        upper: function () { return obj.toUpperCase(); },
        lower: function () { return obj.toLowerCase(); },
        strip: function () { return obj.trim(); },
        split: function (a) { return a.length ? obj.split(a[0]) : obj.trim().split(/\s+/); },
        join: function (a) { return a[0].join(obj); },
        replace: function (a) { return obj.split(a[0]).join(a[1]); },
        startswith: function (a) { return obj.indexOf(a[0]) === 0; },
        endswith: function (a) { return obj.slice(-String(a[0]).length) === a[0]; },
        find: function (a) { return obj.indexOf(a[0]); },
        format: function (a) { var i = 0; return obj.replace(/\{\}/g, function () { return String(a[i++]); }); },
        zfill: function (a) { return obj.padStart(a[0], '0'); },
        count: function (a) { return obj.split(a[0]).length - 1; }
      };
      if (S[name]) return function (args) { return S[name](args); };
    }
    if (obj && obj.__file) {
      var F = {
        read: function () { var s = obj.buf.join('\n'); self.notes.push({ kind: 'fs', text: 'read ' + obj.path }); return s; },
        readlines: function () { self.notes.push({ kind: 'fs', text: 'readlines ' + obj.path }); return obj.buf.slice(); },
        write: function (a) { obj.buf.push(String(a[0])); self.notes.push({ kind: 'fs', text: 'write ' + obj.path }); return String(a[0]).length; },
        close: function () { obj.open = false; return null; }
      };
      if (F[name]) return function (args) { return F[name](args); };
    }
    return null;
  };

  // ------------------------------ builtins -------------------------------
  VM.prototype.builtins = {
    print: function () {
      var self = this;
      return null;
    },
    len: function (v) {
      if (Array.isArray(v) || typeof v === 'string') return v.length;
      if (v instanceof Map) return v.size;
      throw new LabError('TypeError', 'len() مش بتشتغل على ' + typeName(v), 0);
    },
    range: function (a, b, c) {
      var start = 0, stop = a, step = 1;
      if (b !== undefined) { start = a; stop = b; }
      if (c !== undefined) step = c;
      var arr = [];
      if (step > 0) for (var i = start; i < stop; i += step) arr.push(i);
      else for (var j = start; j > stop; j += step) arr.push(j);
      return arr;
    },
    str: function (v) { return typeof v === 'string' ? v : repr(v); },
    int: function (v) { return Math.trunc(Number(v)); },
    float: function (v) { return Number(v); },
    bool: function (v) { return truthy(v); },
    list: function (v) { return Array.isArray(v) ? v.slice() : (typeof v === 'string' ? v.split('') : Array.from(v.keys())); },
    dict: function () { return new Map(); },
    sum: function (v) { return v.reduce(function (a, b) { return a + b; }, 0); },
    min: function () { var a = Array.isArray(arguments[0]) ? arguments[0] : Array.prototype.slice.call(arguments); return Math.min.apply(null, a); },
    max: function () { var a = Array.isArray(arguments[0]) ? arguments[0] : Array.prototype.slice.call(arguments); return Math.max.apply(null, a); },
    abs: function (v) { return Math.abs(v); },
    round: function (v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; },
    sorted: function (v) {
      var arr = Array.isArray(v) ? v.slice() : Array.from(v);
      return arr.sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; });
    },
    reversed: function (v) { return (Array.isArray(v) ? v.slice() : Array.from(v)).reverse(); },
    enumerate: function (v) { return (Array.isArray(v) ? v : Array.from(v)).map(function (x, i) { return [i, x]; }); },
    zip: function (a, b) { var out = []; for (var i = 0; i < Math.min(a.length, b.length); i++) out.push([a[i], b[i]]); return out; },
    type: function (v) { return typeName(v); },
    ord: function (c) { return String(c).charCodeAt(0); },
    chr: function (n) { return String.fromCharCode(n); },
    hex: function (n) { return '0x' + Math.trunc(n).toString(16); },
    bin: function (n) { return '0b' + Math.trunc(n).toString(2); },
    open: function (path, mode) {
      var self = this;
      var m = String(mode || 'r');
      var exists = Object.prototype.hasOwnProperty.call(self.fs, path);
      if (m.indexOf('r') === 0 && !exists) throw new LabError('FileNotFoundError', "الملف '" + path + "' مش موجود", 0);
      if (m.indexOf('w') === 0) self.fs[path] = [];
      var f = { __file: true, path: path, mode: m, buf: self.fs[path] || [], open: true };
      self.notes.push({ kind: 'fs', text: 'open ' + path + ' (' + m + ')' });
      return f;
    },
    Exception: function (msg) { return { __error: true, type: 'Exception', message: String(msg || '') }; },
    ValueError: function (msg) { return { __error: true, type: 'ValueError', message: String(msg || '') }; },
    TypeError: function (msg) { return { __error: true, type: 'TypeError', message: String(msg || '') }; },
    KeyError: function (msg) { return { __error: true, type: 'KeyError', message: String(msg || '') }; },
    IndexError: function (msg) { return { __error: true, type: 'IndexError', message: String(msg || '') }; },
    ZeroDivisionError: function (msg) { return { __error: true, type: 'ZeroDivisionError', message: String(msg || '') }; }
  };

  // print لازم تشوف مخرجات الـ VM، فبنربطها بعد الإنشاء
  VM.prototype.bindPrint = function () {
    var self = this;
    this.builtins.print = function () {
      var parts = [];
      for (var i = 0; i < arguments.length; i++) {
        var a = arguments[i];
        parts.push(typeof a === 'string' ? a : repr(a));
      }
      self.out.push(parts.join(' '));
      return null;
    };
  };

  // ------------------------------ exports --------------------------------
  root.ProgLab = {
    VM: function (src, opts) { var v = new VM(src, opts); v.bindPrint(); return v; },
    parse: parse,
    lex: lex,
    repr: repr,
    typeName: typeName,
    truthy: truthy
  };
})(typeof window !== 'undefined' ? window : globalThis);
