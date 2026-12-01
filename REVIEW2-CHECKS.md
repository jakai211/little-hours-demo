# Review 2 content changes and checks — November 28, 2026

Targeted the existing design toward Deployment Engineer / DevOps. Added the historical calculator deployment case study, bounded SteamTrophies commit contribution (another class), a separate RAG in-progress project, and employer-source comparisons. Original projects and deployment infrastructure remain intact. No live deployment is claimed.

The existing `scripts/validate.py` passed locally using Python 3.12. Assistant browser checks observed the local page at 1280-pixel and 390-pixel viewports without horizontal overflow; Projects/About navigation and case-study expansion worked. This was not a complete accessibility audit or user/peer review. [GitHub Actions run 46165973701](https://github.com/jakai211/little-hours-demo/actions/runs/46165973701) passed for commit `7ec2790cef290d428e9396ff6230c14a95213eea`: source/configuration validation, actual image build and HTTP image test succeeded. Image publication and deployment were skipped as intended for a pull request. [PR #3](https://github.com/jakai211/little-hours-demo/pull/3) is open, not merged.

Research and claim boundaries are recorded in [PROJECT-SOURCES.md](PROJECT-SOURCES.md). SteamTrophies source was inspected, not executed. Calculator checks are historical November 17 evidence, not new server checks. The contact email remains the existing placeholder; LinkedIn remains available. RAG remains in progress until hosted and actual generation is checked.


## December 1 hosted update

Published https://j5port.duckdns.org/ through its existing Apache mount after saving a rollback copy. Code commit `32415e5`; served SHA-256 `881ef6ddc1a23e7f87e837b0473ae62302ded2296b921a86add2391bb88d01f6` matched the uploaded file. [Actual hosted evidence](https://github.com/jakai211/is373-devops-knowledge-assistant/blob/review2/build/evidence/hosted-check.json) records HTTPS 200, target role and live RAG link. No proxy/container replacement occurred. User reported “it worked”; assistant local hosted browser attempts reset, so no new hosted visual audit is claimed. Earlier no-deployment statements describe November 28. PR remains open; deployment used reviewed branch content directly, not a merge-triggered workflow.
