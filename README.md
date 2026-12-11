# Regalium — RGLM Token

Regalium is a player-powered gaming ecosystem connected by RGLM, an ERC-20 utility token deployed on Polygon. This project preserves the original landing page design and adapts its content and interactions for Regalium.

## Token details
- Token: Regalium (RGLM)
- Network: Polygon Amoy testnet (chain ID 80002)
- Token contract: 0x3772127AcBD138f86fabcb2341860956b9190346
- Presale contract: 0xfe192ee4ace2d9848adb7f2aad874619ba410492
- Fixed supply: 100,000,000 RGLM
- Presale rate: 1 POL = 2 RGLM

The presale modal connects an injected EVM wallet, switches to Polygon Amoy, reads the sale state, and calls `buyTokens()` with the POL amount entered by the user. Purchases are available only while the on-chain sale is active and sufficiently funded.

## Run locally
1. Install dependencies: `npm install`
2. Start development: `npm run dev`
3. Open http://localhost:3000

Wallet connection requires an EVM wallet such as MetaMask. The website does not custody user funds.
