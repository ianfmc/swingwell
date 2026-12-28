# SWINGWELL implementation and operating workflow

Goal: handicap index 13.0 by June 30, 2027, starting from 19.9. Success is strokes saved. Routine planning should take place in ChatGPT; the dashboard only displays the result.

## Approved three-view responsibility boundary — December 28, 2026

- Harada = strategy: approved objectives, priorities, dated practice and outdoor-round evidence by commitment, hypotheses and weekly cross-evidence review.
- Flight Plan = practice execution: approved/provisional schedule, completed/adapted practice cards, latest recorded practice summary and expandable measurements/charts, hypotheses, archived practice context and diary links. Simulator and indoor competition are specialized practice; clearly label them as such. Upcoming outdoor rounds may provide planning context, not practice cards; actual outdoor scorecards stay out of Flight Plan.
- Performance = outdoor outcomes: verified handicap and planning reference path, outdoor rounds/scorecards, scoring, GIR, fairways, penalties/putting, round frequency, and the explicitly labeled practice-to-round activity ratio. Never display practice measurements, simulator scores, drills, or mixed weekly review in Performance. A round plus practice diary contributes only its outdoor-round portion here.
- Preserve canonical diaries and data. The `latest_session` pointer in `commitment-evidence.json` is the latest **practice** (including specialized indoor practice); do not overwrite with an outdoor round. The Flight Plan renderer consumes it; round facts are separately available in Harada. Weekly mixed evidence remains in Harada with a review link from Flight Plan.
- After any practice update, inspect Flight Plan summary/expanded chart, diary link, Harada commitment evidence, and verify that Performance has no practice observations and its official series are unchanged (except the derived activity ratio). After an outdoor round, verify Performance and Harada while leaving the latest-practice display and plan unchanged. Preserve earlier evidence and archived notes; these boundaries supersede historical implementation descriptions below.

## Standing weekly planning policy — approved December 22, 2026

The canonical 8 × 8 Harada commitments remain unchanged. The operating cadence lives under Practice Discipline: PD-01 (realistic Flight Plan), PD-04 (balance technical practice and on-course transfer), PD-07 (Sunday Plan), and PD-08 (monthly alignment). The machine-readable policy and approved index references are in `Dashboard/data/planning-policy.json`.

- Protect one outdoor short-game practice every week. If time is limited, consolidate or drop another practice first; respect family, travel, weather and readiness. No catch-up quota.
- From January 2027, aim for four full outdoor 18-hole rounds per month (three planning minimum, five stretch) and about 12 deliberate practice sessions. Normally one round replaces one practice in the four-activity weekly capacity. Partial rounds and simulator play are valuable but do not fulfill the full-round target. Do not add round schedules or scorecards as Flight Plan practice cards.
- Saturday Review: use the latest round evidence to identify transferable skills, note enjoyment and committed execution, and identify what to preserve or refine. Update Flight Plan for actual practice measurements; update Performance only for outdoor round/index evidence and activity cadence. Sunday Plan: check the month's round opportunities and protect the short-game session; allocate remaining practice to the highest-value priorities and capacity. Monthly Matrix Update: assess round frequency, practice mix and verified index, then adjust the cadence if warranted. Review the target rather than making up a missed quota.
- Performance displays observed index history separately from the planning reference path: verified 17.2 on December 3, then January 16.5, February 15.8, March 15.1, April 14.4, May 13.7, June 13.0. The future points are planning references, not predictions, GHIN observations or on-course obligations. Record actual outdoor full rounds using the existing post-round workflow; derive monthly counts from `round-metrics.json` without a second manual log.
- For family or travel weeks, choose fewer high-quality activities rather than forcing volume. Rounds are for enjoyment, learning and committed decisions, not daily tests of the index objective. Do not allow a planning milestone to become a swing thought.

## Approved strategy and provisional execution

