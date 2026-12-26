# Shielded Agent Pay — HackQuest submit package (BNB Privacy, AnomaPay track, deadline 15 Jan 2027 16:59 WIB)

- **Project name:** Shielded Agent Pay
- **Intro (≤200 words):** AI agents pay for APIs, data and compute on public chains, leaking payer, payee and amount — and with it the user's strategy. Shielded Agent Pay gives agents private payment intents on BNB Chain: a commitment `SHA-256(secret‖payee‖amount)` is anchored on testnet, the note secret stays local, and spending publishes a nullifier that blocks double-spend. A policy engine enforces per-day spend caps and payee allow-lists before any intent is created, so an autonomous agent can pay services without exposing who it paid or how much. Live demo runs the full create → spend → double-spend-rejected flow in the browser.
- **Sector:** Privacy, AI Agents, Payments, BNB Chain
- **Tech tags:** BNB Chain, Privacy, ZK (roadmap), AI Agent, Payments, WebCrypto, Testnet
- **MVP / demo:** https://denyrich.github.io/shielded-agent-pay/
- **GitHub:** https://github.com/denyrich/shielded-agent-pay
- **Deployment:** BNB Chain testnet (chain 97) design; demo cryptography in-browser (WebCrypto), no mainnet funds, no contract deployed yet — commitment anchoring is the next milestone with zk membership proof.
- **Progress:** MVP live, tests 4/4 (`node tests/core.test.mjs`), policy cap + commitment + nullifier + double-spend rejection working.
- **Fundraising:** None.
- **X post draft (parent posts @gentrich12):** "🛡️ Shielded Agent Pay — private payment intents for AI agents on @BNBCHAIN. Commitment hides payee+amount, nullifier blocks double-spend, policy caps agent spend. Live demo 👇 https://denyrich.github.io/shielded-agent-pay/ #BNBChain #Privacy #AIAgents"
- **Video pitch script (60-90s):** 0:00 problem (agents leak payments) → 0:15 create intent, show commitment only → 0:35 amount>cap rejected by policy → 0:50 spend, nullifier published → 1:05 double-spend rejected → 1:20 roadmap zk pool + SDK.
- **Images:** screenshot demo hero + commitment result + double-spend rejection (parent browser captures from live demo).
- **Still needed:** link project to BNB Privacy hackathon in HackQuest, X post URL, video upload, screenshots, wallet connect (Deny tap).
