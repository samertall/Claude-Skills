---
name: st-ai-trust-blueprint
description: "Design user control into AI-assisted product journeys. Use when asked to create or improve a ai trust blueprint for product design."
---

# AI Trust Blueprint

Design user control into AI-assisted product journeys.

## Required context
- AI use case
- model limits
- action permissions
- user risks

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Map AI suggestions versus actions.
2. Show evidence and uncertainty.
3. Add preview/approve/stop controls for consequential changes.
4. Plan reversibility and escalation.

## Deliverable
Return a concise, editable artifact using this structure:

Trust map: automation level · decision · explanation · confirmation · undo · fallback

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Design an AI assistant that drafts payments for review.

## Illustrative response fragment
Show amount, recipient, fee and payment timing; require deliberate human approval before sending.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
