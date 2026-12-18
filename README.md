# Regalium Tokens — RGLM

Regalium Tokens is a gaming ecosystem built around RGLM, a withdrawable gameplay reward token designed for supported games, in-game utility, tournament incentives and eligible player rewards.

## Current deployment

- Token: Regalium Token (RGLM), ERC-20
- Network: Polygon Amoy testnet
- Chain ID: 80002
- Token contract: [0xd3e8A81FABd94ee18BC55a911346822A301A9a0b](https://amoy.polygonscan.com/token/0xd3e8A81FABd94ee18BC55a911346822A301A9a0b)
- Presale proxy: [0x2bFC8a95276217d933103933fceA120B1306c4b6](https://amoy.polygonscan.com/address/0x2bFC8a95276217d933103933fceA120B1306c4b6)
- Team vesting: [0x8Ee38eE5517F4Ebcc3e5DFdc4BDEd0EDa4FdF5AB](https://amoy.polygonscan.com/address/0x8Ee38eE5517F4Ebcc3e5DFdc4BDEd0EDa4FdF5AB)
- GameStore proxy: [0x53f38760b81A1710EDc2DCe9622739dB50706fF8](https://amoy.polygonscan.com/address/0x53f38760b81A1710EDc2DCe9622739dB50706fF8)
- Fixed total supply: 100,000,000 RGLM
- Allocation: 40,000,000 team / 40,000,000 GameStore / 20,000,000 presale
- Presale rate: 1 POL = 2 RGLM

## Presale

The Polygon Amoy presale activation workflow completed successfully on 18 December 2026. The website reads `saleActive`, `saleClosed` and the rate directly from the current presale proxy before enabling purchases. Purchases call `buyTokens()` and send POL to the contract; the contract's configured treasury receives funds through its withdrawal function.

The presale is on a test network only. Amoy POL is testnet currency and is not mainnet POL. Do not describe this testnet sale as a live mainnet offering.

## Tokenomics and utility

RGLM has a fixed supply of 100 million tokens. The team allocation is subject to four-year vesting with a one-year cliff. GameStore reward caps are configured separately by the project operator. RGLM is intended for use in supported games, in-game utility, tournament incentives and eligible player rewards. Gameplay rewards are not guaranteed income.

## Run locally

1. Install dependencies: `npm install`
2. Start development: `npm run dev`
3. Open http://localhost:3000

Wallet connection requires a compatible EVM wallet. The website does not custody user funds. Never share a wallet recovery phrase or private key.
