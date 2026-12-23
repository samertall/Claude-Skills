from pathlib import Path
import json, zipfile, io
root=Path('.')
rows=[]
for line in (root/'skills-data.txt').read_text().splitlines():
    group,slug,title,desc,inputs,steps,output,prompt,example=line.split('|')
    name='st-'+slug
    md=f'''---
name: {name}
description: "{desc} Use when asked to create or improve a {title.lower()} for product design."
---

# {title}

{desc}

## Required context
{chr(10).join('- '+x.strip() for x in inputs.split(';'))}

Ask only for missing information that could materially change the result. If the user wants a first draft, proceed using explicitly labeled assumptions. Keep confidential material out of external outputs and do not fabricate research, measurements, permissions or approval.

## Working method
{chr(10).join(f'{i+1}. '+x.strip()[0].upper()+x.strip()[1:]+'.' for i,x in enumerate(steps.split(';')))}

## Deliverable
Return a concise, editable artifact using this structure:

{output}

Include a short evidence key linking statements to supplied artifacts or observations. List unresolved questions separately. Conclude with the next decision, the proposed owner (or unassigned), and the evidence required before proceeding.

## Example request
> {prompt}

## Illustrative response fragment
{example}

The example is fictional; do not treat it as a finding about the user's product.

## Before handing over
- Confirm that the artifact addresses the actual decision or user task.
- Preserve distinctions between observed, reported, assumed, and not yet tested.
- Flag consequential changes for a responsible human to approve.
- Review confidentiality, accessibility implications, and implementation limitations.
- Never claim validation that was not performed.

Prepared for the ST Design Toolkit, curated by Samer Tallauze · https://samertall.com
'''
    row=dict(group=group,name=name,title=title,desc=desc,inputs=inputs,steps=steps,output=output,prompt=prompt,example=example,markdown=md)
    rows.append(row)
    p=root/'plugins/st-design-toolkit/skills'/name/'SKILL.md';p.parent.mkdir(parents=True,exist_ok=True);p.write_text(md)
    downloads=root/'website/downloads'; downloads.mkdir(exist_ok=True)
    with zipfile.ZipFile(downloads/(name+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:z.writestr(name+'/SKILL.md',md)
(root/'website/catalog.js').write_text('window.SKILLS='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';')
plugin={'name':'st-design-toolkit','description':'38 practical workflows for product design, UX, design systems, research, AI trust and engineering handoff.','version':'1.0.0','author':{'name':'Samer Tallauze'},'homepage':'https://claude-skills.samertall.com'}
(root/'plugins/st-design-toolkit/.claude-plugin/plugin.json').write_text(json.dumps(plugin,indent=2))
market={'name':'samer-design-skills','owner':{'name':'Samer Tallauze'},'metadata':{'description':'Resources for human-centered product design and engineering.'},'plugins':[{'name':'st-design-toolkit','source':'./plugins/st-design-toolkit','description':plugin['description'],'version':'1.0.0'}]}
(root/'.claude-plugin/marketplace.json').write_text(json.dumps(market,indent=2))
readme='''# ST Design Toolkit — 38 Claude Skills

A free independent resource for product designers, UX/UI practitioners and design engineers, curated for Samer Tallauze.

- Website: https://claude-skills.samertall.com/
- Individual skill files: `plugins/st-design-toolkit/skills/`
- Claude Code installation:
  ```
  /plugin marketplace add samertall/Claude-Skills
  /plugin install st-design-toolkit@samer-design-skills
  ```
- Claude web/desktop: download an individual ZIP from the site and upload it under Customize → Skills. Enable code execution if required.
- These are draft instructions, not proof of testing or accessibility. Review and validate outputs yourself.

## Workflow catalog
'''
for g in dict.fromkeys(r['group'] for r in rows):
    readme+='\n### '+g+'\n'
    for r in rows:
        if r['group']==g: readme+=f"- [{r['title']}](plugins/st-design-toolkit/skills/{r['name']}/SKILL.md) — {r['desc']}\n"
readme+='''

## Credits and sources

Website and independent skill collection prepared for Samer Tallauze. Inspired by the idea of a lifecycle skill catalog, including the original [90n Product Designers Pack](https://90n.ai/resources/product-designers-pack) by 90n and Pauline Bertry. The upstream collection, article, and license remain the work of their original authors; the uploaded upstream archive is not republished or claimed as our own. Get the original separately at [90n's GitHub repository](https://github.com/polar-bear-org/claude-skills/tree/main/packs/product-designers-pack).

Methods referenced: [Design Council Double Diamond](https://www.designcouncil.org.uk/our-resources/the-double-diamond/), [Nielsen Norman Group usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/), [Google HEART framework](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/), [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Claude Skills help](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [Claude Code plugins](https://code.claude.com/docs/en/plugins/install).

Not affiliated with Anthropic or 90n. The fictional examples are not portfolio or client results.
'''
(root/'README.md').write_text(readme)
(root/'website/downloads/README.md').write_text(readme)
with zipfile.ZipFile(root/'website/downloads/st-design-toolkit.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('st-design-toolkit/README.md',readme)
    for r in rows:
        z.writestr('st-design-toolkit/skills/'+r['name']+'/SKILL.md',r['markdown'])
        z.write(downloads/(r['name']+'.zip'),'st-design-toolkit/install/'+r['name']+'.zip')
print(len(rows),'skills,',len(list(downloads.glob('*.zip'))),'archives')
