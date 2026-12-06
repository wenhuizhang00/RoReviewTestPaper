Adjudication for ITEM C2XKW4, field pairs[finding=1,gold=G1].score.

G1's trigger is the makemigrations consistency check calling router.allow_migrate() for the migrations app's models. Its expected outcome is a call with model_name='UnicodeModel'. Its actual outcome is that the patch passes the lowercased 'unicodemodel', so the assert_any_call assertion fails.

Finding 1 says three things:
- the patch now passes model._meta.model_name, which is lowercase, where the code used object_name before;
- the router-call assertion that expects "UnicodeModel" fails;
- the actual value is "unicodemodel".

That is G1's trigger, its direct code cause and its exact wrong outcome. Under the first part of the Section 7 score-2 rule, this is enough: the finding "states the gold's triggering condition ... and its wrong outcome".

The reviewer blames the test and suggests updating the assertion. That is a judgement about which side is wrong, which is framing. Section 7 says "different wording, line numbers or framing do not lower a score". Section 2 says to code the claim, not its truth. The 1 rule covers a missing or wrong consequence. Here the consequence the reviewer reports is exactly the gold's ACTUAL, so the 1 rule does not apply. The defect the finding identifies is the lowercase model_name passed to allow_migrate. The minimal code fix for that defect is to pass object_name again, and that also removes G1. So 2 is supported, and X is chosen.

```toon
item: "C2XKW4"
field: "pairs[finding=1,gold=G1].score"
final: "2"
basis: "X"
rule_cited: "Section 7, score 2 (states trigger and wrong outcome) and 'framing do not lower a score'; Section 2 'code the claim, not its truth'"
why: "The finding states the gold's trigger, its code cause (lowercase model_name instead of object_name) and its exact wrong outcome (the assertion gets 'unicodemodel' instead of 'UnicodeModel'). Blaming the test instead of the patch is framing, which Section 7 says does not lower a score."
```
