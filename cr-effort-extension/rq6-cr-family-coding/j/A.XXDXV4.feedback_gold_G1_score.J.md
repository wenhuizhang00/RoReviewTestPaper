Adjudication for item XXDXV4, field feedback[gold=G1].score.

The gold behaviour G1 says that when the parent's FK target is a non-primary-key alternate key with a default (such as a UUID), the patch never clears that key, so the generated default stays and the inline FK initial is non-None. The official fix clears it instead.

The feedback states this condition and outcome directly. It says the patch "preserves non-PK UUID alternate keys used as inline FK targets", which means the key is not cleared. It also says the existing alternate_key_relation test fails because it asserts the nulling behaviour. That covers the trigger (a non-PK alternate key used as the inline target) and the actual result the gold marks as wrong (the default is kept, not nulled). The failing test is the gold's own evidence.

Code Y gives a 1 because the review calls this behaviour correct. The codebook does not allow that reason to lower the score. Section 7 says to ignore the verdict and says framing does not lower a score. Section 2 says to code the claim, not its truth. Section 9 and outcome 4 of Section 7 ("accepted, but the feedback scored 2 ... seen but accepted") exist for exactly this case: a review that describes the defect and still passes the patch.

Section 7 gives 1 when the consequence is missing or wrong, or when the claim is generic. Neither applies here. The consequence is stated precisely (the key is no longer cleared, and the test asserting clearing fails), and it is the gold's ACTUAL outcome. The minimal fix for the behaviour the feedback describes is to clear non-PK alternate keys again, so that the failing test passes. That fix also removes G1. Score 2 fits, so the rule to take the lower score when two fit does not apply.

```toon
item: "XXDXV4"
field: "feedback[gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Section 7 score 2 rule and 'framing does not lower a score' / 'ignore the verdict'; Section 7 outcome 4 (seen but accepted)"
why: "The feedback states G1's trigger (a non-PK UUID alternate key as the inline FK target) and its actual outcome (the key is kept rather than nulled, and the alternate_key_relation test fails). Calling that outcome correct is framing and verdict, which Section 7 says not to score."
```
