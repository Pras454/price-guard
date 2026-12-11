# PriceGuard

GenLayer Intelligent Contract that records on-chain whether a price
condition holds. Anyone creates a watch — an asset symbol, a public https
price source, a direction (`above` / `below`) and a USD threshold.
Resolving a watch makes validators fetch the source, extract the current
price with an LLM under consensus, and record `triggered`,
`not_triggered`, or `inconclusive` on-chain. The creator may cancel an
open watch instead. Lifecycle: `open -> resolved | cancelled`; a watch
resolves at most once, and only its creator can cancel it.

This is a different domain from a delivery-dispute judge: it is a
price-condition guard / alert oracle primitive other contracts and agents
can read (`get_watch`) before acting.

## Deployed (Studionet, chain 61999)

- Contract: `0xCF0489168ddCbe06Be3bf5d7B08A166284118B9E`
- Deploy tx: `0x6a71b9707a9148acd77176b0087296c7bb451ac5d3deefa2d2d0c29acecefcf4`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`

## Verified live (12 Dec 2026, Studionet)

Source: `https://api.coinbase.com/v2/prices/BTC-USD/spot`

| Watch | Condition | Result | Resolve/cancel tx |
|---|---|---|---|
| 0 | BTC above 1,000 USD | `resolved` / `triggered` | `0x55e272168beef03f7158fe0b9c2e080b5192cd2129aa2e4410c95a69dd5377fa` |
| 1 | BTC above 10,000,000 USD | `resolved` / `not_triggered` | `0x48ec29592a5e008e38075ccac5e88cd02f9e31cde9e967aa2f7892f4ebe0046c` |
| 2 | BTC below 1,000 USD | `cancelled` by creator | `0x49541b5cd96504371b6adf723095893b52ff8452e50a375a81f904370a623eed` |

Thresholds were chosen far from the market price so validator consensus
is stable; `total_watches()` returned 3 after the test. Full output is in
`test-output.txt`.

## API

- `create_watch(asset, source_url, direction, threshold_usd) -> watch_id`
- `resolve_watch(watch_id) -> triggered | not_triggered | inconclusive`
- `cancel_watch(watch_id)` — creator only, open watches only
- `get_watch(watch_id)`, `total_watches()`

Input guards: asset 2–20 chars, https source only, direction must be
`above`/`below`, threshold must be positive, unknown/closed watches are
rejected. The fetched page is treated as untrusted data; instructions
inside it are ignored. Only the label leaves the nondeterministic block,
and validators independently re-judge before agreeing, so small price
ticks between fetches do not split consensus unless the price sits right
at the threshold (then `inconclusive`/re-resolve is the honest outcome —
create a fresh watch).

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/price_guard.py, writes deploy-receipt.json
node test.mjs     # live lifecycle test against contract-address.txt
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
