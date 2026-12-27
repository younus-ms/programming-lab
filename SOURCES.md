# المصادر وملاحظات الأمانة · Sources and honesty notes

كل محطة فيها برنامج حقيقي بيتنفّذ بمفسّر LabLang المدمج (tokenizer → parser → VM).
الأرقام والقيم على الشاشة هي نواتج تنفيذ فعلية، مش قيم مكتوبة بالثابت. كل رسم توضيحي
(schematic) وليس صورة أو قياسًا. وأي محطة بتحاكي سلوك نظام حقيقي، النموذج وافتراضاته
مكتوبة هنا.

Every station runs a real program on the built-in LabLang interpreter (tokenizer → parser → VM).
The numbers on screen are actual execution results, not hard-coded values. Every drawing is a
schematic. Where a station models a real system, the model and its assumptions are written here.

---

## 1. المتغيّر والأنواع · Variables and types

- Claim: a name is bound to a slot; the type fixes the slot's size and the allowed operations.
- Behaviour: real execution of five bindings, then `age + 1`, `name + "!"`, `age + price`.
- Numbers: the 8-bit binary row is `value.toString(2)` of the actual integer.
- Simplified: the byte counts (28/24/49+) are Python's CPython object sizes on 64-bit, shown as
  a memory hint only; the addresses `0x1000…` are illustrative slots, not real allocations.
- Source: Python Data model, https://docs.python.org/3/reference/datamodel.html

## 2. الطوفان في 8 بت · 8-bit overflow

- Claim: a fixed-width integer wraps when it passes its capacity.
- Behaviour: real loop, real `% 256`, real printed sequence.
- Simplified: LabLang integers are unbounded like Python's, so the wrap is written explicitly as
  `% 256` to model an 8-bit register. Real hardware wraps without the modulo; the result is identical.
- Source: Python data model (unbounded ints), https://docs.python.org/3/reference/datamodel.html

## 3. النصوص والفهرسة · Strings and indexing

- Claim: index starts at 0, last index is `len − 1`, each character has a Unicode code point.
- Behaviour: real `len`, real loop, real `ord()` values.
- Simplified: `len()` counts characters (code points), not UTF-8 bytes; a separate station covers bytes.
- Source: Python text sequence type, https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str

## 4. الصدق والكذب · Truthiness

- Claim: `if value` tests "holds something", not equality with `True`.
- Behaviour: real loop over eight values; the lamp shows the VM's own truth value for each.
- Simplified: the zero-balance warning is a teaching point added in the drawing, not printed by the program.
- Source: Python truth value testing, https://docs.python.org/3/library/stdtypes.html#truth-value-testing

## 5. التحويل بين الأنواع · Type conversion

- Claim: conversions follow a rule; a bad conversion raises and can be caught.
- Behaviour: real `int()`, `float()`, `str()`, real `ValueError` from `int("42.5")`, real try/except.
- Simplified: the drawing's five rows are a fixed teaching table; the program itself performs four
  successful conversions and one failing one.
- Source: Python built-in functions, https://docs.python.org/3/library/functions.html#int

## 6. التفريع · Branching

- Claim: in an if/elif/else chain exactly one branch runs, and order changes the answer.
- Behaviour: real chain with `score = 87`; the lit gate follows the VM's actual line.
- Simplified: the flow chart is a schematic of the chain, drawn from the source lines.
- Source: Python tutorial, if statements, https://docs.python.org/3/tutorial/controlflow.html#if-statements

## 7. حلقة while والحد · while and bounds

- Claim: `<=` runs one more pass than `<` for the same bound.
- Behaviour: two real loops; the staircases are drawn from the actual counters.
- Simplified: the staircase caps at six steps so the drawing stays readable; the counters are exact.
- Source: Python reference, while, https://docs.python.org/3/reference/compound_stmts.html#the-while-statement

## 8. for والمراكم · for and accumulators

- Claim: an accumulator needs a start value, an update, and a read after the loop.
- Behaviour: real loop over `range(1, 6)`, real running total.
- Simplified: the item row is drawn from the same `range` the program uses; nothing is hard-coded.
- Source: Python tutorial, for and range, https://docs.python.org/3/tutorial/controlflow.html#for-statements

## 9. الحلقات المتداخلة · Nested loops

- Claim: nested loops multiply: n × m passes.
- Behaviour: real 3×4 table built with `append`, printed as a real nested list.
- Simplified: the grid is drawn from the actual table contents, so it fills exactly as the program fills it.
- Source: Python tutorial, nested iteration, https://docs.python.org/3/tutorial/controlflow.html#for-statements

## 10. break و continue · Loop control

- Claim: `continue` skips one pass, `break` leaves the loop.
- Behaviour: real loop over `[3, 8, 4, 7, 12, 5]`; the result is the program's own value.
- Simplified: the colour tags (checked / skipped / stopped) are derived from the printed output and
  the loop variable, not recorded by the interpreter.
