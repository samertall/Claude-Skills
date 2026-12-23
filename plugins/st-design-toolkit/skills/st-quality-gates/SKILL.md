---
name: st-quality-gates
description: "Create a release readiness checklist appropriate to the design stage. Use when asked to create or improve a quality gates for product design."
---

# Quality Gates

Create a release readiness checklist appropriate to the design stage.

## Required context
- Scope
- quality objectives
- release gates
- known constraints

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Separate concept checks from implementation checks.
2. Identify critical blockers.
3. Name evidence required per gate.
4. Mark unknowns.
5. Define responsible sign-off.

## Deliverable
Return a concise, editable artifact using this structure:

Quality gate table: gate · criterion · evidence · status · owner · decision

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Set the quality bar for a mobile app navigation update.

## Illustrative response fragment
Before release, require actual keyboard/screen reader checks where relevant and regression results.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