The supplied Harada v1.0 commitment wording remains authoritative. `Dashboard/data/harada.json` is now version 1.3 with Ian’s approved priorities and MG-02 arrival routine; the original `Plan/SWINGWELL-Harada-v1.0.md` remains unchanged. [The v1.1 priority decision](SWINGWELL-Harada-v1.1.md) records the initial assignments; [the v1.2 addition](SWINGWELL-Harada-v1.2.md) records MG-02 and its two-minute routine. [The v1.3 decision](SWINGWELL-Harada-v1.3.md) adds explicit pillar focus levels and separates selection from attention. All eight pillars, 64 commitment IDs and exact commitment wording are retained. The UI maps the supplied array order to row-major positions 0–8, excluding center 4; it does not alter canonical data. Optional explicit `position` values can override presentation order in a future approved version.

The latest verified handicap is 17.9 on November 1, 2026, sourced to the user-supplied GHIN screenshot as recorded in the approved handoff. Harada progress is 2.0 of the required 6.9 index points (29%). Performance displays the same verified observation separately from the unchanged historical charts and 19.5 June 27 observation. No membership number or screenshot is added.

`weekly-plan.json` retains all handoff content except its compatible matrix-version reference (now 1.3) and the approved MG-02 warm-up/criterion addition: November 23–29, four sessions of 55, 50, 55 and 50 minutes. Its status remains `proposed_pending_sunday_review`; the view and every copied session say provisional. This is not evidence that either review ceremony has occurred. Four sessions are a flexible planning baseline; a round can replace a session.

The initial v1.0 handoff had no priorities or commitment-specific evidence. Subsequent approved updates added the November 22 evidence and the v1.1 priorities: four active, six development, five maintenance and 49 unassigned after the approved MG-02 addition. Priority colors express attention, not performance grades or proficiency. Synthetic prototype measurements and hypotheses have been removed. Commitments without supplied evidence display “Baseline needed,” the approved pillar guidance, and linked provisional practice actions when available. Benchmarks remain goals rather than measured results.

## Three views

`Dashboard/index.html` opens Harada by default. Hash navigation switches Harada, Flight Plan and Performance without a page reload. Pillar and commitment details remain within Harada. The full matrix has nine 3×3 blocks; positions are row-major 0–8, with 4 reserved for the central cell. The objective and eight pillars occupy the central block. Outer blocks repeat a pillar in the center and its eight commitments around it.

`Dashboard/diary.html` remains the searchable archive destination from Flight Plan and Performance. Existing charts, diary files, media, templates and performance JSON are preserved; practice charts and archived practice guidance are now on Flight Plan. Historical guidance is clearly dated, rather than promoted to a current plan.

## Three data files

| File | Update when | Contents |
| --- | --- | --- |
| `Dashboard/data/harada.json` | Monthly Matrix Update — Align; only if evidence warrants a change | Approved objective and verification, matrix_version, approved_on, pillars, outcomes, performance_guidance, exact commitments and IDs; optional positions/priorities |
| `Dashboard/data/commitment-evidence.json` | Meaningful new evidence is recorded | Matrix version; commitment-keyed facts, metrics, objectives, hypotheses, actions, dates, shots and references |
| `Dashboard/data/weekly-plan.json` | Sunday Plan — Prepare | Week start/end, provisional or confirmed status, note, matrix version and four complete sessions; optional timezone (defaults to America/Los_Angeles) |

Keep IDs stable when editing wording. If the meaning of a commitment changes, assign a new ID; do not attach the old commitment's evidence to a different concept. On a matrix version change, explicitly review and align evidence and plan versions. Git history preserves prior versions.

Optional commitment `priority` values are `active`, `development` or `maintenance`; absence means unassigned, not poor performance. Assign priorities only through a confirmed strategic decision. Approved matrix fields use `matrix_version`, `approved_on`, pillar `name`, commitment `text` and stable `id`; the renderer adapts these fields without rewriting their source. Keep the human-readable companion aligned when approved strategy changes.

Evidence fields are optional. Use `facts` as dated objects with `text` and `date`; `hypotheses` as separate dated objects; `metrics` as `{label, value, unit, date}`; `shots` as `{status, unit, carry: [numbers]}`; `performance_objectives` as text strings; `next_action` as text; and `references` as `{label, path}`. Link source diaries using paths relative to Dashboard, e.g. `../Diary Entries/...`. Reuse the existing performance JSON for aggregate history; avoid copying those series into commitment evidence. Carry range is max minus min, not lateral dispersion or standard deviation. Empty evidence displays an honest empty state.

