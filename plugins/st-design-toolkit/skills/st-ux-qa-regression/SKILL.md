---
name: st-ux-qa-regression
description: "Create an actionable cross-platform design QA plan. Use when asked to create or improve a ux qa regression for product design."
---

# UX QA Regression

Create an actionable cross-platform design QA plan.

## Required context
- Approved designs
- builds or screenshots
- device matrix
- acceptance criteria

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. List platform and resolution coverage.
2. Compare typography, layout, interactions, motion, accessibility and states.
3. Include expected and actual results.
4. Do not mark untested cases pass.

## Deliverable
Return a concise, editable artifact using this structure:

QA sheet: test ID · platform · steps · expected · actual · status · evidence · severity

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Create Android/iOS regression cases for profile and change PIN.

## Illustrative response fragment
Expected: invalid PIN displays inline actionable feedback; status Not Run until executed.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
