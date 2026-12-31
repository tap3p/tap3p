# tap3p

**Protocol-agnostic liquidation protection for onchain loans.**

tap3p lets borrowers protect collateralized crypto loans from liquidation during market volatility without selling their assets upfront. Borrowers can tap into time-bounded stablecoin capital from independent underwriters across supported lending protocols (Maker/Sky, Morpho, Aave, and other compatible markets), while underwriters earn risk-adjusted yield for providing temporary liquidity.

## Links

- **App:** [tap3p.org](https://tap3p.org)
- **Whitepaper:** [WHITEPAPER.md](./WHITEPAPER.md)
- **Smart Contracts:** [contracts/](./contracts/)
  - Core: [Tap3pHub.sol](./contracts/src/Tap3pHub.sol) · [UnderwriterPool.sol](./contracts/src/UnderwriterPool.sol)
  - Adapters: [MakerAdapter.sol](./contracts/src/adapters/MakerAdapter.sol) · [MorphoAdapter.sol](./contracts/src/adapters/MorphoAdapter.sol) · [AaveAdapter.sol](./contracts/src/adapters/AaveAdapter.sol) · [UniswapV3SwapAdapter.sol](./contracts/src/adapters/UniswapV3SwapAdapter.sol)

## Repository Layout

- `src/` — Web application (React, Vite, wagmi/viem)
- `contracts/` — Solidity smart contracts, deployment scripts, and Foundry tests
- `WHITEPAPER.md` — Full protocol design, pricing, and settlement specification

## Development

```bash
# Run the web app
npm install
npm run dev

# Run smart contract tests
npm run contracts:test
```
