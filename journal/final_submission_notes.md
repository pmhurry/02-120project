# December 1 final submission audit

The supplied Fall 2026 project description requires the final web app, code,
and video by 11:59 p.m. Eastern on December 1. Demo day and the fourth journal
checkpoint are also December 1. The closed in-class assessment is December 3.
See the [submission inventory](../SUBMISSION.md) and [checklist](../CHECKPOINT_4.md).

- A fresh Chrome profile rendered the production guide and video element.
  Public HTTP downloads for the report, narration, video draft, ranking,
  compound table, and held-out data matched the local report build or export.
- The locked frontend build, all 30 Python unit tests, and the app integration
  checks passed. The 48 held-out entries displayed from JSON agree with the
  download for compound IDs, measured and predicted activity, similarity,
  and flags. Full frozen-model reproduction was recorded in the earlier
  [build notes](checkpoint4_catchup_notes.md).
- Compound actions, assay units, and evidence labels were reviewed. The
  publisher requests for four citations returned HTTP 403. The same studies
  were identified through [the APAP study](https://pubmed.ncbi.nlm.nih.gov/37102665/),
  [the Gal-3 recovery study](https://pubmed.ncbi.nlm.nih.gov/23175698/),
  [the TD139 species comparison](https://pubmed.ncbi.nlm.nih.gov/34228782/),
  and [the CTSS fibrosis study](https://pubmed.ncbi.nlm.nih.gov/37263311/).
- The installed journal exporter matches the current course copy, and
  the course setup explicitly supports Codex.

The 3:07 video is a draft with synthesized narration. The course requires the
student’s own voice. Canvas instructions and the submission receipt require a
CMU sign-in. The course description includes student participation in demo day,
an earlier proposal and TA check-in, and the December 3 assessment.

## Earlier website demo preview

The silent preview runs at 1.5× the original speed and lasts 2:05. The MP4
contained one video stream and no audio. The website and README subsequently
switched to the student's Vimeo recording.

## Final requirements recheck

The Fall 2026 project description and journal setup instructions were reviewed
against the repository. The public app, GitHub repository, and final evidence
report returned HTTP 200 without authentication. The frontend built and all 30
Python tests passed. The GitHub README and deployed guide were checked for the
same Vimeo link. Vimeo playback, narration, and duration remain unverified.
The tracked journal has 19 raw exports, 19 readable exports, and 19 numbered
conversation copies. Historical checkpoint grading, proposal submission or
requested revision, and TA meeting attendance within the specified window
cannot be certified from the repository. TA feedback and follow-up are
documented. Canvas reaches CMU sign-in, so assignment-specific instructions and
the receipt remain unverified. Demo day is ungraded. The closed assessment is
scheduled for December 3.
