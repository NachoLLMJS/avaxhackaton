# Brick Protocol

Brick Protocol is an Avalanche Fuji Testnet dApp for fractional real-estate investing. Users connect a wallet, request mock USDT, buy fractions of listed properties, and track their ownership and rewards on-chain.

## Tech stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Web3: wagmi, viem, MetaMask/injected wallets
- Blockchain: Solidity smart contracts on Avalanche Fuji Testnet
- Contracts: OpenZeppelin ERC20, Ownable, ReentrancyGuard

## Project structure

```text
contracts/
  BrickChain.sol   # Core protocol: properties, investments, ownership, rewards
  MockUSDT.sol     # Testnet USDT token with faucet
frontend/
  app/             # Next.js app routes
  components/      # UI components and transaction modals
  lib/             # Contract addresses, ABIs and wagmi config
```

## How it works

1. The frontend connects to Avalanche Fuji through wagmi/viem.
2. Users connect MetaMask or another injected wallet.
3. Users can request mock USDT from the faucet contract.
4. To invest, users approve the BrickChain contract to spend USDT.
5. The BrickChain contract receives the investment and applies a 2% fee:
   - 1% to the protocol treasury
   - 1% to the property rewards pool
   - 98% as net property funding
6. The contract records each investor's ownership in basis points.
7. When a property reaches 100% funding, funds are automatically released to the bank wallet.
8. Holders can claim rewards proportional to their ownership once the property is funded.

## Local development

```bash
cd frontend
npm install
npm run dev
```

Then open the local Next.js URL shown by the dev server.

## Network

- Network: Avalanche Fuji Testnet
- BrickChain contract: `0x5Da067391045E133Eeb87A481126e48909C6433E`
- MockUSDT contract: `0x4e4bF88611fc79E436137634917645Ca86F7dE77`
