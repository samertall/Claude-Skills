---
name: st-product-briefing-file
description: "Create reusable context for AI-assisted product work. Use when asked to create or improve a product briefing file for product design."
---

# Product Briefing File

Create reusable context for AI-assisted product work.

## Required context
- Product overview
- target audience
- glossary
- constraints
- links

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Record verified product facts and source.
2. Define audience, language, tone and business rules.
3. Separate current state from roadmap.
4. Redact confidential values.

## Deliverable
Return a concise, editable artifact using this structure:

Context file: product · audiences · tasks · tone · rules · facts · unknowns

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Create an AI briefing for an internal merchant dashboard from supplied docs.

## Illustrative response fragment
User role: merchant operator; permission details not supplied, so no role assumptions.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
