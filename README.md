# Shielded Agent Pay

Private payment intents for AI agents on BNB Chain — BNB Privacy Hackathon (AnomaPay track).

AI agents increasingly pay for APIs, data and compute. On a public chain every payment links payer, payee and amount, leaking the agent's strategy and the user's business. Shielded Agent Pay breaks that link:

- **Commitment** `SHA-256(secret ‖ payee ‖ amount)` — only the commitment is anchored on-chain (BNB Chain testnet, chain 97).
- **Nullifier** `SHA-256(secret ‖ "nullifier")` — published at spend time; replay/double-spend is rejected.
- **Agent policy engine** — per-day spend cap + payee allow-list checked before any intent is created.

## Demo
Live: https://denyrich.github.io/shielded-agent-pay/
1. Create a shielded intent (try amount > cap → policy rejects).
2. Spend the note → nullifier published.
3. Try double-spend → rejected.

## Run locally
Open `index.html`, or `python3 -m http.server`. Tests: `node tests/core.test.mjs` (4/4).

## Roadmap
zk-SNARK membership proof over the commitment pool (AnomaPay-style), relayer for gas abstraction, agent SDK (`pay(payee, amount)` with policy), mainnet audit. Testnet demo only — no real funds.