- Source: Python reference, break and continue, https://docs.python.org/3/reference/compound_stmts.html#the-for-statement

## 11. نداء الدالة ومكدّس الاستدعاء · Call stack

- Claim: each call pushes a frame; returning pops it.
- Behaviour: real calls; the frame tower and the last return value come from the VM's own call log.
- Simplified: frame boxes show up to five locals; the stack is drawn bottom-up for readability.
- Source: Python execution model, https://docs.python.org/3/reference/executionmodel.html

## 12. النطاق · Scope

- Claim: a local assignment does not change the global; a list argument does change the caller's list.
- Behaviour: real `bump` and `add_item` calls; `nums` after the call is the real list.
- Simplified: the arrows from `nums`/`items` are drawn to the same object on purpose, the interpreter
  confirms it is the same array instance, not a copy.
- Source: Python naming and binding, https://docs.python.org/3/reference/executionmodel.html#naming-and-binding

## 13. المضروب · Factorial recursion

- Claim: recursion stacks frames until the base case, then unwinds.
- Behaviour: real `fact(5)`; the tower is built from live frames, depth and call count are measured.
- Simplified: only `fact` frames are drawn; the module frame is omitted from the tower.
- Source: Python tutorial, defining functions, https://docs.python.org/3/tutorial/controlflow.html#defining-functions

## 14. شجرة فيبوناتشي · Fibonacci call tree

- Claim: naive recursive Fibonacci repeats work; calls grow exponentially.
- Behaviour: the tree is rebuilt from the VM call log (parent ids), so node count is exact for the run.
- Simplified: the layout is a level-by-level spread, not a strict binary layout; the counts are exact.
- Source: Python tutorial (recursion example), https://docs.python.org/3/tutorial/controlflow.html#defining-functions

## 15. الإغلاق · Closures

- Claim: an inner function keeps the outer scope alive; each copy has its own state.
- Behaviour: real `make_counter` twice, real increments.
- Simplified: the drawing shows the last value reached by each counter, not every intermediate value.
- Source: Python execution model, https://docs.python.org/3/reference/executionmodel.html#binding-of-names

## 16. القائمة · List basics

- Claim: indexed access is direct; append is cheap; length is stored.
- Behaviour: real list operations and a real loop summing the scores.
- Simplified: addresses `0x2000…` are illustrative; the 8-byte spacing is a display convention.
- Source: CPython time complexity, https://wiki.python.org/moin/TimeComplexity

## 17. نمو القائمة · Array growth

- Claim: dynamic arrays reserve extra capacity and double it when full.
- Behaviour: the program itself doubles `capacity` and counts copies; 9 appends give 4 copies.
- Simplified: CPython's real growth factor is about 1.125 above small sizes, not exactly 2; the station
  uses doubling because it is the model most courses teach, and says so here.
- Source: CPython listobject.c, https://github.com/python/cpython/blob/main/Objects/listobject.c

## 18. الزحزحة · Insert and delete shifting

- Claim: inserting or removing in the middle shifts the rest.
- Behaviour: real `insert(1, "X")` and `remove("C")` on a real list.
- Simplified: the arrows mark the shift direction; the interpreter does not report a move count, so the
  station derives it from the list length after the operation.
- Source: Python data structures tutorial, https://docs.python.org/3/tutorial/datastructures.html

## 19. المرجع والنسخة · Aliasing vs copy

- Claim: assignment shares the object; `copy()` creates a new one.
- Behaviour: real aliasing and copying; `a is b` and `a is c` are evaluated by the interpreter.
- Simplified: boxes are drawn side by side; the arrows are the only claim about identity, and they follow
  the interpreter's own `is` result.
- Source: Python copy module, https://docs.python.org/3/library/copy.html

## 20. المصفوفة · Nested lists

- Claim: a matrix is a list of row lists; a cell read takes two steps.
- Behaviour: real nested assignment and a real double loop summing the grid.
- Simplified: the drawing shows the grid as a table; internally it is a list of lists, and the row labels
  make that explicit.
- Source: Python copy module (shallow vs deep), https://docs.python.org/3/library/copy.html#copy.deepcopy

## 21. القاموس · Dictionary basics

- Claim: lookup goes by key, not position, and does not grow with size.
- Behaviour: real insert, read, `get` with a default, and a summing loop.
- Simplified: the drawing shows entries in insertion order; CPython keeps insertion order but the
  station makes no claim about the internal slot layout.
- Source: Python tutorial, dictionaries, https://docs.python.org/3/tutorial/datastructures.html#dictionaries

## 22. دالة التجزئة · Hashing

- Claim: a hash turns a variable-length key into a slot number, deterministically.
- Behaviour: the hash is computed in LabLang character by character (`h*31 + ord`), printed per step.
- Simplified: CPython uses SipHash with a per-process secret; the station uses the classic h*31 model
  because it is readable and shows the mechanism, and says so here.
