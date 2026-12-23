---
name: st-token-contract
description: "Turn component and token documentation into constraints AI can respect. Use when asked to create or improve a token contract for product design."
---

# Token Contract

Turn component and token documentation into constraints AI can respect.

## Required context
- Token export
- component inventory
- brand modes
- exceptions

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Classify primitive, semantic and component tokens.
2. Trace aliases and scopes.
3. Never invent values.
4. Propose checks across themes and products.

## Deliverable
Return a concise, editable artifact using this structure:

Token contract: alias · role · permitted values · consumers · theme · known gaps

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Create a token contract from our light and dark theme JSON.

## Illustrative response fragment
button.primary.bg references a product-specific semantic token; mark missing contrast validation.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
