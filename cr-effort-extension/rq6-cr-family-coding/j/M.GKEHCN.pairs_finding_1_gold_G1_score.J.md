Adjudication for item GKEHCN, field pairs[finding=1,gold=G1].score.

G1 says that after a `to_attr` prefetch of a forward relation, a later plain prefetch of the same relation is not kept. Reading the relation then costs extra queries, and the objects reached through the plain relation carry the `to_attr` prefetch's annotation.

Finding 1 names the direct code cause: the added loop in `ForwardManyToOneDescriptor.get_prefetch_queryset()` calls `self.field.set_cached_value(instance, rel_obj)` unconditionally. The finding says that `Prefetch(..., to_attr=...)` on a ForeignKey or OneToOneField "now pollutes the underlying field cache". That pollution is why objects reached through the plain relation carry the `to_attr` objects. The finding also says that later lookups on the same field are "skipped as already cached". That is the mechanism by which the plain prefetch is not kept. The finding's example is a second `to_attr` lookup, not a plain one. But a polluted field cache that is reported as "already cached" implies the gold's trigger: a `to_attr` prefetch followed by another prefetch of the same field.

Section 7 gives a score of 2 when the finding "states the direct code cause in a way that implies that condition". It also gives the test of whether the finding's minimal fix would remove the gold behaviour. Here the minimal fix is to remove the loop or make it respect `to_attr`, and that removes G1. A score of 1 is for a finding whose consequence is missing or wrong. Here the consequences are stated: a polluted field cache and later lookups skipped. Different framing does not lower a score.

```toon
item: "GKEHCN"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "Y"
rule_cited: "Codebook Section 7, score 2 (direct code cause implying the condition; minimal-fix test)"
why: "Finding 1 names the added unconditional forward-cache loop as the cause, and says to_attr prefetches pollute the field cache so later lookups on the field are skipped as already cached. That implies G1's trigger and wrong outcome, and removing the loop would also remove G1."
```
