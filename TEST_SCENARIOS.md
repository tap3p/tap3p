# tap3p Test Scenario Matrix & Coverage Audit

This document enumerates all protocol, adapter, integration, and frontend scenarios in `tap3p` and maps each scenario to its current test coverage.

**Legend**
- ✅ **Covered** — Tested with assertions in an existing suite
- ⚠️ **Partial** — Happy path covered, but edge cases/reverts or specific protocols missing
- ❌ **Missing** — No automated test exists yet

---

## Summary Scorecard

| Area | Total Scenarios | ✅ Covered | ⚠️ Partial | ❌ Missing |
|---|---:|---:|---:|---:|
| 1. Core Hub (`Tap3pHub.sol`) | 22 | 9 | 3 | 10 |
| 2. Underwriter Pool & Math (`UnderwriterPool.sol`, `WadMath.sol`) | 15 | 5 | 1 | 9 |
| 3. Maker Adapter (`MakerAdapter.sol`) | 12 | 10 | 1 | 1 |
| 4. Morpho Adapter (`MorphoAdapter.sol`) | 12 | 8 | 1 | 3 |
| 5. Aave Adapter (`AaveAdapter.sol`) | 11 | 4 | 1 | 6 |
| 6. Swap Adapter (`UniswapV3SwapAdapter.sol`) | 3 | 1 | 0 | 2 |
| 7. Anvil E2E & Mainnet Fork | 10 | 7 | 1 | 2 |
| 8. Frontend Engine & App (`src/`) | 11 | 0 | 0 | 11 |
| **Total** | **96** | **44** | **8** | **44** |

---

## 1. Core Hub & Protection Lifecycle ([Tap3pHub.sol](./contracts/src/Tap3pHub.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| HUB-01 | Admin registry (`setAdapter`, `setPool`, `setSwapRouter`) & `OnlyOwner` reverts | ❌ | None |
| HUB-02 | Create FOK intent — happy path (fee escrowed, `PENDING_FOK`, position locked in `activeProtectionForPosition`) | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| HUB-03 | Create FOK intent — invalid inputs (`AdapterNotRegistered`, `NotPositionOwner`, `PositionNotEncumbranceReady`, `coverage == 0`, `durationDays == 0`, `deadline <= now`, `coverage > debt`) | ❌ | None |
| HUB-04 | Create FOK intent with `totalFee == 0` (no fee transfer attempted) | ❌ | None |
| HUB-05 | Fund FOK intent — partial fill stays `PENDING_FOK`, 100% syndicated fill activates protection & repays debt | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| HUB-06 | Fund FOK intent — overfill capping (`amount > remaining` only pulls `remaining`) | ❌ | None |
| HUB-07 | Fund FOK intent — reverts (`InvalidStatus`, `DeadlinePassed`, `amount == 0`) | ❌ | None |
| HUB-08 | Kill expired FOK intent — refunds borrower fee, clears `activeProtectionForPosition` | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| HUB-09 | Kill expired FOK intent — reverts (`InvalidStatus`, `DeadlineNotReached`) | ❌ | None |
| HUB-10 | Claim FOK refund after kill — happy path & reverts (wrong status, non-contributor, double claim) | ⚠️ | Happy path in [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol); reverts missing |
| HUB-11 | Claim FOK underwriter payout — pro-rata principal + fee on `SETTLED_REBORROW` | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| HUB-12 | Claim FOK underwriter payout — pro-rata loss sharing on `SETTLED_FALLBACK` (bad debt) & payout on `SETTLED_EARLY`; double-claim / non-contributor reverts | ❌ | None |
| HUB-13 | Activate Instant Protection — happy path across adapters | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [Tap3pAave.t.sol](./contracts/test/Tap3pAave.t.sol) |
| HUB-14 | Activate Instant Protection — reverts (`AdapterNotRegistered`, `PoolNotRegistered`, `NotPositionOwner`, `PositionNotEncumbranceReady`, pool `Ineligible`) | ❌ | None |
| HUB-15 | Early self-repayment (`earlyRepay`) — Instant Pool happy path, FOK happy path, and reverts (`InvalidStatus`, `NotPositionOwner`) | ⚠️ | Instant Pool happy path in [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol) & [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs); FOK & reverts missing |
| HUB-16 | `settle()` — reverts when not `ACTIVE` (`InvalidStatus`) or before expiry (`NotExpiredYet`) | ❌ | None |
| HUB-17 | `settle()` — Stage 1 Full Re-Borrow (`SETTLED_REBORROW`, 0 collateral sold) | ✅ | All 3 adapters + Anvil + Mainnet Fork |
| HUB-18 | `settle()` — Stage 2 Fallback Collateral Sale with 100% recovery & residual borrower collateral (`SETTLED_FALLBACK`) | ✅ | All 3 adapters + Anvil + Mainnet Fork (Maker) |
| HUB-19 | `settle()` — Stage 2 Fallback with partial collateral sale + remaining safe re-borrow headroom & surplus stablecoin refund to borrower | ⚠️ | Implicitly exercised in fallback paths, but surplus refund & partial re-borrow branch not directly asserted |
| HUB-20 | `settle()` — Stage 2 Severe Insolvency / Tail Bad Debt (`recovered < coverage`, `realizedLoss` recorded) | ✅ | All 3 adapters + Anvil |
| HUB-21 | `settle()` — Slippage protection (`minSwapOut > 0` reverts if swap output is too low) | ❌ | None (all tests pass `minSwapOut = 0`) |
| HUB-22 | Concurrent protection blocked (`PositionAlreadyProtected`) & sequential protections allowed with history tracking (`getPositionProtections`) | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |

