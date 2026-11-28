# November 27 · Checkpoint 4 catch-up

The November 22–25 checklist was reviewed during the November 27 session.
The [evidence report](../FINAL_EVIDENCE.md) records the three compound cases,
a lower-ranked illustration, ranking sensitivity, and a staged follow-up for
LGALS3 and TD139. The frozen assay model beat the mean baseline on its held-out
scaffolds. Its single-assay coverage and the missing pre-test screening
threshold and library support leaving virtual screening unperformed.

## Verification

- An isolated checkout rebuilt the target and tissue tables, full spatial
  tables, and ranking from the archived input snapshots. The spatial checksum
  manifest now skips directories, including the packaged reviewed maps.
  Checked CSV and decompressed gzip contents agreed with the repository.
  All 18 expression maps were repackaged against the rebuilt ranking and
  matched the checked-in map contents.
- Clean pinned Python dependencies installed and all 30 unit tests passed.
  The locked React dependencies installed and the production build succeeded.
- Re-evaluation of the frozen model reproduced the saved JSON, predictions
  CSV, and SVG byte for byte. The deployed ranking and compound downloads and
  held-out JSON and CSV matched local HTTP responses.
- The 3:07 [demonstration](../results/checkpoint4_demo.mp4) uses synthesized
  narration with a [written transcript](../DEMO_NARRATION.md). Its audio and
  video tracks decoded, and the local app served the MP4 with byte-range
  support. The README and project guide link to the video.

The [submission inventory](../SUBMISSION.md) and journal links were checked.
The official Canvas entry point required a CMU sign-in. Confirming the course
instructions and accepted video host, including any student-narration
requirement, remains pending.
