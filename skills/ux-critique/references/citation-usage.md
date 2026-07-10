# Citation usage

Record citation frequency after the final render set is reconciled. This identifies entries and categories that remain cold without retaining design content.

## Record once per analytical run

Use the final unique citation IDs only:

```text
node scripts/citation-usage.js --ids UX-101,UX-248
```

If the completed run cites nothing:

```text
node scripts/citation-usage.js --none
```

The default file is `~/.ux-critique/citation-usage.json`. Override it with `UX_CRITIQUE_USAGE_PATH`. Disable recording with `UX_CRITIQUE_DISABLE_USAGE=1`.

Recording is best-effort and must never block or change critique output. Run it once centrally after worker findings are reconciled, never once per worker or renderer.

## Privacy contract

The file contains aggregate counts only:

- Total runs and uncited runs.
- Total citations.
- Counts by `UX-NNN`.
- Counts by category slug.

Never add queries, Brief text, filenames from the reviewed product, Figma keys, screenshots, raw copy, finding prose, support excerpts, personal data, financial values, timestamps, or run identifiers.

## Find cold entries and categories

```text
node scripts/citation-usage.js --report
node scripts/citation-usage.js --report --json
```

The report left-joins usage against all 606 IDs, so never-cited entries and categories remain visible instead of disappearing from the report.
