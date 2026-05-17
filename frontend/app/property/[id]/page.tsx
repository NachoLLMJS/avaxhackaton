"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useReadContract, useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { Header } from "@/components/Header";
import { BuyModal } from "@/components/BuyModal";
import {
  BRICKCHAIN_ADDRESS,
  BRICKCHAIN_ABI,
  MOCK_PROPERTIES,
} from "@/lib/contracts";
import Link from "next/link";
import { assetPath } from "@/lib/assets";

function formatUSDT(amount: bigint): string {
  return (Number(amount) / 1_000_000).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export default function PropertyPage() {
  const { id } = useParams();
  const { address } = useAccount();
  const [showModal, setShowModal] = useState(false);

  const propertyId = BigInt(id as string);
  const isContractDeployed =
    BRICKCHAIN_ADDRESS !== "0x0000000000000000000000000000000000000000";

  const { data: allProperties } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getAllProperties",
    query: { enabled: isContractDeployed },
  });
  const contractProperty = allProperties?.find((p) => p.id === propertyId);

  const { data: ownershipBps } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getOwnershipBps",
    args: [propertyId, address!],
    query: { enabled: isContractDeployed && !!address },
  });

  const { data: investors } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getInvestors",
    args: [propertyId],
    query: { enabled: isContractDeployed },
  });

  const { data: accruedRewards } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getAccruedRewards",
    args: [propertyId, address!],
    query: { enabled: isContractDeployed && !!address },
  });

  const { data: claimableRewards } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getClaimableRewards",
    args: [propertyId, address!],
    query: { enabled: isContractDeployed && !!address },
  });

  const { writeContract: claimWrite, data: claimTxHash } = useWriteContract();
  const { isLoading: claimLoading, isSuccess: claimSuccess } = useWaitForTransactionReceipt({ hash: claimTxHash });

  const mockProperty = MOCK_PROPERTIES.find((p) => p.id === propertyId);
  const property = contractProperty ?? mockProperty;

  if (!property) {
    return (
      <div className="min-h-screen relative z-10">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>
          Propiedad no encontrada. <Link href="/" style={{ color: "var(--pink-dk)", textDecoration: "underline" }}>Volver</Link>
        </div>
      </div>
    );
  }

  const percent = property.totalPrice > 0n ? Number((property.raised * 100n) / property.totalPrice) : 0;
  const ownershipPercent = ownershipBps ? Number(ownershipBps) / 100 : 0;
  const myInvestment = ownershipBps ? (Number(property.totalPrice) * Number(ownershipBps)) / 10_000 / 1_000_000 : 0;
  const accruedUSDT = accruedRewards ? Number(accruedRewards) / 1_000_000 : 0;
  const claimableUSDT = claimableRewards ? Number(claimableRewards) / 1_000_000 : 0;

  return (
    <div className="min-h-screen relative z-10">
      <Header />

      <div className="max-w-4xl mx-auto px-4 py-8">

        <Link href="/" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)", fontSize: "1rem", marginBottom: 20, display: "inline-block" }}>
          ← Volver a propiedades
        </Link>

        {/* Vault window */}
        <div style={{
          background: "var(--paper)",
          border: "3px solid var(--ink)",
          borderRadius: 18,
          boxShadow: "8px 8px 0 var(--ink)",
          overflow: "hidden",
          backgroundImage: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}>

          {/* Header bar */}
          <div style={{ background: "var(--lavender)", borderBottom: "2px solid var(--ink)", padding: "12px 22px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
              ))}
            </div>
            <h1 className="font-caveat" style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--ink)", transform: "rotate(-1deg)" }}>
              {property.name}
            </h1>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
              <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
              <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>Fuji Testnet</span>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", background: "var(--cream)", borderBottom: "2px solid var(--ink)" }}>
            {[
              { val: percent + "%", label: "Financiado" },
              { val: "$" + formatUSDT(property.raised), label: "Recaudado" },
              { val: "$" + formatUSDT(property.totalPrice), label: "Objetivo" },
              { val: investors ? String(investors.length) : "—", label: "Inversores" },
            ].map(({ val, label }, i, arr) => (
              <div key={label} style={{ padding: "12px 16px", borderRight: i < arr.length - 1 ? "2px dashed var(--ink-soft)" : "none" }}>
                <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.35rem", color: "var(--pink-dk)", fontWeight: 700 }}>{val}</p>
                <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Body: 2 cols */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>

            {/* Imagen */}
            <div style={{ borderRight: "2px solid var(--ink)", position: "relative" }}>
              <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
                <img src={property.imageURI} alt={property.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {property.funded && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(58,38,87,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="font-caveat" style={{ fontSize: "1.4rem", fontWeight: 700, background: "var(--mint)", border: "2px solid var(--ink)", borderRadius: 99, padding: "4px 18px", color: "var(--ink)", boxShadow: "2px 2px 0 var(--ink)" }}>✓ Financiada</span>
                  </div>
                )}
              </div>
              <div style={{ padding: "16px 18px" }}>
                <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)", marginBottom: 12 }}>
                  📍 {property.location}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1.5px dashed var(--ink-soft)" }}>
                  <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>Red</span>
                  <span style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "var(--ink)" }}>Avalanche Fuji</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1.5px dashed var(--ink-soft)" }}>
                  <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>Contrato</span>
                  <a
                    href="https://testnet.avascan.info/blockchain/c/token/0x4e4bF88611fc79E436137634917645Ca86F7dE77"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "var(--pink-dk)", textDecoration: "underline" }}
                  >
                    {BRICKCHAIN_ADDRESS.slice(0, 10)}...
                  </a>
                </div>
              </div>
            </div>

            {/* Mint panel */}
            <div style={{ padding: "22px 22px 18px", display: "flex", flexDirection: "column", gap: 0 }}>

              {/* Progress bar */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)" }}>Progreso de financiacion</span>
                  <span style={{ fontFamily: "'VT323', monospace", fontSize: "1.2rem", color: "var(--ink)", fontWeight: 700 }}>{percent}%</span>
                </div>
                <div style={{ height: 14, background: "rgba(58,38,87,0.1)", border: "2px solid var(--ink)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: Math.min(percent, 100) + "%", background: property.funded ? "var(--mint-dk)" : "var(--pink-dk)", borderRadius: 99, transition: "width 0.5s" }} />
                </div>
              </div>

              {/* Mint rows */}
              {[
                { label: "Precio total", val: "$" + formatUSDT(property.totalPrice) + " USDT" },
                { label: "Recaudado", val: "$" + formatUSDT(property.raised) + " USDT" },
                { label: "Disponible", val: "$" + formatUSDT(property.totalPrice - property.raised) + " USDT" },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1.5px dashed var(--ink-soft)" }}>
                  <span style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)", fontSize: "1rem" }}>{label}</span>
                  <span style={{ fontFamily: "'VT323', monospace", color: "var(--pink-dk)", fontSize: "1.15rem", fontWeight: 700 }}>{val}</span>
                </div>
              ))}

              {/* Tu participacion */}
              {address && ownershipPercent > 0 && (
                <div style={{ background: "#f0fdf6", border: "2px solid var(--ink)", borderRadius: 12, padding: "10px 14px", margin: "12px 0", boxShadow: "2px 2px 0 var(--ink)" }}>
                  <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)", marginBottom: 4 }}>Tu participacion</p>
                  <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.6rem", color: "var(--mint-dk)", fontWeight: 700 }}>{ownershipPercent.toFixed(2)}%</p>
                  <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>${myInvestment.toLocaleString()} USDT invertidos</p>
                  {accruedUSDT > 0 && (
                    <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1.5px dashed var(--ink-soft)" }}>
                      <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)", marginBottom: 2 }}>
                        Rewards acumulados (1% fee de inversiones)
                      </p>
                      <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.25rem", color: "var(--pink-dk)", fontWeight: 700 }}>
                        ${accruedUSDT.toFixed(4)} USDT
                      </p>
                      {property.funded && claimableUSDT > 0 && (
                        <button
                          onClick={() => claimWrite({ address: BRICKCHAIN_ADDRESS, abi: BRICKCHAIN_ABI, functionName: "claimRewards", args: [propertyId] })}
                          disabled={claimLoading || claimSuccess}
                          className="btn-candy"
                          style={{ marginTop: 8, background: "var(--mint)", color: "var(--ink)", fontSize: "1rem", fontFamily: "'Caveat', cursive", fontWeight: 700, padding: "6px 16px", boxShadow: "2px 2px 0 var(--ink)", width: "100%", justifyContent: "center", opacity: claimLoading ? 0.6 : 1 }}
                        >
                          {claimSuccess ? "✓ Reclamado" : claimLoading ? "Reclamando..." : `Reclamar $${claimableUSDT.toFixed(4)} USDT`}
                        </button>
                      )}
                      {!property.funded && (
                        <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 4 }}>
                          Disponible para claim al llegar al 100%
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Boton */}
              {!property.funded ? (
                <button
                  onClick={() => setShowModal(true)}
                  className="btn-candy"
                  style={{ width: "100%", background: "var(--pink)", color: "var(--ink)", fontSize: "1.4rem", fontFamily: "'Caveat', cursive", fontWeight: 700, padding: "12px", marginTop: 14, justifyContent: "center", boxShadow: "4px 4px 0 var(--ink)" }}
                >
                  Comprar fraccion 🏠
                </button>
              ) : (
                <div className="font-caveat" style={{ width: "100%", background: "var(--mint)", border: "2.5px solid var(--ink)", borderRadius: 99, padding: "12px", marginTop: 14, textAlign: "center", fontSize: "1.3rem", fontWeight: 700, color: "var(--ink)", boxShadow: "4px 4px 0 var(--ink)" }}>
                  ✓ Propiedad financiada
                </div>
              )}

              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)", textAlign: "center", marginTop: 10, lineHeight: 1.4 }}>
                Al llegar al 100% el smart contract libera los fondos al banco automaticamente
              </p>
            </div>
          </div>

          {/* Footer */}
          <div style={{ background: "var(--lavender)", borderTop: "2px solid var(--ink)", padding: "10px 22px", display: "flex", alignItems: "center", gap: 10 }}>
            <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
            <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>Brick Protocol — Tokenizacion inmobiliaria en Avalanche</span>
          </div>
        </div>
      </div>

      {showModal && (
        <BuyModal
          propertyId={propertyId}
          propertyName={property.name}
          totalPrice={property.totalPrice}
          raised={property.raised}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