---

## 2. Underwriter Pool & Fixed-Point Math ([UnderwriterPool.sol](./contracts/src/UnderwriterPool.sol), [WadMath.sol](./contracts/src/libraries/WadMath.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| POOL-01 | `WadMath` exponential daily fee curve (1d == base, avg daily rate increases monotonically with duration) | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol) |
| POOL-02 | `WadMath` edge cases (`durationDays == 0`, `dailyBase == 0`, `timeFactor == 0` linear fallback, `rpowWad` fuzz/precision) | ❌ | None |
| POOL-03 | Pool admin (`setParams`, `setAllowedAdapter`, `setAllowedCollateral`, `transferOwnership` incl. zero-owner & `OnlyOwner` reverts) | ❌ | None |
| POOL-04 | `underwrite()` & `onSettlement()` `OnlyHub` access control reverts | ❌ | None |
| POOL-05 | LP `deposit()` — initial 1:1 shares & late LP receives fewer shares after fees accrue | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| POOL-06 | LP `deposit()` — late LP share minting after `realizedLoss` reduces `totalAssets()` | ❌ | None |
| POOL-07 | LP `withdraw()` — full withdrawal including earned fee yield | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| POOL-08 | LP `withdraw()` — proportional loss realization after pool bad debt | ❌ | None |
| POOL-09 | LP `withdraw()` — reverts on `InsufficientIdleLiquidity` (when capital is deployed), `ZeroAmount`, or excess shares | ❌ | None |
| POOL-10 | `quote()` rejections: `COLLATERAL_NOT_ALLOWED`, `DURATION_OUT_OF_BOUNDS` (max), `COVERAGE_EXCEEDS_DEBT`, `PROTECTED_HF_TOO_LOW` | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| POOL-11 | `quote()` rejections: `ADAPTER_NOT_ALLOWED`, `COVERAGE_OUT_OF_BOUNDS` (0 / > max), `DURATION_OUT_OF_BOUNDS` (< min), `INSUFFICIENT_POOL_LIQUIDITY` (idle & `maxUtilizationWad` cap), `STABLECOIN_MISMATCH`, `EMPTY_POSITION`, `INITIAL_LTV_TOO_HIGH` | ❌ | None |
| POOL-12 | `quote()` with 100% debt coverage (`protectedDebt == 0` bypasses HF check) | ❌ | None |
| POOL-13 | `quote()` LTV risk spread (0 spread when LTV ≤ 50%, linear spread when LTV > 50%) | ⚠️ | Exercised at >50% LTV, but ≤50% vs >50% boundary not explicitly asserted |
| POOL-14 | Pool accounting invariants (`totalAssets == idle + deployed`, `deployedLiquidity` clears on settle, `realizedLoss == coverage - recovered`) | ✅ | [Tap3pMaker.t.sol](./contracts/test/Tap3pMaker.t.sol), [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [Tap3pAave.t.sol](./contracts/test/Tap3pAave.t.sol) |
| POOL-15 | Multi-LP deposit/withdraw/fee/loss fuzzing & invariant tests | ❌ | None |

---

## 3. Maker / Sky DSS Adapter ([MakerAdapter.sol](./contracts/src/adapters/MakerAdapter.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| MKR-01 | Open new CDP (`openCdp`) creates isolated `MakerPositionVault`; reverts on `UnsupportedIlk` | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| MKR-02 | Import existing Maker CDP (`importCdp`), revokes prior `cdpAllow` delegate, enforces protection & lockout | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MKR-03 | `importCdp` reverts on `NotCdpManagerOwner` or `UnsupportedIlk` | ❌ | None |
| MKR-04 | Reclaim CDP (`reclaimCdp`) after unlock returns ownership to borrower & sets `verifyEncumbranceReady == false`; blocked while encumbered | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MKR-05 | `depositCollateral` allowed while encumbered (improves health); `withdrawCollateral`, `borrowUserDai`, `repayUserDebt` blocked while encumbered | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| MKR-06 | `repayUserDebt` happy path when unencumbered & `InvalidAmount` (0) reverts | ⚠️ | Blocked-when-encumbered tested; unencumbered `repayUserDebt` happy path & 0-amount reverts not tested |
| MKR-07 | Generic `execute()` when inactive (e.g. `jug.drip`, `frob`+`move`+`exit`), blocked when active, direct `vault.execute()` reverts (`OnlyAdapter`) | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| MKR-08 | Generic `execute()` custody invariant enforcement (`give` away CDP or `vat.nope(daiJoin)` reverts `CustodyInvariantViolated`) | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| MKR-09 | Direct bypass attempts on `CdpManager` (`frob`, `flux`, `move`, `give`) and `Vat` (`frob`, `flux`, `move`) by owner or prior delegate all revert | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MKR-10 | Stability fee rate > 1.0 RAY accurate debt & settlement accounting | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MKR-11 | Multi-ilk support (`ETH-A`, `WBTC-A`) & Vat collateralization invariant | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |
| MKR-12 | Access control (`OnlyCdpOwner`, `OnlyHub`) | ✅ | [MakerAdapterMock.t.sol](./contracts/test/MakerAdapterMock.t.sol) |

---

## 4. Morpho Blue Adapter ([MorphoAdapter.sol](./contracts/src/adapters/MorphoAdapter.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| MRP-01 | Open new custodial position (`openPosition`) deploys isolated `MorphoPositionVault`; reverts on `InvalidMarket` | ⚠️ | Happy path & isolation in [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol); `InvalidMarket` revert missing |
| MRP-02 | Atomic migration (`migratePosition`) with debt via zero-fee `flashLoan` (EOA cleared, vault holds position, owner locked out) | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MRP-03 | Atomic migration (`migratePosition`) of collateral-only position (`borrowShares == 0`, skips flash loan) & empty-position revert (`InvalidAmount`) | ❌ | None |
| MRP-04 | `onMorphoFlashLoan` security: reverts if caller != Morpho (`OnlyMorpho`) or outside migration (`InvalidFlashLoanContext`) | ❌ | None |
| MRP-05 | Stage 1 re-borrow, Stage 2 fallback collateral sale, Stage 2 tail bad debt | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol) |
| MRP-06 | FOK syndicated intent & pro-rata payout on Morpho | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol) |
| MRP-07 | Market liquidity cap bounds `maxSafeBorrowWad` | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol) |
| MRP-08 | Generic `execute()` when inactive (`accrueInterest`, `borrow`), blocked when active, direct `vault.execute()` blocked (`OnlyAdapter`) | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol) |
| MRP-09 | Generic `execute()` custody invariant (`setAuthorization(adapter, false)` reverts `CustodyInvariantViolated`) | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol) |
| MRP-10 | Direct Morpho Blue bypass attempts (`borrow`, `withdrawCollateral`) on vault revert | ✅ | [Tap3pMorpho.t.sol](./contracts/test/Tap3pMorpho.t.sol), [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MRP-11 | 6-decimal stablecoin (wstETH/USDC) accounting & real Morpho IRM interest accrual | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| MRP-12 | `supplyCollateral` while protected, `repayUserDebt` (full share repayment w/ zero dust), `earlyRepay`, and `OnlyPositionOwner`/`OnlyHub` reverts | ❌ | None |

---

## 5. Aave v3 Adapter ([AaveAdapter.sol](./contracts/src/adapters/AaveAdapter.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| AAV-01 | Open new isolated loan (`openPosition`) deploys distinct `AavePositionVault` per loan | ✅ | [Tap3pAave.t.sol](./contracts/test/Tap3pAave.t.sol), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| AAV-02 | `openPosition` reverts on `InvalidReserve` (zero addr, same token, inactive/frozen/non-collateral/non-borrowable reserve) | ❌ | None |
| AAV-03 | Instant Protection Stage 1 re-borrow, Stage 2 fallback collateral sale, Stage 2 tail bad debt | ✅ | [Tap3pAave.t.sol](./contracts/test/Tap3pAave.t.sol) |
| AAV-04 | Generic `execute()` when inactive, blocked when active; active-protection guards (`borrowUser`, `repayUserDebt`, `withdrawCollateral`, direct vault & direct Aave pool borrow) | ✅ | [Tap3pAave.t.sol](./contracts/test/Tap3pAave.t.sol), [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| AAV-05 | FOK syndicated intent & pro-rata payout on Aave v3 | ❌ | None *(mentioned in `Tap3pAave.t.sol` header comment, not implemented)* |
| AAV-06 | Early self-repayment (`earlyRepay`) on Aave v3 | ❌ | None |
| AAV-07 | Reserve idle liquidity cap bounds `maxSafeBorrowWad` | ❌ | None |
| AAV-08 | `supplyCollateral` while protected & `repayUserDebt` when unencumbered | ❌ | None |
| AAV-09 | Non-18-decimal stablecoin (WETH 18-dec / USDC 6-dec) & aToken supply yield / variable debt accrual | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| AAV-10 | Access control (`OnlyPositionOwner`, `OnlyHub`, `InvalidStablecoin`, `InvalidTarget`, `InvalidAmount`) | ❌ | None |
| AAV-11 | `execute()` custody/collateral check when inactive (e.g., `setUserUseReserveAsCollateral` or credit delegation) | ⚠️ | No post-call custody invariant check in `AaveAdapter.execute()` (unlike Maker/Morpho) |

---

## 6. Swap Adapter ([UniswapV3SwapAdapter.sol](./contracts/src/adapters/UniswapV3SwapAdapter.sol))

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| SWP-01 | Real Mainnet Uniswap v3 `swapExactIn` WETH → DAI during Stage 2 fallback | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| SWP-02 | Slippage revert when `minAmountOut` is not met | ❌ | None |
| SWP-03 | Non-18-decimal swap pairs (WETH → USDC, wstETH → USDC) during Morpho/Aave Stage 2 fallback | ❌ | None |

---

## 7. Anvil E2E & Mainnet Fork Integration

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| E2E-01 | `DeployLocal.s.sol` deploys all contracts, seeds pools & starter Maker CDP #1 | ✅ | [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| E2E-02 | Anvil E2E: Maker full lifecycle (Stage 1, Stage 2, bad debt, FOK fill & kill, early repay, sequential, lockout, import) | ✅ | [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| E2E-03 | Anvil E2E: Morpho full lifecycle (open + Stage 1 + lockout, flash-loan migrate + Stage 2) | ✅ | [anvil.integration.test.mjs](./contracts/test/anvil.integration.test.mjs) |
| E2E-04 | Anvil E2E: Aave v3 full lifecycle | ❌ | None |
| FRK-01 | Mainnet Fork: Maker ETH-A Stage 1 re-borrow + lockout | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| FRK-02 | Mainnet Fork: Maker import existing CDP + prior delegate lockout + reclaim | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| FRK-03 | Mainnet Fork: Maker Stage 2 fallback via real Uniswap v3 swap | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| FRK-04 | Mainnet Fork: Morpho Blue wstETH/USDC Stage 1 + flash-loan migration | ✅ | [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol) |
| FRK-05 | Mainnet Fork: Morpho Blue Stage 2 fallback via real Uniswap v3 swap | ❌ | None |
| FRK-06 | Mainnet Fork: Aave v3 WETH/USDC Stage 1 (covered) & Stage 2 fallback (missing) | ⚠️ | Stage 1 in [MainnetFork.t.sol](./contracts/test/fork/MainnetFork.t.sol); Stage 2 missing |

---

## 8. Frontend Simulation Engine & Web App ([simulation.ts](./src/engine/simulation.ts), `src/components/`)

| ID | Scenario | Status | Current Test(s) |
|---|---|---|---|
| FE-01 | `computeLoanMetrics`: unprotected vs. protected LTV, HF, liquidation prices, buffer expansion % | ❌ | None |
| FE-02 | `computeLoanMetrics`: liquidation flags (`wouldBeLiquidatedWithoutTap3p`, `isLiquidatableEvenProtected`) & zero debt/collateral edge cases | ❌ | None |
| FE-03 | `evaluatePoolEligibility`: all 7 eligibility checks (protocol, collateral, coverage, liquidity/utilization, duration, LTV, protected HF) | ❌ | None |
| FE-04 | `evaluatePoolEligibility` & `computePoolCurveFeeRate`: fee parity with on-chain `UnderwriterPool.quote()` & `WadMath` | ❌ | None |
| FE-05 | `simulateFeeAndYield`: Instant Pool vs. FOK mode, borrower net cost (fee minus borrow interest saved), fee-to-liquidation-penalty ratio | ❌ | None |
| FE-06 | `simulateFeeAndYield`: Underwriter portfolio APR with/without idle baseline yield & expected bad debt | ❌ | None |
| FE-07 | `solveForTargetUnderwriterApr`: required deployed APR, required base daily fee, required utilization (reachable, 0%, and `null` unreachable) | ❌ | None |
| FE-08 | `simulateSettlement`: Stage 1 full re-borrow (`REBORROW`, 0 collateral sold) | ❌ | None |
| FE-09 | `simulateSettlement`: Stage 2 partial collateral sale (`FALLBACK_FULL`) vs. full unwind (`FALLBACK_FULL`) vs. insolvency (`FALLBACK_BAD_DEBT`) | ❌ | None |
| FE-10 | Formatting helpers (`formatUsd`, `formatPct`, `formatHf` with `Infinity` / `>99` / compact notation) | ❌ | None |
| FE-11 | UI & wallet flows (Open Loan, Add Protection, Active Loan Workspace, Intent Market, Underwriter Pool, On-Chain Workspace) | ❌ | None |

---

## Notable Finding From Audit

> [!WARNING]
> **AAV-11 (`AaveAdapter.execute()` custody invariant):** Unlike `MakerAdapter.execute()` (which checks `cdpManager.owns(cdpId) == vault && vat.can(vault, daiJoin) == 1`) and `MorphoAdapter.execute()` (which checks `morpho.isAuthorized(vault, adapter)`), [AaveAdapter.sol](./contracts/src/adapters/AaveAdapter.sol#L173-L187) does not currently enforce a post-call check preventing a borrower from approving a third-party spender on `aCollateral` or granting Aave credit delegation on `varDebtStable` while unencumbered, which could otherwise persist into a later active protection window.