- Source: Python data model, `__hash__`, https://docs.python.org/3/reference/datamodel.html#object.__hash__

## 23. التصادم · Collisions

- Claim: fewer slots than keys forces collisions; chaining resolves them.
- Behaviour: real insertion of six names into five buckets, real chains.
- Simplified: the hash is the sum of code points (deliberately weak, so collisions appear); a real
  dictionary would spread these names more evenly.
- Source: Python design FAQ, https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented

## 24. معامل التحميل · Load factor

- Claim: past a load threshold the table grows and every key is rehashed.
- Behaviour: the program computes the load, doubles the slot count, and rehashes with the same hash.
- Simplified: CPython's real threshold is 2/3 and growth is not a simple doubling for all sizes; the
  station states the 0.75 teaching threshold explicitly.
- Source: Python design FAQ, https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented

## 25. تكلفة البحث · Lookup cost

- Claim: list lookup is O(n) comparisons; dict lookup is about one.
- Behaviour: both counts are produced by running the loops; the list count is measured, not asserted.
- Simplified: `dict_steps` is set to 1 because LabLang's dict lookup is a single Map access; a real
  implementation may compare the key once more.
- Source: Python wiki, time complexity, https://wiki.python.org/moin/TimeComplexity

## 26. المكدّس والكومة · Stack and heap

- Claim: scalars live in the frame, objects live in the heap and the frame holds their address.
- Behaviour: the split is drawn from the VM's own frames and heap list (object ids are the VM's).
- Simplified: the addresses are illustrative ids, not real memory addresses; the layout is a diagram.
- Source: Python execution model, https://docs.python.org/3/reference/executionmodel.html

## 27. المؤشر · Pointers and mutation

- Claim: two names can point at one object, and a mutation through either is visible to both.
- Behaviour: real function mutating the passed list twice; `box is alias` is evaluated by the VM.
- Simplified: the arrows are a diagram of identity; the `is` result on screen is the real answer.
- Source: Python data model, https://docs.python.org/3/reference/datamodel.html#objects-values-and-types

## 28. عدّ المراجع · Reference counting

- Claim: an object is freed when nothing references it.
- Behaviour: the station's reference count is derived from the live bindings the VM holds.
- Simplified: LabLang runs on JavaScript, so the real freeing is done by the JS engine's GC; the
  station models CPython's reference counting as a teaching model and says so.
- Source: CPython gc module, https://docs.python.org/3/library/gc.html

## 29. عمق المكدّس · Stack depth

- Claim: each call costs a frame, and the stack has a ceiling.
- Behaviour: real recursive calls; the drawn tower is the VM's live frames, and the error is real.
- Simplified: the limit here is a small variable so the failure is quick; CPython's default is about
  1000 frames, which is stated in the text.
- Source: sys.setrecursionlimit, https://docs.python.org/3/library/sys.html#sys.setrecursionlimit

## 30. قرب الذاكرة · Locality

- Claim: contiguous data costs fewer cache lines than scattered data.
- Behaviour: both counts are computed by the program's own loops.
- Simplified: this is a counting model of cache lines (8 items per line), not a timing measurement;
  the station never claims a speed ratio, only the block counts.
- Source: Drepper, What Every Programmer Should Know About Memory, https://people.freebsd.org/~lstewart/articles/cpumemory.pdf

## 31. الكلاس والكائن · Class and object

- Claim: a class describes fields and methods; each object owns its values.
- Behaviour: real objects created by the constructor; fields read from the VM's instances.
- Simplified: the class box is a diagram; the object boxes show only the fields the program set.
- Source: Python tutorial, classes, https://docs.python.org/3/tutorial/classes.html

## 32. الباني · Constructor

- Claim: `__init__` runs once at creation and fills the fields in order.
- Behaviour: real constructor and a real deposit method changing `self.balance`.
- Simplified: the timeline is drawn from the program's own field values, not from a step log.
- Source: Python tutorial, class objects, https://docs.python.org/3/tutorial/classes.html#class-objects

## 33. الوراثة · Inheritance

- Claim: the child inherits methods and can override one.
- Behaviour: real `Dog(Animal)` override and `Cat(Animal)` inheritance; outputs are the program's.
- Simplified: the tree is a diagram; the override marker is drawn from the source, and the real proof
  is the two printed replies.
- Source: Python tutorial, inheritance, https://docs.python.org/3/tutorial/classes.html#inheritance

## 34. تعدد الأشكال · Polymorphism

- Claim: one call site dispatches to each object's own method.
- Behaviour: real list of three objects and one loop; the call count is measured from the VM log.
- Simplified: the arrows are a diagram of dispatch; the printed replies are the evidence.
- Source: Python tutorial, inheritance and dynamic dispatch, https://docs.python.org/3/tutorial/classes.html#inheritance