Each weekly session contains `id`, `title`, `duration_minutes`, `purpose`, `commitment_ids`, `blocks` (`name`, `minutes`, `instructions`), `success_criteria`, and optional `process_commitment` and `stop_rule`. Block minutes must total the session duration. Four sessions are required. Invalid references or a mismatched matrix version prevent an apparently valid plan from displaying.

## Operating ceremonies

These ceremonies are the operating model, not application features. ChatGPT reasons and prepares the outputs; GitHub stores the evidence, plans and decisions. Keep exactly three application views: Harada, Flight Plan and Performance. No scheduler, reminders, extra tracking system or automation framework is introduced.

| Ceremony | Inputs and decisions | Persisted outputs |
| --- | --- | --- |
| **Saturday Review — Learn** | Previous week's practice diaries, rounds, performance observations and active Harada commitments. Identify what improved, what remains inconsistent, and what matters most next. Separate measured facts from hypotheses and preserve uncertainty. | A dated weekly review; warranted updates to `commitment-evidence.json`; recommended priorities for the following week. |
| **Sunday Plan — Prepare** | Saturday's review, recommended priorities, current commitments and available practice time. Construct four practice sessions with purpose, instructions, timed blocks and measurable success criteria. | Updated `weekly-plan.json`, four complete Apple Notes-ready sessions, and the coming week's published Flight Plan once publishing is approved. |
| **Monthly Matrix Update — Align** | Progress toward 13.0 by June 30, 2027 and evidence across all eight pillars. Assess whether commitments, priorities and performance objectives still fit. | A brief strategic decision record; a new matrix version only if commitments, priorities or strategic objectives change; corresponding evidence/objective updates where warranted. Record a no-change decision without inventing a new matrix version. |

Saturday reviews evidence; Sunday plans execution; the monthly ceremony reviews strategy. Weekly findings can recommend a strategic change, but do not silently rewrite the canonical matrix. An ordinary weekly plan references existing commitments without altering their strategic definitions or matrix priorities.

### Persistence with existing folders

Add review records to the existing `Monthly Summaries/` folder as they actually occur:

- `YYYY-MM-DD - SWINGWELL Weekly Review.md` for Saturday's review.
- `YYYY-MM-DD - SWINGWELL Matrix Review.md` for the monthly strategic decision record.

This is additive; older monthly compilations stay untouched. Do not create backdated reviews merely to populate a link. A weekly record needs only: period reviewed, source diary links, active commitments, what improved, what remains inconsistent, evidence changes, recommended next-week priorities and open questions. A monthly record needs: objective progress, a brief assessment of all eight pillars, decision and supporting evidence, any priority/objective changes, and old/new matrix versions (or “unchanged”). Git commits preserve the versions and rationale.

### Minimal provenance in JSON

- `weekly-plan.json`: `prepared_on` dates the Sunday preparation; optional `review_ref` links to its Saturday review. Week dates identify execution, not the review date. In the UI a supplied review link appears within Flight Plan.
- `commitment-evidence.json`: optional `review_ref` identifies the review associated with an evidence update. Individual observations retain their actual observation dates and diary references; review date does not replace observation date.
- `harada.json`: `review_cadence` identifies the monthly strategic review; optional `review_ref` points to the latest strategic decision record. Keep stable IDs and increment `matrix_version` for substantive matrix changes. A no-change review can update the review metadata without changing matrix version.
- Review paths are relative to Dashboard, e.g. `../Monthly Summaries/YYYY-MM-DD - SWINGWELL Weekly Review.md`. Null means no record has been supplied. No fabricated review records have been added.

### Low-effort maintenance

