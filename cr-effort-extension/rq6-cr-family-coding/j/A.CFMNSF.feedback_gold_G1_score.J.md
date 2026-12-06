The feedback says that IntegerField/FloatField.get_prep_value now resolves model instances to their pk. That is the gold's trigger and code region: model instances passed to these fields get coerced to their pk, where the official fix raises TypeError. The feedback treats this as correct behaviour, so the consequence is wrong. Section 7 defines that case as a 1: "the right condition or the right code region, but the consequence is missing or wrong." A 0 is only for "anything else", so it does not also fit here. The rule to give the lower score applies only when two scores still fit, so it does not support X.

```toon
item: "CFMNSF"
field: "feedback[gold=G1].score"
final: "1"
basis: "Y"
rule_cited: "Section 7, score 1 (right condition or code region, consequence missing or wrong)"
why: "The feedback names the gold's trigger and code region (model instances coerced to pk in IntegerField/FloatField) but calls it correct, so the consequence is wrong, which is exactly score 1. Score 0 is only for anything else, so the lower-score tie rule does not apply."
```