## 35. التركيب · Composition

- Claim: an object can hold another object as a field.
- Behaviour: real `Car` holding a real `Engine`, with `spec()` reading through it.
- Simplified: the two boxes are a diagram; the values come from the instances.
- Source: Python tutorial, classes, https://docs.python.org/3/tutorial/classes.html

## 36. أنواع الأخطاء · Error types

- Claim: each error type names a distinct cause.
- Behaviour: three real failing operations, each caught by its own type; the prints are real.
- Simplified: the table of causes is explanatory text; the errors themselves come from the interpreter.
- Source: Python built-in exceptions, https://docs.python.org/3/library/exceptions.html

## 37. try/except · try/except

- Claim: an expected failure can be caught and handled with a fallback.
- Behaviour: real `int("12x")` raising ValueError, caught, with a real fallback value.
- Simplified: the two-path diagram is explanatory; the values printed are real.
- Source: Python tutorial, handling exceptions, https://docs.python.org/3/tutorial/errors.html#handling-exceptions

## 38. finally · finally

- Claim: `finally` runs whether the block succeeded or failed.
- Behaviour: real virtual file opened, written, and closed in `finally` after a real raised error.
- Simplified: the file lives in the interpreter's in-memory filesystem, not on disk.
- Source: Python tutorial, clean-up actions, https://docs.python.org/3/tutorial/errors.html#defining-clean-up-actions

## 39. التحقق · Validation

- Claim: rejecting a bad value with a clear message beats computing with it.
- Behaviour: real `raise ValueError` with a message, caught and printed.
- Simplified: the gate is a diagram; the message shown is the interpreter's own error message.
- Source: Python tutorial, raising exceptions, https://docs.python.org/3/tutorial/errors.html#raising-exceptions

## 40. الأثر · Traceback

- Claim: the call chain locates the failing line.
- Behaviour: the chain is built from the VM call log, and the error line comes from the raised error.
- Simplified: the traceback is drawn as boxes rather than the text Python prints; the content matches.
- Source: Python tutorial, exceptions, https://docs.python.org/3/tutorial/errors.html

## 41. كتابة وقراءة ملف · File write/read

- Claim: writing appends lines; closing saves; reading returns them in order.
- Behaviour: real open/write/close/read on the interpreter's in-memory filesystem.
- Simplified: the filesystem is a JS object in the page, not a disk; buffering semantics are modelled
  in station 44, not here.
- Source: Python tutorial, reading and writing files, https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files

## 42. قراءة سطر سطر · Line-by-line reading

- Claim: a read cursor advances, so each line is seen once.
- Behaviour: real `readlines()` and a real counting loop.
- Simplified: the cursor is drawn from the loop counter, because LabLang's file object reads the whole
  buffer at once; the count shown is the real number of iterations.
- Source: Python file objects, https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects

## 43. CSV · CSV parsing

- Claim: one line is a row, one comma a column; numbers need explicit conversion.
- Behaviour: real split, real `int()`, real total.
- Simplified: no quoting rules (a value containing a comma would break); that limitation is stated in
  the station text and here.
- Source: Python csv module, https://docs.python.org/3/library/csv.html

## 44. المخزن المؤقت · Buffering

- Claim: writes buffer in memory and land on close/flush.
- Behaviour: the program keeps its own pending list, then writes and closes.
- Simplified: the buffer is modelled by the program's list, since the in-memory filesystem has no
  real buffering layer; the sequence (pending → written → closed) matches a real file.
- Source: Python io buffering, https://docs.python.org/3/library/io.html#io.IOBase.flush

## 45. المسار · Missing file

- Claim: read mode fails on a missing file; write mode creates it.
- Behaviour: real FileNotFoundError from the interpreter, caught, then a real file created and read.
- Simplified: the folder tree is a diagram of the in-memory filesystem.
- Source: Python open(), https://docs.python.org/3/library/functions.html#open

## 46. حالة التسابق · Race condition

- Claim: two interleaved read-modify-write sequences lose an update.
- Behaviour: the program really executes the schedule and prints the real (wrong) counter.
- Simplified: the interleaving is a fixed list inside the program, not an OS scheduler; the station
  says so. A real thread race may or may not lose the update on a given run.
- Source: Python threading, https://docs.python.org/3/library/threading.html

## 47. القفل · Mutex

- Claim: a lock serialises the critical section and prevents the lost update.
- Behaviour: same schedule with lock/unlock steps; the real counter reaches 2.
- Simplified: the lock is a boolean the program respects; there is no real blocking primitive.
- Source: Python threading Lock, https://docs.python.org/3/library/threading.html#lock-objects

## 48. الجمود · Deadlock

