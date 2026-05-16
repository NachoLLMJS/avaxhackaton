// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * BrickChain - Tokenizacion fraccionada de inmuebles bancarios
 * Hackathon LatAm Institucional - Avalanche Fuji Testnet
 *
 * Fee model (2% sobre cada inversion):
 *   - 1% → treasury (BrickChain)
 *   - 1% → pool de holders de esa propiedad (claimable al llegar al 100%)
 */
contract BrickChain is Ownable, ReentrancyGuard {
    IERC20 public usdt;
    address public treasury;

    uint256 public constant PLATFORM_FEE_BPS = 100; // 1%
    uint256 public constant HOLDERS_FEE_BPS  = 100; // 1%

    struct Property {
        uint256 id;
        string name;
        string location;
        string imageURI;
        uint256 totalPrice;   // USDT con 6 decimales (neto, lo que recibe el banco)
        uint256 raised;       // USDT recaudado (neto)
        address bankAddress;
        bool funded;
        bool active;
    }

    uint256 public propertyCount;

    mapping(uint256 => Property) public properties;
    // propertyId => investor => monto neto invertido
    mapping(uint256 => mapping(address => uint256)) public investments;
    // propertyId => lista de inversores
    mapping(uint256 => address[]) private investorList;
    mapping(uint256 => mapping(address => bool)) private hasInvested;

    // Rewards: pool acumulado por propiedad y lo ya reclamado por cada inversor
    mapping(uint256 => uint256) public rewardsPool;
    mapping(uint256 => mapping(address => uint256)) public claimedRewards;

    event PropertyListed(
        uint256 indexed propertyId,
        string name,
        uint256 totalPrice,
        address bankAddress
    );
    event InvestmentMade(
        uint256 indexed propertyId,
        address indexed investor,
        uint256 netAmount,
        uint256 totalRaised
    );
    event PropertyFunded(
        uint256 indexed propertyId,
        address indexed bank,
        uint256 totalAmount,
        uint256 investorCount
    );
    event RewardsClaimed(
        uint256 indexed propertyId,
        address indexed investor,
        uint256 amount
    );

    constructor(address _usdt) Ownable(msg.sender) {
        usdt = IERC20(_usdt);
        treasury = msg.sender; // por defecto el deployer; se puede cambiar con setTreasury
    }

    function setTreasury(address _treasury) external onlyOwner {
        require(_treasury != address(0), "Direccion invalida");
        treasury = _treasury;
    }

    // El banco/owner lista una propiedad
    function listProperty(
        string memory _name,
        string memory _location,
        string memory _imageURI,
        uint256 _totalPrice,
        address _bankAddress
    ) external onlyOwner returns (uint256) {
        require(_totalPrice > 0, "Precio debe ser mayor a 0");
        require(_bankAddress != address(0), "Direccion banco invalida");

        uint256 id = ++propertyCount;
        properties[id] = Property({
            id: id,
            name: _name,
            location: _location,
            imageURI: _imageURI,
            totalPrice: _totalPrice,
            raised: 0,
            bankAddress: _bankAddress,
            funded: false,
            active: true
        });

        emit PropertyListed(id, _name, _totalPrice, _bankAddress);
        return id;
    }

    /**
     * Inversor llama con el monto BRUTO que quiere pagar.
     * El contrato calcula:
     *   platformFee = grossAmount * 1%  → treasury
     *   holdersFee  = grossAmount * 1%  → rewardsPool
     *   netAmount   = grossAmount * 98% → raised + ownership
     */
    function invest(uint256 _propertyId, uint256 _grossAmount) external nonReentrant {
        Property storage prop = properties[_propertyId];
        require(prop.active, "Propiedad no activa");
        require(!prop.funded, "Propiedad ya financiada");
        require(_grossAmount > 0, "Monto debe ser mayor a 0");

        uint256 platformFee = (_grossAmount * PLATFORM_FEE_BPS) / 10_000;
        uint256 holdersFee  = (_grossAmount * HOLDERS_FEE_BPS)  / 10_000;
        uint256 netAmount   = _grossAmount - platformFee - holdersFee;

        // Ajustar si el neto supera lo que falta
        uint256 remaining = prop.totalPrice - prop.raised;
        if (netAmount > remaining) {
            // Recalcular proporcional para no cobrar fees de mas
            uint256 excessNet = netAmount - remaining;
            netAmount   = remaining;
            // devolvemos el exceso al inversor (simplificado: reducimos lo que pedimos)
            uint256 adjustedGross = (netAmount * 10_000) / (10_000 - PLATFORM_FEE_BPS - HOLDERS_FEE_BPS);
            platformFee = (adjustedGross * PLATFORM_FEE_BPS) / 10_000;
            holdersFee  = (adjustedGross * HOLDERS_FEE_BPS)  / 10_000;
            _grossAmount = adjustedGross;
            // silencia warning de variable no usada
            excessNet;
        }

        require(
            usdt.transferFrom(msg.sender, address(this), _grossAmount),
            "Transferencia USDT fallida"
        );

        // Distribuir fees
        require(usdt.transfer(treasury, platformFee), "Fee plataforma fallido");
        rewardsPool[_propertyId] += holdersFee;

        // Registrar inversion neta
        if (!hasInvested[_propertyId][msg.sender]) {
            investorList[_propertyId].push(msg.sender);
            hasInvested[_propertyId][msg.sender] = true;
        }
        investments[_propertyId][msg.sender] += netAmount;
        prop.raised += netAmount;

        emit InvestmentMade(_propertyId, msg.sender, netAmount, prop.raised);

        // Si se llego al 100%, liberar fondos al banco
        if (prop.raised >= prop.totalPrice) {
            prop.funded = true;
            require(
                usdt.transfer(prop.bankAddress, prop.totalPrice),
                "Transferencia al banco fallida"
            );
            emit PropertyFunded(
                _propertyId,
                prop.bankAddress,
                prop.totalPrice,
                investorList[_propertyId].length
            );
        }
    }

    /**
     * Holder reclama su parte del pool de rewards.
     * Solo disponible cuando la propiedad esta 100% financiada.
     */
    function claimRewards(uint256 _propertyId) external nonReentrant {
        Property storage prop = properties[_propertyId];
        require(prop.funded, "Propiedad no financiada aun");

        uint256 bps = _getOwnershipBps(_propertyId, msg.sender);
        require(bps > 0, "Sin participacion en esta propiedad");

        uint256 entitled  = (rewardsPool[_propertyId] * bps) / 10_000;
        uint256 already   = claimedRewards[_propertyId][msg.sender];
        uint256 claimable = entitled - already;

        require(claimable > 0, "Sin rewards pendientes");

        claimedRewards[_propertyId][msg.sender] += claimable;
        require(usdt.transfer(msg.sender, claimable), "Claim fallido");

        emit RewardsClaimed(_propertyId, msg.sender, claimable);
    }

    // --- Vistas ---

    function _getOwnershipBps(uint256 _propertyId, address _investor) internal view returns (uint256) {
        Property storage prop = properties[_propertyId];
        if (prop.totalPrice == 0) return 0;
        return (investments[_propertyId][_investor] * 10_000) / prop.totalPrice;
    }

    function getOwnershipBps(uint256 _propertyId, address _investor) external view returns (uint256) {
        return _getOwnershipBps(_propertyId, _investor);
    }

    /**
     * Rewards acumulados que le corresponden a un inversor (claimados o no).
     * Util para mostrar APR acumulado en el frontend antes del 100%.
     */
    function getAccruedRewards(uint256 _propertyId, address _investor) external view returns (uint256) {
        uint256 bps = _getOwnershipBps(_propertyId, _investor);
        if (bps == 0) return 0;
        return (rewardsPool[_propertyId] * bps) / 10_000;
    }

    /**
     * Rewards disponibles para claim (acumulados menos ya reclamados).
     */
    function getClaimableRewards(uint256 _propertyId, address _investor) external view returns (uint256) {
        uint256 bps = _getOwnershipBps(_propertyId, _investor);
        if (bps == 0) return 0;
        uint256 entitled = (rewardsPool[_propertyId] * bps) / 10_000;
        uint256 already  = claimedRewards[_propertyId][_investor];
        return entitled > already ? entitled - already : 0;
    }

    function getInvestors(uint256 _propertyId) external view returns (address[] memory) {
        return investorList[_propertyId];
    }

    function getFundingPercent(uint256 _propertyId) external view returns (uint256) {
        Property storage prop = properties[_propertyId];
        if (prop.totalPrice == 0) return 0;
        return (prop.raised * 100) / prop.totalPrice;
    }

    function getAllProperties() external view returns (Property[] memory) {
        Property[] memory result = new Property[](propertyCount);
        for (uint256 i = 1; i <= propertyCount; i++) {
            result[i - 1] = properties[i];
        }
        return result;
    }

    function deactivateProperty(uint256 _propertyId) external onlyOwner {
        properties[_propertyId].active = false;
    }
}