1. Saturday: ask ChatGPT to review the week's existing evidence and prepare the dated review, evidence updates and recommendations together.
2. Sunday: use that review to prepare four sessions. Keep `status` as `proposed_pending_sunday_review` until Ian confirms the plan; then set it to `confirmed` and optionally record `confirmed_on`. Routine plan updates change only `weekly-plan.json`; complete Apple Notes text is rendered from it automatically.
3. Monthly: review the matrix and record the decision. Change strategy only when evidence justifies it; reconcile the evidence and plan version references when it changes.
4. Check dates, commitment links and timings; commit the small set of changed data/review files to GitHub. After initial publication is approved and Pages configured, use the approved publishing path to make Sunday's Flight Plan available. Until then, review it on the feature branch; do not merge or publish without approval.

There is no completion checklist or browser storage. Completed work remains in the existing Markdown diaries. Plans show upcoming, current or past status using the configured timezone (`America/Los_Angeles`). The page does not automatically generate a new plan.

Copy to Clipboard writes all session instructions as plain text: provisional/confirmed status, expired-plan warning when applicable, plan note, dates, duration, purpose, linked commitment IDs and exact text, every block, success criteria, process commitment, stop rule and diary reminder. On denied or unavailable clipboard access, a labeled read-only text area exposes and selects the complete text for manual copying. No Apple Notes account connection is required.

## Validation and review

- Check desktop and phone widths, all 81 cells, pillar/commitment selection and keyboard Enter/Tab operation.
- Check every session's clipboard text against its full practice instructions, plus the fallback with clipboard permission denied.
- Check an expired plan and invalid commitment reference; neither should silently display as a valid current plan.
- Check both existing SVG charts, the diary search and a diary link.
- Confirm the provisional week, any desired priority assignments, and publication visibility before deployment. The canonical matrix is already approved; unavailable evidence stays empty.

## Deferred discrepancies

No historical data cleanup was performed. Known items for targeted review if they affect a selected current indicator:

- June 27 appears in performance/index history but not `round-metrics.json`.
- Practice/round totals drift from diary metadata. April 25 has two descriptions of the same session; duplicate detection checks the title, which omits the filename's duplicate marker. Some session types are blank or combined.
- Older diary KPI frontmatter is often empty despite narrative statistics.
- The former overview's June 21 latest-round label is now explicitly a historical 18-hole snapshot. Static session cards, split tables and archived priorities remain historical; routine flight-plan edits do not touch them.
- Identical extracted CSV datasets exist across workbook versions; some exports retain spreadsheet formulas.
- Older yardages and the December 2026 target remain historical records. The active objective comes from `harada.json`.
- Originals mentioned in the migration report and July–November records are absent from the inspected GitHub branch; local-only completeness is unverified.
- Existing combined-chart points snap to index checkpoints. This behavior is preserved, with its existing explanatory label.

## GitHub Pages publishing

Publication was approved on November 22, 2026. Use GitHub Settings → Pages → Deploy from a branch → `main` → `/ (root)`. The root `index.html` opens `Dashboard/`, whose default view is Harada. The `.nojekyll` marker serves the existing static files directly, including Markdown diaries, without a Jekyll build or custom workflow. Keep the repository-relative layout: `Dashboard/`, `Diary Entries/` and `Media/` stay siblings. Existing S3 publishing is not invoked.

Once enabled, approved changes merged into `main` automatically trigger GitHub's built-in Pages deployment. Weekly updates change `Dashboard/data/weekly-plan.json`; evidence and diary updates use their existing files. Review on a feature branch, validate data and links, then merge the approved update. No HTML editing, custom build, scheduling framework or manual re-upload is needed. Publishing a provisional plan does not confirm it; its status remains provisional until Ian confirms it.

The repository and Pages site are public. Diary links expose the committed records; do not add sensitive identifiers or private material to a branch under the assumption that an unmerged branch is private. The approved November 22 diary and evidence are included. The local Mac folder is not automatically synchronized by this workflow.

## Validation — approved v1.0

Check the approved JSON and Markdown against the supplied handoff byte-for-byte; verify 64 unique commitment IDs, eight pillars with eight commitments each, all session references and timing totals. Check all 81 rendered cells and exact commitment wording, the verified handicap date and 29% progress, provisional status in the view and all four complete clipboard outputs, denied-clipboard manual selection, expired plans, missing evidence, keyboard navigation, phone widths, historical charts and searchable diary access.