- Claim: opposite lock ordering deadlocks both tasks.
- Behaviour: the program really simulates both lock attempts and counts the blocked ones.
- Simplified: waiting is counted, not modelled as a blocked thread; the count is the evidence.
- Source: Python threading deadlocks, https://docs.python.org/3/library/threading.html#deadlock

## 49. المنتج والمستهلك · Producer/consumer

- Claim: a bounded queue makes the faster side wait.
- Behaviour: real list used as a queue, real wait counter over a fixed event list.
- Simplified: no blocking put/get; the waits are counted by the program.
- Source: Python queue, https://docs.python.org/3/library/queue.html

## 50. مجمع العمال · Worker pool

- Claim: eight independent tasks on four workers take a quarter of the serial time.
- Behaviour: the rounds and totals are computed by the program's own loop.
- Simplified: this is a time model (fixed task duration), not a measurement; it ignores coordination
  cost and resource contention, which the text names as the real ceiling.
- Source: Python concurrent.futures, https://docs.python.org/3/library/concurrent.futures.html

## 51. طلب HTTP · HTTP request

- Claim: a request is a start line, headers, a blank line, then a body; the reply carries a status.
- Behaviour: the request lines are built and printed by the program.
- Simplified: nothing is sent over a network; the message shape is what the station teaches.
- Source: RFC 9110, https://www.rfc-editor.org/rfc/rfc9110.html

## 52. مصافحة TCP · TCP handshake

- Claim: three messages establish a connection before data.
- Behaviour: real state transitions driven by a loop over the three steps.
- Simplified: states are strings the program updates, not a real TCP stack.
- Source: RFC 9293, https://www.rfc-editor.org/rfc/rfc9293.html

## 53. DNS · DNS resolution

- Claim: a cold lookup walks resolver → root → TLD → authoritative; a warm one hits the cache.
- Behaviour: the cache is a real dict, and the step counts come from the program's own branches.
- Simplified: the step counts are modelled (4 cold, 1 warm), not measured against live DNS.
- Source: RFC 1034, https://www.rfc-editor.org/rfc/rfc1034.html

## 54. الشبكة الفرعية · IP and subnet

- Claim: a /n prefix splits 32 bits into network and host; usable hosts = 2^(32−n) − 2.
- Behaviour: the bit row is drawn from the real octets, and the counts are computed by the program.
- Simplified: only IPv4; the drawing is 32 cells regardless of screen width.
- Source: RFC 4632 (CIDR), https://www.rfc-editor.org/rfc/rfc4632.html

## 55. التوجيه و TTL · Routing and TTL

- Claim: each hop decrements TTL; at zero the packet is dropped.
- Behaviour: the loop really decrements and breaks; the drop point is where the program stopped.
- Simplified: the path is a fixed list of routers, not a live route.
- Source: RFC 791, https://www.rfc-editor.org/rfc/rfc791.html

## 56. SELECT/WHERE · Filtering rows

- Claim: a WHERE clause is a pass over rows keeping the matches.
- Behaviour: real loops over a list of dicts; the picked names and the sum are the program's own.
- Simplified: rows live in memory; there is no SQL parser or storage engine here. The station teaches
  the execution shape, not SQL syntax.
- Source: PostgreSQL SELECT, https://www.postgresql.org/docs/current/sql-select.html

## 57. JOIN · Joining rows

- Claim: a join matches rows on a shared key; unmatched rows disappear in an inner join.
- Behaviour: real nested loops producing the real joined list.
- Simplified: only the inner-join case; a real planner may choose hash or merge joins.
- Source: PostgreSQL joins, https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN

## 58. الفهرس · Index

- Claim: a scan costs one comparison per row; a tree index costs about log2(n).
- Behaviour: both counts are produced by the program's loops.
- Simplified: a counting model, not a timed measurement; the index is a halving loop standing in for a
  B-tree descent.
- Source: PostgreSQL indexes, https://www.postgresql.org/docs/current/indexes.html

## 59. المعاملة · Transaction

- Claim: a transaction is all-or-nothing; a failed step rolls the earlier ones back.
- Behaviour: real arithmetic on the two balances, real rollback branch, real log.
- Simplified: isolation and durability are described, not simulated; only atomicity is demonstrated.
- Source: PostgreSQL transactions, https://www.postgresql.org/docs/current/tutorial-transactions.html

## 60. المفتاح الأساسي · Primary key

- Claim: a primary key rejects duplicates.
- Behaviour: the program really checks for an existing id and refuses the insert.
- Simplified: the constraint is enforced by the program's loop, not by a database engine.
- Source: PostgreSQL constraints, https://www.postgresql.org/docs/current/ddl-constraints.html

## 61. عدّ العمليات · Counting operations

- Claim: counting basic operations shows the growth rate.
- Behaviour: the nested loop runs for real and the counts are printed.
- Simplified: only one operation is counted (the inner increment); a real measurement would also
  count loop overhead. The shape (quadratic) is unaffected.
- Source: CLRS, Introduction to Algorithms, https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/

