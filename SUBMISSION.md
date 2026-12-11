# GenLayer Portal — Builder submission #2 (siap salin, Bagus tinggal submit + captcha)

## Title (salin persis)
PriceGuard — on-chain price-condition guard Intelligent Contract

## Category
Builder / Intelligent Contract

## Description (salin persis)
PriceGuard is a GenLayer Intelligent Contract that records on-chain whether a price condition holds. Anyone creates a watch with an asset symbol, a public https price source, a direction (above/below) and a USD threshold. Resolving a watch makes GenLayer validators fetch the source, extract the current price with an LLM under consensus, and record triggered / not_triggered / inconclusive on-chain; the creator can cancel an open watch instead. Lifecycle: open -> resolved | cancelled, a watch resolves at most once. Deployed on Studionet (chain 61999) at 0xCF0489168ddCbe06Be3bf5d7B08A166284118B9E and verified live: BTC above 1,000 USD resolved triggered, BTC above 10,000,000 USD resolved not_triggered, a third watch was cancelled by its creator. Repo contains the contract, deploy and live lifecycle test scripts with full output. AI assistance disclosed.

## Evidence / link (salin persis)
https://github.com/Pras454/price-guard

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0xCF0489168ddCbe06Be3bf5d7B08A166284118B9E
Deploy tx: 0x6a71b9707a9148acd77176b0087296c7bb451ac5d3deefa2d2d0c29acecefcf4
Resolve triggered tx: 0x55e272168beef03f7158fe0b9c2e080b5192cd2129aa2e4410c95a69dd5377fa
Resolve not_triggered tx: 0x48ec29592a5e008e38075ccac5e88cd02f9e31cde9e967aa2f7892f4ebe0046c
Cancel tx: 0x49541b5cd96504371b6adf723095893b52ff8452e50a375a81f904370a623eed
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Catatan: GLP adalah poin program, bukan tunai, dan penerimaan/poin tidak terjamin.
