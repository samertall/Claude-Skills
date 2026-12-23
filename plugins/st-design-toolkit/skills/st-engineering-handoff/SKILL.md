---
name: st-engineering-handoff
description: "Specify behavior and acceptance criteria for development. Use when asked to create or improve a engineering handoff for product design."
---

# Engineering Handoff

Specify behavior and acceptance criteria for development.

## Required context
- Design revision
- flows
- component IDs
- data contracts
- approved copy

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Identify source of truth.
2. Annotate state transitions, responsive behavior and business rules.
3. Specify keyboard interactions.
4. Record unknowns with owners.
5. Prepare acceptance checks.

## Deliverable
Return a concise, editable artifact using this structure:

Handoff: screen · behavior · token · data · state · accessibility · acceptance

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Write a handoff for beneficiary management with role restrictions.

## Illustrative response fragment
Permission rules need product/security approval; no default access assumption.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
