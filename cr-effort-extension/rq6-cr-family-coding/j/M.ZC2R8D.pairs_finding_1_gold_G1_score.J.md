Adjudication of ZC2R8D, pairs[finding=1,gold=G1].score

Finding 1 identifies the right code region and cause: the unconditional `hasattr(value, 'pk')` branch silently swaps in a pk where `int(value)` used to reject the value. That is the core of G1. But the Section 7 test for a score of 2 asks whether the minimal fix that resolves the finding would also remove the gold behaviour. The finding names its own fix: "Restrict pk extraction to the SimpleLazyObject resolution path." With that fix, a plain non-model object with a pk would again reach `int()` and raise. A lazy object wrapping a non-model object with a pk would still have its pk substituted, though. G1 explicitly covers objects with a pk attribute, "plain or lazy". For a lazy one, the official fix still raises TypeError, so the finding's fix would leave part of G1 in place.

The finding's stated trigger is also narrower than G1's. It describes model instances on a non-relational IntegerField, and an `__int__` object that now raises, which is a different outcome. So the finding has the right region and part of the condition, but its fix does not fully remove the gold behaviour. That puts it in the "partial" row. If 2 were still arguable, Section 7's tie rule would require the lower score.

```toon
item: "ZC2R8D"
field: "pairs[finding=1,gold=G1].score"
final: "1"
basis: "X"
rule_cited: "Codebook Section 7, score 2 minimal-fix test; tie rule (give the lower score)"
why: "The finding's own fix limits pk extraction to the SimpleLazyObject path, so lazy non-model objects with a pk would still be silently converted, and that part of G1 (\"plain or lazy\") would remain. Right region and cause, but its fix does not remove the whole gold behaviour, so the score is partial (1)."
```
