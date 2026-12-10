# Individual final — December 10, 2026

Submission URL: https://j5port.duckdns.org/final/

The existing homepage design is retained. The final page links to /articles/portfolio/ and /articles/rag/. Articles identify research, decisions, source boundaries, personal contribution, supplied peer feedback, fixes, AI assistance, and limitations. Existing original issues and peer-feedback records are linked; no new peer conversation or further retry is claimed.

Local browser: landing page desktop screenshot inspected. Navigation to both articles worked. Both articles were inspected at a 390×844 viewport; document width 375, no horizontal overflow. Viewport reset afterward. This is a bounded visual check, not a full accessibility audit.

RAG live checks and repair: https://github.com/jakai211/is373-devops-knowledge-assistant/blob/improve/peer-feedback/evidence/final-demo.json

The citation fix 575e8b9 normalizes [ S1 ] to [S1] without accepting unknown IDs. All 15 local tests passed. Three repeated background questions and exit 127 generated cited answers; billing abstained. External provider availability remains a limitation.

Published HTTPS checks: [final-hosted.json](final-hosted.json) records 200 responses for the homepage, final landing page, both articles, RAG UI and status. All four portfolio pages match their deployed file hashes. The local browser inspected the preserved homepage at 390 pixels without horizontal overflow. Direct hosted browser access from this workstation reset; hosted visual/external-network access is not claimed.
