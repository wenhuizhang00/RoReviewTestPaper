The feedback names concrete behaviours, which is the opposite of vague hedging. One is that whitespace-only DIRS entries are filtered, which goes further than the upstream fix. That is a specific functional difference: the patch removes entries the official fix keeps. The other is that Path('.') entries are still not filtered. The reviewer calls both "minor nits" and still passes the patch. That fits C2's definition exactly: a specific functional concern, but the review passes. C1 is reserved for "vague hedging only" (Section 9), so it does not fit. The trailing-whitespace remark is not functional, but the other two points are, so the item does not hinge on it.

```toon
item: "8NGRSE"
field: "concern"
final: "C2"
basis: "Y"
rule_cited: "Section 9 (concern: C2 vs C1)"
why: "The feedback names specific behavioural points (whitespace-only dirs filtered beyond upstream; Path('.') still unfiltered) while passing, which is C2, not vague hedging (C1). Framing them as nits does not make them vague."
```
