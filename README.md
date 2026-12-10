# Regalium Token Portal

Regalium landing page and RGLM presale interface built with Next.js 15, React 19, TypeScript, Tailwind CSS and Framer Motion.

## Wallet and presale
- Wallet connection uses the browser's injected EIP-1193 provider (MetaMask and compatible wallets).
- The interface requests Polygon Amoy (chain ID 80002).
- Presale purchases call `buyTokens()` on the Regalium Presale contract.
- Presale contract: `0xfe192ee4ace2d9848adb7f2aad874619ba410492`
- RGLM token: `0x3772127AcBD138f86fabcb2341860956b9190346`
- Presale rate: 1 POL = 2 RGLM.

## Development
```bash
npm install
npm run dev
```

The presale owner must activate the sale and fund the contract with sufficient RGLM before purchases can succeed. The UI reports on-chain reverts rather than simulating successful purchases.
