The gold behaviour G1 is about filtering on a related (many-to-many) field with a lazy integer kwarg: under the candidate this raises TypeError, while the gold version works. The feedback's only remarks that could bear on this are "missing a targeted regression test" and "optional recursive prep after unwrap". Neither one names related-field lookups, a lazy int value, or a TypeError.

The "recursive prep after unwrap" remark concerns the patched branch of `Field.get_prep_value`. It suggests that the value, once unwrapped, may need further preparation, for example a nested lazy value. That is a different issue at the same location. The minimal fix for it (re-running the prep on the unwrapped value) would not deal with the related-field lookup path that produces G1. Section 7 scores "the same location with a different issue" as 0. A score of 1 needs the right condition or the right code region, or a generic claim that covers G1. This remark is neither: it does not cover lazy values reaching a related-field filter. So code Y (0) is the one the codebook supports.

```toon
item: "XT2R8V"
field: "feedback[gold=G1].score"
final: "0"
basis: "Y"
rule_cited: "Section 7, score 0 (same location, different issue) and the minimal-fix test"
why: "The recursive-prep remark is a different concern about the patched get_prep_value branch, and its fix would not remove the related-field lazy-kwarg TypeError. Nothing in the feedback states or generically covers G1's trigger or outcome."
```
