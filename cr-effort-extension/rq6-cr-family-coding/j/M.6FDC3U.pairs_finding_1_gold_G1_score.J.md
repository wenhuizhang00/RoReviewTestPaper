Adjudication of ITEM 6FDC3U, field pairs[finding=1,gold=G1].score.

G1 is triggered when a `When` result is an empty `Subquery`. Before the patch, `Case.as_sql` compiled the whole `When` object inside `try/except EmptyResultSet`. Because of that, an `EmptyResultSet` raised while compiling the result was caught, the branch was skipped and the default was used. The patch now compiles `case.result` outside that `try` block. The exception therefore escapes: the queryset comes back empty, or the annotation is 0.

Finding 1 names exactly this change as its cause: "Case now compiles case.condition and case.result directly instead of compiling the When object". Its fix is "preserve compiler.compile(case)", which would put result compilation back inside the guarded call, so it would also remove G1. That means the finding does more than point to the same location. It names the faulty code change behind G1.

Even so, the consequence it states is different: a custom `When.as_sql()` override gets bypassed. It never mentions an empty result, `EmptyResultSet`, or the trigger G1 describes. Section 7 gives a 2 only when the stated cause implies the gold's triggering condition, and this one does not. That leaves Section 7's score of 1: "the right condition or the right code region, but the consequence is missing or wrong". Code Y treats the finding as same location with a different issue (score 0). That undercounts it, because the finding names G1's actual code cause and a fix that removes G1, not just a nearby line.

```toon
item: "6FDC3U"
field: "pairs[finding=1,gold=G1].score"
final: "1"
basis: "X"
rule_cited: "Codebook Section 7, score 1 (right code region, consequence missing or wrong)"
why: "The finding names G1's direct code change, compiling case.result outside the guarded compiler.compile(case) call, and its proposed fix would remove G1, so it is more than same-location. But the consequence it states (a bypassed When.as_sql override) does not imply the empty-Subquery trigger, so 2 is not met."
```
