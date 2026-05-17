# Smart Contracts

Brick Protocol currently has two Solidity contracts:

- `BrickChain.sol`
- `MockUSDT.sol`

Both are located in the `contracts/` directory.

## BrickChain.sol

`BrickChain` is the main protocol contract. It manages properties, investments, ownership accounting, fee distribution and rewards.

### Constructor

```solidity
constructor(address _usdt)
```

Receives the ERC20 token address used for investments. In the hackathon deployment this is the `MockUSDT` contract.

The deployer becomes:

- Contract owner
- Initial treasury address

## Main functions

### setTreasury

```solidity
function setTreasury(address _treasury) external onlyOwner
```

Updates the address that receives the 1% platform fee.

### listProperty

```solidity
function listProperty(
    string memory _name,
    string memory _location,
    string memory _imageURI,
    uint256 _totalPrice,
    address _bankAddress
) external onlyOwner returns (uint256)
```

Creates a new property listing.

Inputs:

- `_name`: property name
- `_location`: property location
- `_imageURI`: image URL or metadata image
- `_totalPrice`: funding target in USDT with 6 decimals
- `_bankAddress`: wallet that receives funds when the property is funded

Returns:

- New property ID

Emits:

- `PropertyListed`

### invest

```solidity
function invest(uint256 _propertyId, uint256 _grossAmount) external nonReentrant
```

Allows a user to invest in a property using USDT.

The user must approve the BrickChain contract before calling this function.

Fee model:

```text
platformFee = grossAmount * 1%
holdersFee  = grossAmount * 1%
netAmount   = grossAmount - platformFee - holdersFee
```

Effects:

- Transfers gross USDT from investor to contract.
- Sends platform fee to treasury.
- Adds holder fee to the property's reward pool.
- Records the investor if it is their first investment in that property.
- Adds net investment to the investor balance.
- Adds net investment to property raised amount.
- If the property reaches 100%, sends the property price to the bank address.

Emits:

- `InvestmentMade`
- `PropertyFunded` if target is reached

### claimRewards

```solidity
function claimRewards(uint256 _propertyId) external nonReentrant
```

Allows holders to claim their share of the property reward pool once the property is fully funded.

Requirements:

- Property must be funded.
- Caller must own part of the property.
- Caller must have claimable rewards.

Emits:

- `RewardsClaimed`

### getOwnershipBps

```solidity
function getOwnershipBps(uint256 _propertyId, address _investor) external view returns (uint256)
```

Returns the investor ownership percentage in basis points.

Examples:

```text
10,000 = 100%
1,000  = 10%
100    = 1%
1      = 0.01%
```

### getAccruedRewards

```solidity
function getAccruedRewards(uint256 _propertyId, address _investor) external view returns (uint256)
```

Returns the total rewards assigned to the investor based on current ownership. This can include rewards that are not claimable yet if the property is not fully funded.

### getClaimableRewards

```solidity
function getClaimableRewards(uint256 _propertyId, address _investor) external view returns (uint256)
```

Returns rewards that the investor can claim after subtracting already claimed rewards.

### getInvestors

```solidity
function getInvestors(uint256 _propertyId) external view returns (address[] memory)
```

Returns the list of addresses that invested in a property.

### getFundingPercent

```solidity
function getFundingPercent(uint256 _propertyId) external view returns (uint256)
```

Returns the funding progress as an integer percentage.

### getAllProperties

```solidity
function getAllProperties() external view returns (Property[] memory)
```

Returns all listed properties.

### deactivateProperty

```solidity
function deactivateProperty(uint256 _propertyId) external onlyOwner
```

Marks a property as inactive.

## Events

### PropertyListed

```solidity
event PropertyListed(
    uint256 indexed propertyId,
    string name,
    uint256 totalPrice,
    address bankAddress
);
```

Emitted when a new property is created.

### InvestmentMade

```solidity
event InvestmentMade(
    uint256 indexed propertyId,
    address indexed investor,
    uint256 netAmount,
    uint256 totalRaised
);
```

Emitted when a user invests in a property.

### PropertyFunded

```solidity
event PropertyFunded(
    uint256 indexed propertyId,
    address indexed bank,
    uint256 totalAmount,
    uint256 investorCount
);
```

Emitted when a property reaches its funding target and funds are released to the bank.

### RewardsClaimed

```solidity
event RewardsClaimed(
    uint256 indexed propertyId,
    address indexed investor,
    uint256 amount
);
```

Emitted when a holder claims rewards.

## MockUSDT.sol

`MockUSDT` is a simple ERC20 token used for the testnet demo.

### Token metadata

```text
Name:     Mock USDT
Symbol:   USDT
Decimals: 6
```

### Faucet

```solidity
function faucet() external
```

Mints 10,000 mock USDT to the caller. This lets hackathon judges and demo users test the product without needing real funds.

## Deployed addresses

```text
Network: Avalanche Fuji Testnet
BrickChain: 0x5Da067391045E133Eeb87A481126e48909C6433E
MockUSDT:   0x4e4bF88611fc79E436137634917645Ca86F7dE77
```
