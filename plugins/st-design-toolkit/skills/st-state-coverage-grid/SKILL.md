---
name: st-state-coverage-grid
description: "Identify unhandled UI states and risky transitions. Use when asked to create or improve a state coverage grid for product design."
---

# State Coverage Grid

Identify unhandled UI states and risky transitions.

## Required context
- Screens
- data states
- user roles
- API behavior

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Create rows for each view.
2. Cover loading, blank, error, stale, partial, disabled, unauthorized and success.
3. Inspect transitions.
4. Distinguish missing designs from business unknowns.

## Deliverable
Return a concise, editable artifact using this structure:

Coverage matrix: view · state · design reference · behavior · QA risk · owner

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Review all states for an online checkout when a network request times out.

## Illustrative response fragment
Timeout after submission: status unknown; block duplicate payment until status resolves.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
