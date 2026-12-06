The feedback names the direct code cause of G1: the `str(dir).strip()` filter also drops POSIX directory names made only of whitespace. Through that cause it implies the trigger, which is a whitespace-only template directory. It also proposes the minimal fix, filtering with plain `if dir`. That fix would keep whitespace-only directories in the watched set, so the gold behaviour would go away. Under Section 7, score 2 explicitly covers "states the direct code cause in a way that implies that condition", and the minimal-fix test passes.

The codebook's worked example supports this. "`replace` strips inner spaces too; use `strip`" scores 2 even though it states no downstream consequence. This feedback has the same shape. A missing consequence lowers a score to 1 only when a finding names the region without the cause. Here the specific cause is stated, so 2 is not one of two codes that fit equally, and the lower-score tie-break does not apply.

```toon
item: "CM9YGF"
field: "feedback[gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Section 7, score 2 (direct code cause implying the trigger; minimal-fix test) and worked example 'replace strips inner spaces too; use strip'"
why: "The feedback names the cause, filtering of whitespace-only directory names by the strip check, and proposes plain `if dir`, which would remove G1. A stated direct cause scores 2 without a stated consequence, as in the codebook's replace/strip worked example."
```