Browser checks use Chrome at phone CSS widths, not a physical iPhone/Safari or the Apple Notes app. Actual device paste remains a user acceptance check. GitHub Pages is intended but has not been configured or published; merge and publication require approval.

### Verified November 22, 2026

Passed source byte comparisons, 8×8 unique IDs, session links and timing totals, JavaScript syntax and whitespace checks. Browser validation passed three-view navigation, 81 cells, keyboard commitment activation, verified 17.9 / November 1 / 29% display, empty and unavailable evidence handling, four complete plain-text clipboard copies (2,041 / 2,035 / 2,129 / 2,447 characters), provisional labels, denied-clipboard selection fallback, expired-plan display and copied warning, and invalid commitment-link rejection. No application console errors were observed; the browser extension emitted unrelated metadata errors.

Responsive checks passed 390px and 320px iframe widths (375px and 305px content widths with the browser scrollbar), including expanded matrix containment and keyboard access to the last commitment. Both historical SVG charts rendered; the archive displayed 51 records and filtered by date. All 51 archive file targets exist locally. The cloud browser blocked the Markdown download action, so an actual diary download was not verified there. Physical iPhone/Safari and Apple Notes paste remain user acceptance checks.

Visibility review: the existing GitHub repository is public. This change adds approved strategy, the provisional plan and the human-readable matrix; it adds no GHIN membership number, screenshot or new historical diary. Public Pages publication and its file selection still require Ian's approval. The current branch is for review; no merge or deployment is authorized by this validation.

## First evidence integration — November 22, 2026

The completed November 22 diary is saved under `Diary Entries/2026/2026-11/` using its supplied filename. Its Markdown body is unchanged from the available source copy. Small frontmatter fields support the existing archive generator: date, title, Practice, Full Swing, and the last reported mental state YELLOW (with the GREEN-to-YELLOW sequence explicitly noted). This records practice, not an outdoor round. The existing archive index gains one entry; historical performance series and the unresolved practice/round ratio remain untouched.

Three shared `observations` in `commitment-evidence.json` hold the dated 6i, 4H and 3W Full Swing baselines. Commitment entries use `observation_ids` to reference those observations without duplicating the measurements. Each observation includes source, sample limitations, simulator-reported averages and a readable carry subset. The renderer shows the subset separately; it never uses the seven readable shots to replace a simulator average. The estimated eighth 6i shot remains in the diary as a reconstruction, excluded from measured-shot charts. Exact lateral deviations and unconfirmed sample sizes remain missing. Repeated 188.0 entries visible in the 3W shot history are retained; the separate selected-shot screen is not counted again.

The `latest_session` summary in that evidence file originally linked Performance to the diary and relevant commitments; as of December 28 it links Flight Plan instead. Completed-session facts, self-reported mental observations, coaching hypotheses and proposed next actions are distinguished. Other commitments retain their empty state. The canonical matrix and next week's provisional plan are unchanged; no ceremony completion is implied. Routine evidence/plan updates need structured data changes only, not HTML edits.

The available source was the same-named diary created in the practice conversation. The supplied Mac path could not be accessed, so equality with any subsequent local edits is unverified. No raw screenshots or GHIN identifiers were added.

Integration validation passed: diary body matches the available source exactly; all 15 commitment IDs and shared observation references resolve; all 21 readable carries and simulator means agree with the diary; all diary links target existing files; the previous 51 archive entries remain unchanged. The archive generator reads the added frontmatter without changes. Browser checks passed the 6i/4H/3W evidence tables, partial-shot charts, self-reported Mental Game evidence, keyboard links from Performance, both historical charts, 390/320px phone wrappers without page overflow, and the 52-entry archive with November 22 search. Canonical matrix, provisional weekly plan and historical performance JSON remain byte-for-byte unchanged from the previous branch commit. Apple Notes copy logic was not changed and retains the earlier validation.

## Performance coverage and readable diaries — November 22, 2026

Work is on `fix/performance-coverage-diary-reader`; merge and Pages publication require approval. This section supersedes earlier validation notes that described Pages as unpublished or diary links as raw Markdown destinations. The existing main branch is already published, and this branch does not change its Pages configuration.

