# Brick Protocol Architecture

This document explains the internal architecture of Brick Protocol: the frontend, wallet layer, smart contracts and data flow.

## High-level architecture

```text
User
  |
  | opens app / connects wallet
  v
Next.js Frontend
  |
  | wagmi hooks + viem clients
  v
Injected Wallet / MetaMask
  |
  | signed transactions
  v
Avalanche Fuji Testnet
  |
  | contract calls
  v
BrickChain Smart Contract
  |
  | ERC20 transfers
  v
MockUSDT Contract
```

Brick Protocol does not require a custom backend for the core demo. The browser interacts directly with the smart contracts through the user's wallet. The blockchain is the persistence layer and the source of truth for investments, property funding and rewards.

## Frontend architecture

The frontend lives in `frontend/` and uses the Next.js App Router.

### Provider layer

`frontend/app/providers.tsx`

Wraps the app with:

- `WagmiProvider`
- `QueryClientProvider`

This gives the React tree access to wallet state, contract reads, transaction writes and cached query results.

### Web3 configuration

`frontend/lib/wagmi.ts`

Configures:

- Chain: Avalanche Fuji
- Connector: injected wallet
- Transport: HTTP RPC
- SSR compatibility

### Contract bindings

`frontend/lib/contracts.ts`

Contains:

- BrickChain contract address
- MockUSDT contract address
- Contract ABIs
- Demo property data used as fallback / mock content

The frontend imports these constants from components and pages to keep contract integration centralized.

## Page architecture

### Home page

`frontend/app/page.tsx`

Responsibilities:

- Reads all properties from BrickChain using `getAllProperties()`.
- Combines demo properties with on-chain properties.
- Renders cards for active properties.
- Shows protocol value proposition and funding stats.

### Property detail page

`frontend/app/property/[id]/page.tsx`

Responsibilities:

- Finds the selected property by ID.
- Reads on-chain ownership with `getOwnershipBps()`.
- Reads investor list with `getInvestors()`.
- Reads rewards with `getAccruedRewards()` and `getClaimableRewards()`.
- Shows property funding state.
- Opens the buy modal.
- Allows rewards claiming once available.

### Portfolio page

`frontend/app/portfolio/page.tsx`

Responsibilities:

- Reads connected wallet state.
- Reads mock USDT balance.
- Shows positions where ownership is greater than zero.
- Provides a mock USDT faucet button.
- Shows protocol and network metadata.

## Transaction architecture

The main transaction flow happens in `frontend/components/BuyModal.tsx`.

```text
User enters amount
  |
  v
Read USDT allowance
  |
  | insufficient allowance
  v
approve(BrickChain, amount)
  |
  v
wait for approval receipt
  |
  v
invest(propertyId, amount)
  |
  v
wait for investment receipt
  |
  v
show success state
```

The frontend separates approval from investment because ERC20 tokens require a spender allowance before another contract can transfer tokens from the user's wallet.

## Contract architecture

### BrickChain

The `BrickChain` contract owns the protocol state.

Core state variables:

```solidity
IERC20 public usdt;
address public treasury;
uint256 public propertyCount;
mapping(uint256 => Property) public properties;
mapping(uint256 => mapping(address => uint256)) public investments;
mapping(uint256 => uint256) public rewardsPool;
mapping(uint256 => mapping(address => uint256)) public claimedRewards;
```

Private helper mappings keep track of investors:

```solidity
mapping(uint256 => address[]) private investorList;
mapping(uint256 => mapping(address => bool)) private hasInvested;
```

### Property lifecycle

```text
Listed by owner
  |
  v
Active and open for funding
  |
  v
Users invest USDT
  |
  v
raised increases with net investment
  |
  | raised >= totalPrice
  v
Property marked as funded
  |
  v
Funds released to bankAddress
  |
  v
Rewards become claimable by holders
```

## Data model

### Property

```solidity
struct Property {
    uint256 id;
    string name;
    string location;
    string imageURI;
    uint256 totalPrice;
    uint256 raised;
    address bankAddress;
    bool funded;
    bool active;
}
```

### Investment accounting

Each investment is stored as a net amount after fees:

```text
investments[propertyId][investor] += netAmount
properties[propertyId].raised += netAmount
```

Ownership is calculated on demand:

```text
ownershipBps = investment * 10,000 / totalPrice
```

Where:

- 10,000 basis points = 100%
- 100 basis points = 1%
- 1 basis point = 0.01%

## Fee and reward flow

For every investment:

```text
grossAmount
  |-- 1% treasury fee -> treasury wallet
  |-- 1% holders fee  -> rewardsPool[propertyId]
  |-- 98% net amount  -> property funding and ownership
```

The holder reward share is proportional to ownership:

```text
entitledRewards = rewardsPool[propertyId] * ownershipBps / 10,000
claimableRewards = entitledRewards - claimedRewards[propertyId][investor]
```

## Security choices in prototype

- `Ownable` restricts property listing and treasury changes.
- `ReentrancyGuard` protects `invest()` and `claimRewards()`.
- USDT transfers use `require()` checks.
- Funding is capped so a property does not exceed its target net price.
- Rewards are accounted before transfer during claims.

## Production considerations

A production-ready version should add:

- Full smart contract audit.
- Stablecoin integration strategy.
- KYC/AML flow.
- Legal wrapper for property ownership.
- Off-chain property metadata and document storage.
- Admin dashboard for banks/originators.
- Event indexing with The Graph or a custom indexer.
- Better handling of overfunding and refunds.
- Multi-sig treasury and access control.


## Static assets

Generated brand images are stored in two places:

- `frontend/public/brand/` for the Next.js app and GitHub README previews. In the app, these can be referenced as `/brand/<filename>.png`.
- `assets/brand/` as a root-level archive of the generated visual assets.