## 62. منحنيات النمو · Growth curves

- Claim: log n, n and n² differ in shape, not just size.
- Behaviour: log n is computed by repeated halving in the program; n and n² are computed directly.
- Simplified: the y-axis is logarithmic so all three fit on one panel; the values themselves are exact.
- Source: Big-O notation, https://en.wikipedia.org/wiki/Big_O_notation

## 63. البحث الخطي والثنائي · Linear vs binary search

- Claim: binary search halves the range, so steps ≈ log₂ n.
- Behaviour: both searches run for real and count their own comparisons.
- Simplified: the list is pre-sorted in the code; the station states the precondition explicitly.
- Source: Binary search, https://en.wikipedia.org/wiki/Binary_search_algorithm

## 64. ترتيب الفقاعات · Bubble sort

- Claim: bubble sort compares neighbours and bubbles the largest to the end.
- Behaviour: real comparisons and swaps on a real list; both counters are exact.
- Simplified: none beyond the algorithm itself; the version shown is the plain one, not the
  early-exit optimisation.
- Source: Bubble sort, https://en.wikipedia.org/wiki/Bubble_sort

## 65. ترتيب الاختيار · Selection sort

- Claim: selection places the smallest remaining item in its final slot each pass.
- Behaviour: real scan for the minimum and real swaps.
- Simplified: none; the swap count is exact and bounded by n.
- Source: Selection sort, https://en.wikipedia.org/wiki/Selection_sort

## 66. ترتيب الإدراج · Insertion sort

- Claim: insertion is near-linear on sorted data and quadratic on reversed data.
- Behaviour: real shifts and placements; the move counter is exact.
- Simplified: the station counts moves (shifts), not comparisons; the text says so.
- Source: Insertion sort, https://en.wikipedia.org/wiki/Insertion_sort

## 67. ترتيب الدمج · Merge sort

- Claim: divide and conquer gives O(n log n).
- Behaviour: real recursion with index ranges and a real merge; the comparison count is exact.
- Simplified: the merge uses a temporary list (no in-place merge), which is the usual teaching form.
- Source: Merge sort, https://en.wikipedia.org/wiki/Merge_sort

## 68. الترتيب السريع · Quicksort

- Claim: partitioning around a pivot sorts in place; a bad pivot degrades to O(n²).
- Behaviour: real Lomuto-style partition and recursion; comparisons counted for real.
- Simplified: the pivot is always the last element (no randomisation), which is exactly the case the
  text warns about.
- Source: Quicksort, https://en.wikipedia.org/wiki/Quicksort

## 69. مقارنة الترتيبات · Comparing sorts

- Claim: on the same input, insertion sort can compare fewer times than bubble or selection.
- Behaviour: all three sorts run on copies of the same list and return their own counts.
- Simplified: comparison counts only; time and memory are not measured.
- Source: Sorting algorithm comparison, https://en.wikipedia.org/wiki/Sorting_algorithm

## 70. زوج مجموعه هدف · Two-sum

- Claim: the naive pair search is O(n²); the dictionary version is O(n).
- Behaviour: both loops run and count their attempts; the found pair is the program's result.
- Simplified: the dictionary version stops at the first match, so its count is the work up to that
  point, not the whole list.
- Source: Two-sum / 3SUM, https://en.wikipedia.org/wiki/3SUM

## 71. الشجرة الثنائية · Binary tree

- Claim: a node holds a value and two children; in-order traversal of a search tree is sorted.
- Behaviour: real objects built by recursive insert; the printed order is the real traversal.
- Simplified: the drawing spreads each level evenly rather than by value position.
- Source: Tree traversal, https://en.wikipedia.org/wiki/Tree_traversal

## 72. شجرة البحث · BST search

- Claim: a search follows one branch, so steps equal the depth.
- Behaviour: real insert and real search loop; the highlighted path is recomputed from the tree.
- Simplified: the tree is small; no balancing is applied (that is the point of station 73).
- Source: Binary search tree, https://en.wikipedia.org/wiki/Binary_search_tree

## 73. الارتفاع والتوازن · Height and balance

- Claim: height is the longest root-to-leaf path, and it sets the cost of every operation.
- Behaviour: real recursive height on a real tree.
- Simplified: no balancing algorithm runs here; the station shows the unbalanced case.
- Source: AVL tree, https://en.wikipedia.org/wiki/AVL_tree

## 74. BFS · Breadth-first search

- Claim: BFS visits level by level, so the first arrival is the shortest path in an unweighted graph.
- Behaviour: real queue, real visited distances, real visiting order.
- Simplified: node positions are fixed for the drawing; the graph itself is the program's dict.
- Source: Breadth-first search, https://en.wikipedia.org/wiki/Breadth-first_search

## 75. DFS والدوائر · DFS and cycles

