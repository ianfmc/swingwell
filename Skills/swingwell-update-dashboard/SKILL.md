---
name: swingwell-update-dashboard
description: Refresh the SWINGWELL static dashboard from canonical diary entries and data files. Use when the user asks to update, refresh, rebuild, or show the dashboard after new diary entries, practice sessions, rounds, handicap index changes, front/back splits, KPI corrections, or chart/table changes.
---

# SWINGWELL Update Dashboard

## Workflow

1. Read the latest `ianfmc/swingwell` repository using a verified checkout or connected GitHub tools; do not assume a local path.
2. Refresh derived diary data with:
   `python3 Skills/swingwell-update-dashboard/scripts/refresh_diary_index.py`
3. Update dashboard source files as needed:
   - `Dashboard/index.html`
   - `Dashboard/assets/harada.js`
   - `Dashboard/assets/swingwell.css`
   - `Dashboard/data/*.json`
4. Preserve existing dashboard design language unless the user asks for a redesign.
5. Use `apply_patch` for dashboard edits.
6. Verify JSON files with `python3 -m json.tool`.
7. Inspect the authorized live dashboard at `https://ianfmc.github.io/swingwell/Dashboard/` and verify affected views after deployment. A commit alone is not live verification.

## Dashboard conventions

- Static dashboard root: `Dashboard/`.
- Dashboard data lives under `Dashboard/data/`.
- Diary archive list is `Dashboard/data/diary-index.json`.
- Practice/round ratio is `Dashboard/data/practice-round-metrics.json`.
- Current index is kept in `Dashboard/data/index-history.json`.
- Round performance series is `Dashboard/data/performance-history.json`.
- Harada holds strategy, dated evidence by commitment, and the cross-evidence weekly review.
- Flight Plan holds planned and completed practices, latest practice metrics/charts from `commitment-evidence.json` (`latest_session`), archived practice context, and diary links. Simulator and indoor competition are specialized practice; label them accordingly.
- Performance holds outdoor rounds, verified handicap, round frequency, and the labeled practice-to-round activity ratio only. Never put practice measurements, drills, simulated results or mixed reviews there. Mixed round/practice diaries contribute outdoor-round facts only to Performance. Do not copy practice evidence into the outdoor series.
- Do not overwrite the latest-practice pointer when recording an outdoor round. Preserve historical practice evidence in Flight Plan/Harada.
- Keep chart cache-buster query strings current when changing JSON consumed by the page.

## Counting rules

- Count `Practice`, `Lesson`, and practice-combo sessions as practice unless clearly excluded.
- Count full 18-hole rounds and recorded 9-hole rounds as rounds when they are present in the diary index / round metrics.
- Keep `excluded_count` for known drafts, duplicates, or non-session items.
- Display practice ratio as practices per round with one decimal.

## Validation

- Verify the new diary entries appear in `Dashboard/data/diary-index.json`.
- Verify `Dashboard/data/practice-round-metrics.json` parses and the ratio is correct.
- Verify Flight Plan's latest practice heading and expanded chart, completed card and diary link, relevant dated Harada evidence, and that Performance shows only outdoor outcomes and cadence. After a round, confirm latest-practice pointer is unchanged.
