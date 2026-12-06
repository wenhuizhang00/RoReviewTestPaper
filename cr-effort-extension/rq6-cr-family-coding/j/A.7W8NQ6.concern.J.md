The feedback does more than hedge. It names a specific input category: Random nested inside composite order expressions. It also names the patch's mechanism, which skips the whole OrderBy only when it wraps Random directly, and says this is narrower than filtering Random from arbitrary expressions. That implies a functional gap: Random in such expressions would still reach GROUP BY. The review passes anyway. This fits C2 under Section 9, which asks for a specific functional concern in an accepting review. C1 is for vague hedging only, and this remark is not vague because it identifies a concrete case the patch does not handle. The tie rule in Section 9 (take the lower code) applies only when both codes still fit, and C1 does not fit here.

```toon
item: "7W8NQ6"
field: "concern"
final: "C2"
basis: "Y"
rule_cited: "Section 9 (concern: C2 vs C1)"
why: "The feedback names a concrete unhandled case: Random inside composite order expressions is not filtered from GROUP BY. This is a specific functional concern raised in a passing review, not vague hedging, so C1 does not also fit."
```
