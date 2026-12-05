# Repository guidance

This repository contains the public UX Critique skill, its local knowledge base, generated viewer, and dependency-free validation tools.

## Path contracts

- KB entries: `skills/ux-critique/kb/{category}/UX-NNN-slug.md`
- Taxonomy: `skills/ux-critique/kb/_taxonomy/*.json`
- Skill runtime: `skills/ux-critique/`, self-contained so `npx skills add thecsiz/ux-critique` installs the full skill and KB. It carries copies of `LICENSE`, `LICENSE-MIT`, `LICENSE-CC-BY-4.0` and `THIRD_PARTY_NOTICES.md`; keep them identical to the root files.
- Retrieval facets: `skills/ux-critique/facets/{category}.json` plus `index.json` (generated; do not hand-edit)
- Viewer: `viewer.html` at the repository root
- Tooling: `_tools/*.js`, resolving the repository root as the parent of `_tools/`

Do not add private links, company-only product names, employee details, remote telemetry hooks, machine-specific absolute paths, browser captures, or credentials. Local citation coverage may store aggregate `UX-NNN` and category counts only; never include reviewed design content.

## Licensing

- MIT applies to the skill runtime, workflow references, scripts, agent metadata, eval harness, `_tools/`, `skills/ux-critique/kb/_taxonomy/build-migration.js`, and viewer software.
- CC BY 4.0 applies to KB Markdown and taxonomy data, repository documentation, generated facets and ID metadata, and embedded KB content in `viewer.html`.
- `LICENSE` is the scope authority; `LICENSE-MIT` and `LICENSE-CC-BY-4.0` contain the full terms.
- Do not move or generate content across these boundaries without updating the scope notice.

## Validation

Run before proposing a release:

```bash
python3 /path/to/skill-creator/scripts/quick_validate.py skills/ux-critique
node _tools/validate.js
node _tools/validate-shortlist.js
node _tools/build-kb-ids.js --check
node _tools/build-kb-facets.js --check
node _tools/build-lean-cards.js --check
node _tools/eval-run.js --check
node _tools/retrieval-eval.js --check
node _tools/check-license-copies.js
```

After editing a KB body, regenerate the facets and `viewer.html`. After editing `figma-cards.js`, regenerate `figma-cards.lean.js`.