- Claim: an edge to a grey node means a cycle.
- Behaviour: real recursive DFS with white/grey/black marks.
- Simplified: the graph is fixed and small; the three-colour scheme is the standard one.
- Source: Depth-first search, https://en.wikipedia.org/wiki/Depth-first_search

## 76. شفرة قيصر · Caesar cipher

- Claim: a fixed shift encrypts; the reverse shift decrypts; only 25 keys exist.
- Behaviour: real ord/chr arithmetic on the actual text.
- Simplified: uppercase A–Z only; lowercase and non-letters are not handled, and the station says the
  cipher is educational.
- Source: Caesar cipher, https://en.wikipedia.org/wiki/Caesar_cipher

## 77. XOR · XOR cipher

- Claim: XOR with a key is its own inverse.
- Behaviour: real bitwise XOR in the interpreter, real round trip.
- Simplified: a single-byte key, which is exactly the weak case the text warns about.
- Source: XOR cipher, https://en.wikipedia.org/wiki/XOR_cipher

## 78. الهاش والملح · Password hashing

- Claim: a salted hash differs per user even for the same password.
- Behaviour: the hash function runs in LabLang over salt + password; the values shown are its output.
- Simplified: the hash is a toy (h*31 mod 100000), not bcrypt/argon2; the station says real systems use
  a slow, memory-hard function.
- Source: OWASP Password Storage Cheat Sheet, https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

## 79. RSA صغير · Small RSA

- Claim: encrypt with the public exponent, decrypt with the private one.
- Behaviour: real modular exponentiation implemented in the program with p=17, q=11, n=187.
- Simplified: toy key size, trivially factorable; stated in the station. Real RSA uses 2048-bit keys.
- Source: RSA, https://en.wikipedia.org/wiki/RSA_(cryptosystem)

## 80. السلامة · Integrity

- Claim: any change to the message changes its fingerprint.
- Behaviour: the fingerprint function runs on both the sent and received text.
- Simplified: a simple polynomial checksum, not a cryptographic hash; it detects accidental change, not
  a deliberate forgery, which the station states.
- Source: Cryptographic hash function, https://en.wikipedia.org/wiki/Cryptographic_hash_function

## 81. الاختبار: الكود بيثبت نفسه · Unit testing

- Claim: a test asks one question, does the actual value equal the expected one, and answers automatically.
- Behaviour: four cases run through `add` in LabLang; the pass/fail counters are the loop's real results.
- Simplified: no test framework, fixtures or assertions, an `if` and two counters stand in for them.
- Source: Python `unittest` documentation, https://docs.python.org/3/library/unittest.html

## 82. حالات الحدود · Edge cases

- Claim: the empty list is the input that breaks a plain average.
- Behaviour: five inputs, and the divide-by-zero comes from real division inside `average`.
- Simplified: one failure mode; real code has empty, single, huge, negative and mixed inputs.
- Source: Edge case, https://en.wikipedia.org/wiki/Edge_case

## 83. البديل الوهمي · Test double

- Claim: replacing a dependency with a fake makes the test fast and repeatable.
- Behaviour: `load_status` receives the fetch function as a parameter and calls the fake, which records the URL.
- Simplified: a hand-written stub, no mocking library, no network at all.
- Source: Martin Fowler, TestDouble, https://martinfowler.com/bliki/TestDouble.html

## 84. التغطية · Coverage

- Claim: tests can all pass while a branch never runs.
- Behaviour: three positive inputs; `seen` counts the branches actually reached, and the zero branch stays dead.
- Simplified: branch coverage only, measured by hand in the program, not line coverage instrumentation.
- Source: Code coverage, https://en.wikipedia.org/wiki/Code_coverage

## 85. الانحدار · Regression

- Claim: a test written against the bug keeps the fix in place.
- Behaviour: both versions of `max` run on `[-5, -2, -9]`; the buggy one starts at 0 and returns 0.
- Simplified: one example bug; real regressions are captured from a reported failure.
- Source: Regression testing, https://en.wikipedia.org/wiki/Regression_testing

## 86. الاستراتيجية · Strategy

- Claim: swapping the algorithm does not change the calling code.
- Behaviour: a dict holds three real functions and the caller picks one by name.
- Simplified: no interface type, no dependency injection container.
- Source: Refactoring Guru, Strategy, https://refactoring.guru/design-patterns/strategy

## 87. المراقب · Observer

- Claim: the publisher notifies subscribers it does not know by name.
- Behaviour: a list of functions; `set_price` loops and calls each one, and their prints are the notifications.
- Simplified: synchronous calls, no unsubscribe, no event priority, no async delivery.
- Source: Refactoring Guru, Observer, https://refactoring.guru/design-patterns/observer

## 88. المصنع · Factory

