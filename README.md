# Brick Protocol

![Brick Protocol logo](./frontend/public/brand/brick-protocol-logo-house-vault.png?raw=true)

Brick Protocol is a hackathon dApp built on Avalanche Fuji Testnet for fractional real-estate investing. It lets users connect a wallet, request mock USDT, buy fractions of tokenized properties, track ownership on-chain, and claim rewards once a property is fully funded.

The project is designed as a Web3 marketplace for making property investing more accessible: instead of needing to buy an entire property, a user can participate with small USDT amounts and receive transparent ownership accounting directly from the smart contract.

## Repository

```text
contracts/
  BrickChain.sol        Core protocol contract
  MockUSDT.sol          Testnet ERC20 token with faucet

frontend/
  app/                  Next.js App Router pages
  components/           UI and transaction components
  lib/                  Contract addresses, ABIs and wagmi config
  public/               Static frontend assets

assets/
  brand/                Logo and visual assets for the hackathon/demo

docs/
  ARCHITECTURE.md       Technical architecture and data flow
  CONTRACTS.md          Smart contract behavior and function reference
```

## Demo concept

Brick Protocol simulates a platform where banks or property originators can list real-estate assets and users can fund them collaboratively. Each investment is recorded by a Solidity contract, and the contract automatically calculates each investor's fraction of the property.

When a property reaches 100% funding, the contract releases the property price to the bank address. A rewards pool funded by protocol fees becomes claimable by the investors according to their ownership percentage.

## Tech stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- TanStack React Query
- wagmi v2
- viem

### Blockchain

- Solidity ^0.8.20
- Avalanche Fuji Testnet
- OpenZeppelin Contracts
  - IERC20
  - ERC20
  - Ownable
  - ReentrancyGuard

### Wallet and Web3 integration

- MetaMask / injected wallets
- wagmi `injected()` connector
- Avalanche Fuji chain config
- Direct contract reads and writes from the browser

## Current deployed contracts

Network: Avalanche Fuji Testnet

```text
BrickChain: 0x5Da067391045E133Eeb87A481126e48909C6433E
MockUSDT:   0x4e4bF88611fc79E436137634917645Ca86F7dE77
```

The frontend uses these addresses in `frontend/lib/contracts.ts`.

## How it works

1. The user opens the Next.js frontend.
2. The frontend connects to Avalanche Fuji through wagmi and viem.
3. The user connects MetaMask or another injected wallet.
4. The user can request testnet USDT from the `MockUSDT` faucet.
5. The user selects a property and enters an investment amount.
6. The user approves the BrickChain contract to spend that USDT.
7. The user confirms the investment transaction.
8. The BrickChain contract receives the USDT, applies protocol fees, and records the net investment.
9. The frontend reads the updated contract state and shows funding progress, ownership, rewards and portfolio data.
10. When a property reaches 100% funding, the contract automatically releases funds to the bank wallet.
11. Investors can claim rewards proportional to their ownership after the property is funded.

## Protocol fee model

Each investment is treated as a gross USDT amount.

The contract applies a 2% fee:

```text
1% -> protocol treasury
1% -> rewards pool for holders of that property
98% -> net investment counted toward property funding and ownership
```

Example:

```text
User invests:           1,000 USDT
Treasury fee:              10 USDT
Holder rewards pool:       10 USDT
Net property funding:     980 USDT
```

Ownership is calculated from the net amount against the property price.

## Main frontend pages

### Home

`frontend/app/page.tsx`

Shows the project hero, Avalanche badge, active properties, progress bars, property cards and a mix of demo/mock property data plus on-chain properties.

### Property detail

`frontend/app/property/[id]/page.tsx`

Shows a single property, including:

- Funding progress
- Total price
- Raised amount
- Available amount
- Investor count
- Current user's ownership
- Accrued rewards
- Claimable rewards
- Buy fraction action

### Portfolio

`frontend/app/portfolio/page.tsx`

Shows:

- Wallet address
- Mock USDT balance
- User's property positions
- Funding stats
- USDT faucet
- Contract and network information

### Buy modal

`frontend/components/BuyModal.tsx`

Handles the transaction flow:

1. Read wallet balance.
2. Read current USDT allowance.
3. Ask the user to approve USDT if needed.
4. Call `invest()` on the BrickChain contract.
5. Wait for transaction confirmation.
6. Show success state and link to portfolio.

## Smart contracts

### BrickChain.sol

Main protocol contract. Responsibilities:

- List properties.
- Accept USDT investments.
- Split fees.
- Track property funding progress.
- Track investor balances per property.
- Calculate ownership in basis points.
- Release funds to the bank at 100% funding.
- Accumulate and distribute holder rewards.
- Protect sensitive functions with `nonReentrant`.

### MockUSDT.sol

Testnet token used for the hackathon demo.

- ERC20 compatible.
- 6 decimals, matching real USDT behavior.
- Public `faucet()` function that mints 10,000 mock USDT to the caller.

## Brand assets

The repository includes the generated visual assets in `frontend/public/brand/` so GitHub can preview them and the Next.js app can serve them from `/brand/...`. The original copies also remain in `assets/brand/`.

| Asset | Preview |
| --- | --- |
| House vault logo | ![House vault logo](./frontend/public/brand/brick-protocol-logo-house-vault.png?raw=true) |
| Pastel house logo | ![Pastel house logo](./frontend/public/brand/brick-protocol-logo-pastel-house.png?raw=true) |
| Property token seal | ![Property token seal](./frontend/public/brand/brick-protocol-logo-property-token-seal.png?raw=true) |
| Token building | ![Token building logo](./frontend/public/brand/brick-protocol-logo-token-building.png?raw=true) |
| Brick mascot | ![Brick mascot](./frontend/public/brand/brick-protocol-logo-brick-mascot.png?raw=true) |
| Bricks progress | ![Bricks progress](./frontend/public/brand/brick-protocol-logo-bricks-progress.png?raw=true) |
| Key deed | ![Key deed](./frontend/public/brand/brick-protocol-logo-key-deed.png?raw=true) |
| AI generated option | ![AI logo](./frontend/public/brand/brick-protocol-logo-ai.png?raw=true) |

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Then open the local URL printed by Next.js.

## Build

```bash
cd frontend
npm run build
```

## Why Avalanche

Avalanche Fuji is used because it provides:

- Fast transaction finality.
- Low fees for frequent user interactions.
- EVM compatibility, allowing Solidity and OpenZeppelin tooling.
- A strong ecosystem for real-world asset and institutional finance experiments.

## Hackathon positioning

Brick Protocol demonstrates how real-world asset funding can be made more transparent and programmable:

- The frontend is only the interface.
- The contract is the source of truth.
- Investment records are public and auditable.
- Funding thresholds are enforced automatically.
- Distribution logic is deterministic.
- Wallet-based access removes the need for a traditional login system.

## Important note

This is a hackathon/testnet prototype. The current version uses mock USDT and simplified real-estate assumptions. A production version would require legal structure, KYC/AML, audited contracts, oracle integrations, property custody agreements, regulatory compliance and risk disclosures.
