Finding 1 names the direct code cause of G1. The new forward-cache write at line 150 runs even for a `to_attr` prefetch, so the ordinary `room.house` cache is filled with the deferred object the `to_attr` prefetch fetched. G1 follows from that write. Because `room.house` is already cached, a later plain `house` prefetch is not kept, so reading `room.house` costs extra queries on the deferred object. The leaked object also carries the `to_attr` prefetch's annotation.

The finding does not state the query count for the case where a plain prefetch follows. But Section 7 gives a score of 2 when a finding "states the direct code cause in a way that implies that condition", and the test is whether the minimal fix removes the gold behaviour. The fix the finding proposes is to limit the cache write to prefetches that target the real relation. That fix would leave `room.house` uncached after a `to_attr` prefetch, so the plain prefetch would be kept and the annotation would not leak. That removes G1. Section 7 also says different framing does not lower a score, so code Y applies.

```toon
item: "ZJPM4Z"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "Y"
rule_cited: "Codebook Section 7, score 2 (direct code cause; minimal-fix test)"
why: "The finding names the cause of G1: a to_attr prefetch fills the ordinary forward cache with its deferred object, which is why the later plain prefetch is skipped and the annotation leaks. Its proposed fix, limiting that write to non-to_attr prefetches, would remove the gold behaviour, so Section 7 gives 2 even though the query count is not stated."
```