- Claim: creation in one place, and the caller only knows the returned object.
- Behaviour: `make` returns a real `Circle` or `Square` instance and `area` runs on it.
- Simplified: two classes and string keys; no registry, no subclass hook.
- Source: Refactoring Guru, Factory Method, https://refactoring.guru/design-patterns/factory-method

## 89. الوحيد · Singleton

- Claim: one shared instance, so every reader sees the same values.
- Behaviour: one `Config` object is mutated and then read through `render()`.
- Simplified: a single module-level instance, not an enforced private constructor (the usual Python shape).
- Source: Refactoring Guru, Singleton, https://refactoring.guru/design-patterns/singleton

## 90. المزيّن · Decorator

- Claim: wrap behaviour without editing the wrapped function.
- Behaviour: `logged(fn)` returns a wrapper that prints before and after calling the real function.
- Simplified: single-argument functions, no `functools.wraps`, no decorator syntax (`@`).
- Source: Python glossary, decorator, https://docs.python.org/3/glossary.html#term-decorator

## 91. كاش LRU · LRU cache

- Claim: when the cache is full, the least recently used entry leaves.
- Behaviour: `put` and `get` maintain an order list; reading `a` moves it to the end, so `b` is evicted.
- Simplified: an O(n) list scan instead of a dict plus linked list; no TTL, no thread safety.
- Source: Cache replacement policies, LRU, https://en.wikipedia.org/wiki/Cache_replacement_policies#LRU

## 92. مرشّح بلوم · Bloom filter

- Claim: "not present" is certain; "present" may be a false positive.
- Behaviour: two hash positions are set on add and checked on lookup, over a real 16-bit array.
- Simplified: 16 bits and two toy hashes; no false-positive-rate math, no counting filter.
- Source: Bloom filter, https://en.wikipedia.org/wiki/Bloom_filter

## 93. محدّد المعدل · Token bucket

- Claim: a burst up to the bucket size is allowed, then requests are refused until tokens refill.
- Behaviour: nine events (requests and ticks) run through the bucket; served, refused and the final token count are real.
- Simplified: one token per tick, no wall-clock time, no per-user buckets.
- Source: Token bucket, https://en.wikipedia.org/wiki/Token_bucket

## 94. حلقة الأحداث · The event loop

- Claim: one queue, tasks run in order, and a task can enqueue another.
- Behaviour: the while loop pops the first task, and `fetch` appends `parse`, which runs later in the same loop.
- Simplified: no microtasks, timers, priorities or I/O polling, just the ordering rule.
- Source: MDN, the event loop, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop

## 95. محلّل JSON · A JSON parser

- Claim: a parser is a small state machine walking the text one character at a time.
- Behaviour: the loop reads the key between quotes, skips the colon, collects the digits and builds `{"port": 8080}`.
- Simplified: one flat object of integers; no nesting, arrays, escapes, floats, booleans or null.
- Source: RFC 8259, JSON, https://www.rfc-editor.org/rfc/rfc8259.html

## 96. مطابقة النمط · Pattern matching

- Claim: dot matches any character and star repeats the one before it; the matcher backs up when a path fails.
- Behaviour: a recursive matcher runs on `"aab"` against `"a*b"` and returns True.
- Simplified: only `.` and `*`; no groups, alternation, anchors, character classes or repetition bounds.
- Source: Regular expression, https://en.wikipedia.org/wiki/Regular_expression

## 97. تراجع وإعادة · Undo and redo

- Claim: undo and redo are two stacks, and a new action clears the redo stack.
- Behaviour: `do` and `undo` move real entries between the stacks; after `do("!")` the redo stack is empty.
- Simplified: each action is an appended string, not a reversible edit of a document model.
- Source: Refactoring Guru, Command, https://refactoring.guru/design-patterns/command

## 98. ذاكرة مقسّمة لصفحات · Paging

- Claim: a virtual address splits into a page number and an offset, and the page table maps it to a frame.
- Behaviour: real division and modulo, a real table lookup, and a page fault when the entry is -1.
- Simplified: 4 pages of 16 bytes, no TLB, no replacement policy, no disk read on fault.
- Source: Paging, https://en.wikipedia.org/wiki/Paging

## 99. جمع القمامة · Mark and sweep

- Claim: an object is live if it is reachable from a root, even when nothing else points at it.
- Behaviour: recursive `mark` walks the `nexts` array from the root; the unreachable object is swept.
- Simplified: no compaction, no generations, no finalizers, no incremental marking.
- Source: Tracing garbage collection, https://en.wikipedia.org/wiki/Tracing_garbage_collection

## 100. خط الترجمة · The compiler pipeline

- Claim: text becomes tokens, tokens are grouped by precedence, and the group is evaluated.
- Behaviour: the tokenizer splits `3 + 4 * 2`, multiplication is folded first, and the result printed is 11.
- Simplified: no AST, no parentheses, one precedence level, integers only, a single expression, not a language.
- Source: Compiler, https://en.wikipedia.org/wiki/Compiler