### Reconciled evidence

`Dashboard/data/index-history.json` adds GHIN checkpoints from the supplied handicap-history screenshot: June 28 (19.5), September 7 (19.2), September 21 (18.3), September 28 (18.2), November 1 (17.9). Each has an observation date and source. The original history and its historical December 2026 target remain intact; that target is excluded from current charts. The active objective remains the unchanged approved Harada v1.0 objective: 13.0 by June 30, 2027.

`Dashboard/data/performance-history.json` adds four rounds from GHIN, with Golfshot supporting statistics in each row's `scorecard`. Ian confirmed GHIN precedence for date and posted score. The September Players record therefore uses September 20 / 58 as posted, while retaining Golfshot's September 19 / 57 as source evidence. Golfshot records holes 1–12 and 18. Ian also explicitly instructed use of its marked greens: 12 of 13, displayed as 92% GIR. That confirmed value is included in the trend; conflicting hole-score/putt details are documented rather than silently used to recalculate GIR. Other new fairway/GIR observations retain Golfshot's displayed percentages. Dashes remain null/unrecorded, not zero. Nine-, ten- and thirteen-hole rounds remain partial rounds; no 18-hole conversion or aggregate scoring average is introduced.

The screenshots are not uploaded to the repository. Structured observations identify their source filenames and the date supplied, without copying browser chrome, account URLs or unrelated personal information. These additions are a partial history, not proof that every July–November round has been supplied.

`assets/performance-data.js` joins the dated historical observations and the matrix's verified checkpoint at display time, deduplicating dates and selecting the latest dated record. Both Harada and Performance use this function; newer history entries can supersede the original matrix checkpoint without changing strategic commitments. A same-date verified matrix checkpoint takes precedence over an older history row. No interpolation fills missing dates. The two existing charts now appear before the June snapshot. The coverage panel and recent-round table are generated from JSON and explicitly request missing records through SWINGWELL ChatGPT. Simulator practice remains separate from outdoor rounds.

During a Saturday evidence review, ChatGPT reconciles supplied records into these existing JSON files, retaining sources, observation dates and any confirmed precedence decisions. No manual HTML editing or new tracking system is required. Weekly plans remain Sunday work; monthly matrix reviews remain strategic work.

### Diary reading

`Dashboard/diary.html?entry=<repository-relative diary path>` renders the existing Markdown file as a readable page. Archive search, historical dashboard cards and Harada evidence links open this reader. The archive is still an archive destination, not a fourth application view. A Markdown source link remains available, and relative media links resolve from the diary's original location. Adding a diary still uses the existing Markdown-and-index workflow; no matching HTML file is created.

The reader hides YAML frontmatter, formats headings, lists, tables and emphasis, and converts legacy literal bullets and standalone PRE/DURING/POST labels for display only. On phones, tables scroll inside their containers rather than widening the page. Missing entries/files provide an explanatory message and archive navigation.

The only added third-party asset is a pinned local copy of Marked 18.2.1 (`assets/vendor/marked.umd.js`, MIT license alongside it), sourced from the official npm `marked` package. It supplies Markdown tokens; `assets/diary.js` constructs a fixed set of DOM elements using textContent. It never inserts Markdown-generated HTML. Raw HTML remains inert text, executable/data URLs are rejected, external images are not loaded, and only indexed diary paths can be requested. There is no CDN, package install, build step or runtime service required by the site. See https://marked.js.org/using_pro for the token interface.

### Validation for this branch

Passed: 16 dated index observations without duplicate November 1 values; latest-index precedence and missing-source fallback; all historical history rows preserved; four scorecards reconciled to the supplied screenshots and Ian's source decisions. All 52 diary paths exist and parse. Approved Harada, commitment evidence, provisional plan, diary index and every Markdown diary remain byte-for-byte unchanged.

