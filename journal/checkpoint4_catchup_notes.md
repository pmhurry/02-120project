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
- The 3:07 [demonstration draft](https://github.com/pmhurry/02-120project/blob/b1d7d73/results/checkpoint4_demo.mp4) uses synthesized
  narration with a [written transcript](../DEMO_NARRATION.md). Its audio and
  video tracks decoded, and the local app served the MP4 with byte-range
  support. The README and project guide link to the video.

The [submission inventory](../SUBMISSION.md) and journal links were checked.
The official Canvas entry point required a CMU sign-in. Confirming the course
instructions and accepted video host, including any student-narration
requirement, remains pending.

## November 28 · Vercel publication

The public [project guide](https://spatial-target-evidence.vercel.app/?view=guide#checkpoint-four)
now embeds the video and links the full evidence report and narration. The
production bundle excludes offline-only external snapshots. The runtime tissue
summary, ranking, and reviewed maps still ship with the app. A clean frontend
build and all 30 Python tests passed. Unauthenticated requests verified the
report, narration, video byte ranges, existing prediction and evidence
downloads, and a reviewed expression map. A fresh Chrome session rendered the
guide and its video and document links.

## November 28 · Animated home page

The [site root](https://spatial-target-evidence.vercel.app/) now shows a landing
page with a looping scan over the 48-hour mouse 4 tissue annotations. Visitors
can pause the animation, and reduced-motion preferences disable the scan and
page transitions. The explorer has its own link, and the former preview URL
redirects there.

The frontend built successfully and all 30 unit tests passed. Chrome verified
that the plot renders real data, the loop pauses and resumes, reduced motion is
respected, the mobile layout fits, and the explorer, guide, and predictions still
load. The checks passed locally and on the production Vercel alias.

## November 28 · Schedule check

The checkpoint plan has no essential work scheduled for November 28. All 30
Python tests passed on a fresh run. The frontend build could not be repeated in
this session because npm was unavailable. Final review remains scheduled for
November 30, and course-specific submission verification is still pending.
