---
name: st-localization-rtl-review
description: "Catch layout, language, direction and regional-format issues. Use when asked to create or improve a localization & rtl review for product design."
---

# Localization & RTL Review

Catch layout, language, direction and regional-format issues.

## Required context
- Screens
- locale
- text inventory
- direction rules

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
1. Check bidirectional text, mirrored navigation, numerals and currency conventions.
2. Preserve direction for logos and meaningful icons.
3. Test expansion.
4. Note human translation needs.

## Deliverable
Return a concise, editable artifact using this structure:

Locale checklist: element · locale · concern · expected behavior · verification

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> Review an Arabic-English banking wallet with account IDs and Arabic headings.

## Illustrative response fragment
Keep IBAN characters in an isolated LTR run while container navigation remains RTL.

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