Browser checks passed: current 17.9 / November 1 appears in Performance and both charts render; recent-round table shows the confirmed 92% Players GIR; January's migrated diary and November's table-rich diary render; archive date search works; metadata is hidden; raw HTML and executable URLs remain inert; external images are not loaded; unknown entry paths and missing source files show helpful messages. The diary reader fits 390px and 320px phone wrappers without page overflow. Flight Plan still displays its four provisional sessions; copying code and data are unchanged from the earlier complete clipboard validation. Physical iPhone/Safari and actual Apple Notes paste remain device acceptance checks. No merge or publication has occurred for this branch.

## Initial priority assignment — Harada v1.1

Ian approved the initial attention priorities on November 22, 2026; [the decision record](SWINGWELL-Harada-v1.1.md) lists the exact IDs, rationale and next Saturday review. Four commitments are active, five development, five maintenance and 50 unassigned. The colors already supported by the dashboard now appear on commitment badges and full-matrix cells; the nine-cell overview continues to represent pillars rather than assigning one priority to an entire pillar.

Validation passed: all 64 IDs and exact commitments, pillar outcomes/guidance and the objective match v1.0; evidence and plan change only their matrix-version reference; all session IDs and timing totals remain valid. Browser checks confirmed 81 cells with the expected 4/5/5/50 counts, colored labels, AP-01 evidence loading and all four sessions still labeled provisional. No application logic, chart data, historical diary or v1.0 companion was changed. This branch requires merge approval before publication.

## MG-02 arrival routine — Harada v1.2

Ian approved MG-02 as Development and the two-minute arrival routine, then authorized merge and publication. See [the v1.2 decision record](SWINGWELL-Harada-v1.2.md). The existing warm-up budgets absorb the routine; all four session lengths stay unchanged. Structured plan instructions supply the full routine to the page and clipboard automatically. The MG-02 detail pane shows an approved next action, not a completed-session observation. The overall weekly plan remains provisional.

Validation for v1.2: exact MG-02 wording and the other 63 commitments preserved; priority counts 4/6/5/49; original measured evidence and every practice block after warm-up unchanged. All session durations and IDs resolve. Browser validation confirmed Development in the MG-02 pane, full next-action instructions and four provisional linked sessions. All four clipboard outputs included the full 30/60/30-second routine, original practice instructions and provisional status (2,702 / 2,696 / 2,790 / 3,108 characters). Physical Apple Notes paste was not exercised; plain-text clipboard content was verified. No application code, diary, performance chart or historical source was changed.

## Pillar focus overview — Harada v1.3

Each pillar has a `focus` field in `harada.json`: active, development, maintenance or future. The eight approved assignments are recorded in [v1.3](SWINGWELL-Harada-v1.3.md). This is a separate level of planning from each commitment's existing `priority`. Neither is calculated from recent results, plan mentions or a selected tile. No commitment is automatically promoted, demoted or marked Future.

The overview uses a plain focus label and restrained bottom edge for each pillar. A dark inset outline indicates selection; the keyboard focus ring remains separate. The same labels appear in the complete 81-cell matrix and pillar detail. Definitions sit behind an optional disclosure, and commitment color badges remain in details and the expanded matrix.

Saturday's review checks whether attention still fits the evidence and recommends changes. Sunday's plan allocates sessions to the agreed priorities. The monthly review considers strategic changes; an explicitly approved adjustment can be recorded between monthly reviews. Persist any approved focus change in JSON and a versioned decision record, updating evidence/plan matrix-version references together. No HTML editing is needed. Planned sessions and observed evidence remain visible in each commitment's existing detail pane.

The v1.3 update preserves all 64 exact commitments and priorities, measured evidence, historical records and session instructions. The weekly plan remains provisional. Merge and publication require Ian's approval.

Validation for v1.3: all 64 commitment objects and pillar guidance match v1.2; evidence and plan differ only by their matrix-version reference. JavaScript syntax and whitespace checks passed. Browser checks passed desktop rendering, Enter-key pillar selection, distinct selection styling, 81 cells, AP-02 evidence drill-down and four provisional sessions. At 390px and 320px wrapper widths (375px and 305px content areas), the overview fits without page overflow; focus words remain intact. The expanded matrix scrolls inside its container. Clipboard logic and session instructions are unchanged from the v1.2 clipboard validation; physical iPhone/Safari and Apple Notes were not retested.
