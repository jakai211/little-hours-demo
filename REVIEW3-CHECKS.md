# Individual Review 3 — December 8, 2026

Added `/projects/linux-help/` and Projects card using the existing multipage shell, styles and navigation. No stylesheet, infrastructure, proxy route, existing project or Steam behavior changed. The case study distinguishes Jakai's actual issue, Sathvik's published static guide and documented observations, and AI-assisted implementation. The separate container prototype remains unhosted.

Local: seven-page link/navigation/asset check, existing Python validator and two Steam tests passed. Browser inspected the new case study at desktop and 390×844; document width 375 pixels, readable text, no document horizontal overflow. Skip link had a visible keyboard outline; Enter navigated to `#main`. Limited assistant QA, not a complete WCAG audit.

Hosted: portfolio returned 200 but still serves the older single-page “Aspiring Deployment Engineer” design. Repository main contains the newer multipage design preserved here. The new group case study is not deployed. No server changes made. Older live homepage fit 390 pixels and its skip link was reachable by keyboard.

Hosted RAG HTML/JS/CSS returned 200. Browser keyboard-submitted exit 127, expanded its matching citation with Shift+Tab/Enter, and observed visible focus. At 390 pixels no document overflow. Unsupported password request abstained. Actual API responses and generation limitations are in the personal RAG's `evidence/review3-hosted.json`.

LinkedIn reached an authentication wall; profile identity/contact success remains unverified. Old live page still contains an explicitly labeled email placeholder. No email invented. Project/evidence HTTP checks are recorded separately after publication.

December 1 evidence retained: [external hosted check](https://github.com/jakai211/is373-devops-knowledge-assistant/actions/runs/46727209181), [container checks](https://github.com/jakai211/is373-devops-knowledge-assistant/actions/runs/46727208416). These do not establish deployment of this case study.

Teammate update retest, December 8: hosted GitHub Pages guide submitted via keyboard Enter. Filesystem question returned df -h ~/Downloads with GNU-DF citation; directory-usage question returned du -sh ~/Downloads with GNU-DU citation; deletion request abstained and cleared previous results. Static branch a74515d: 10/10 phrase cases, 6/10 keyword baseline, 4/4 scope regressions. FastAPI branch 08de15f: 12 pytest tests passed in 13.19s, using the existing local model cache. First attempt failed test setup because the temporary-directory parent did not exist; corrected temporary path passed. This retest is assistant QA, not Jakai peer feedback. Group PRs #3 and #4 remain separate; no teammate files or deployments were modified.

Initial portfolio CI [48152566051](https://github.com/jakai211/little-hours-demo/actions/runs/48152566051) passed source validation, image build and HTTP image checks. Deployment skipped for the PR. Updated HTTP reachability results are in [review3-links.json](review3-links.json); LinkedIn authentication limits remain.
