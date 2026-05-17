"use client";

import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import {
  BRICKCHAIN_ADDRESS,
  BRICKCHAIN_ABI,
  USDT_ADDRESS,
  USDT_ABI,
  MOCK_PROPERTIES,
} from "@/lib/contracts";
import Link from "next/link";
import { assetPath } from "@/lib/assets";

export default function PortfolioPage() {
  const { address, isConnected } = useAccount();
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<"inversiones" | "historial">("inversiones");

  useEffect(() => { setMounted(true); }, []);

  const isContractDeployed =
    BRICKCHAIN_ADDRESS !== "0x0000000000000000000000000000000000000000";

  const { data: properties } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getAllProperties",
    query: { enabled: isContractDeployed },
  });

  const { data: usdtBalance } = useReadContract({
    address: USDT_ADDRESS,
    abi: USDT_ABI,
    functionName: "balanceOf",
    args: [address!],
    query: { enabled: !!address && isContractDeployed },
  });

  const { writeContract: faucetWrite, isPending: faucetPending } = useWriteContract();

  const onChain = properties ?? [];
  const displayProperties = [
    ...MOCK_PROPERTIES,
    ...onChain.filter(cp => !MOCK_PROPERTIES.some(mp => mp.id === cp.id)),
  ];
  const balance = usdtBalance ? Number(usdtBalance) / 1_000_000 : 0;
  const connected = mounted && isConnected;

  const fundedProps = displayProperties.filter((p) => p.funded).length;
  const activeProps = displayProperties.filter((p) => !p.funded && p.active).length;
  const balanceStr = connected ? ("$" + balance.toLocaleString()) : "—";

  const stats = [
    { val: balanceStr, label: "Balance USDT" },
    { val: String(displayProperties.length), label: "Propiedades" },
    { val: String(activeProps), label: "En financiacion" },
    { val: String(fundedProps), label: "Financiadas" },
  ];

  return (
    <div className="min-h-screen relative z-10">
      <Header />

      <div className="max-w-3xl mx-auto px-4 py-12">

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
          <div style={{
            background: "var(--lavender)",
            borderBottom: "2px solid var(--ink)",
            padding: "14px 22px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap" as const,
          }}>
            {/* Traffic dots */}
            <div style={{ display: "flex", gap: 6 }}>
              {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
              ))}
            </div>

            <h1 className="font-caveat" style={{ fontSize: "1.7rem", fontWeight: 700, color: "var(--ink)", transform: "rotate(-1.5deg)" }}>
              Mi Portfolio ✦
            </h1>

            {connected && (
              <span style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.75rem",
                background: "var(--cream)",
                border: "1.5px solid var(--ink)",
                borderRadius: 99,
                padding: "2px 10px",
                color: "var(--ink-soft)",
                boxShadow: "1px 1px 0 var(--ink)",
              }}>
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </span>
            )}

            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
              <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 18, height: 18, objectFit: "contain" }} />
              <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>Fuji Testnet</span>
            </div>
          </div>

          {/* Stats row */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            background: "var(--cream)",
            borderBottom: "2px solid var(--ink)",
          }}>
            {stats.map(({ val, label }, i, arr) => (
              <div key={label} style={{
                padding: "12px 18px",
                borderRight: i < arr.length - 1 ? "2px dashed var(--ink-soft)" : "none",
              }}>
                <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.35rem", color: "var(--pink-dk)", fontWeight: 700 }}>
                  {connected || i > 0 ? val : "—"}
                </p>
                <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{
            display: "flex",
            gap: 12,
            padding: "14px 22px 0",
            borderBottom: "2px solid var(--ink)",
            background: "var(--lavender)",
          }}>
            {(["inversiones", "historial"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{
                fontFamily: "'Caveat', cursive",
                fontSize: "1.2rem",
                fontWeight: 700,
                padding: "6px 22px",
                border: "2px solid var(--ink)",
                borderBottom: tab === t ? `2px solid var(--paper)` : "2px solid var(--ink)",
                borderRadius: "14px 14px 0 0",
                background: tab === t ? "var(--paper)" : "var(--cream)",
                color: tab === t ? "var(--pink-dk)" : "var(--ink-soft)",
                cursor: "pointer",
                marginBottom: tab === t ? -2 : 0,
                transform: tab === t ? "translateY(-2px)" : "none",
                transition: "all 0.15s",
                zIndex: tab === t ? 2 : 1,
                position: "relative" as const,
              }}>
                {t === "inversiones" ? "Mis Inversiones" : "Faucet & Info"}
              </button>
            ))}
          </div>

          {/* Body */}
          <div style={{ padding: "22px", minHeight: 280 }}>

            {tab === "inversiones" && (
              <>
                <div style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "var(--pink-dk)",
                  marginBottom: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <span>✦</span>
                  <span>Propiedades</span>
                  <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
                </div>

                {!connected && mounted && (
                  <div style={{
                    textAlign: "center",
                    padding: "40px 20px",
                    fontFamily: "'Patrick Hand', cursive",
                    color: "var(--ink-soft)",
                    fontSize: "1.1rem",
                  }}>
                    Conecta tu wallet desde el boton superior para ver tus inversiones ✦
                  </div>
                )}

                {connected && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                    {displayProperties.map((prop, i) => (
                      <InvestmentRow
                        key={String(prop.id)}
                        property={prop}
                        address={address!}
                        isContractDeployed={isContractDeployed}
                        isLast={i === displayProperties.length - 1}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            {tab === "historial" && (
              <>
                <div style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "var(--pink-dk)",
                  marginBottom: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}>
                  <span>✦</span>
                  <span>Faucet & Info</span>
                  <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {/* USDT faucet */}
                  <div style={{
                    background: "var(--cream)",
                    border: "2px solid var(--ink)",
                    borderRadius: 14,
                    padding: "16px 20px",
                    boxShadow: "3px 3px 0 var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}>
                    <div>
                      <p className="font-caveat" style={{ fontSize: "1.2rem", color: "var(--ink)", fontWeight: 700 }}>
                        Testnet USDT Faucet
                      </p>
                      <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                        Pide 10,000 USDT gratis para probar la plataforma
                      </p>
                    </div>
                    {isContractDeployed ? (
                      <button
                        disabled={faucetPending}
                        onClick={() => faucetWrite({ address: USDT_ADDRESS, abi: USDT_ABI, functionName: "faucet" })}
                        className="btn-candy"
                        style={{ background: "var(--mint)", color: "var(--ink)", fontSize: "1.1rem", padding: "8px 20px", fontFamily: "'Caveat', cursive", fontWeight: 700, whiteSpace: "nowrap" as const }}
                      >
                        {faucetPending ? "Enviando..." : "Pedir USDT"}
                      </button>
                    ) : (
                      <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>
                        Disponible tras deploy
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  {[
                    { label: "Red", val: "Avalanche Fuji Testnet" },
                    { label: "Contrato", val: BRICKCHAIN_ADDRESS.slice(0, 10) + "..." },
                    { label: "USDT (mock)", val: USDT_ADDRESS.slice(0, 10) + "..." },
                  ].map(({ label, val }) => (
                    <div key={label} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom: "1.5px dashed var(--ink-soft)",
                    }}>
                      <span style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)", fontSize: "1rem" }}>{label}</span>
                      <span style={{ fontFamily: "'VT323', monospace", color: "var(--pink-dk)", fontSize: "1.1rem", fontWeight: 700 }}>{val}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div style={{
            background: "var(--lavender)",
            borderTop: "2px solid var(--ink)",
            padding: "10px 22px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}>
            <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
            <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>
              Brick Protocol — Tokenizacion inmobiliaria en Avalanche
            </span>
            <Link href="/" style={{
              marginLeft: "auto",
              fontFamily: "'Patrick Hand', cursive",
              fontSize: "0.9rem",
              color: "var(--ink)",
              background: "var(--cream)",
              border: "1.5px solid var(--ink)",
              borderRadius: 99,
              padding: "2px 12px",
              textDecoration: "none",
            }}>
              ← Propiedades
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InvestmentRow({
  property,
  address,
  isContractDeployed,
  isLast,
}: {
  property: (typeof MOCK_PROPERTIES)[0];
  address: `0x${string}`;
  isContractDeployed: boolean;
  isLast: boolean;
}) {
  const { data: ownershipBps } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getOwnershipBps",
    args: [property.id, address],
    query: { enabled: isContractDeployed && !!address },
  });

  const bps = isContractDeployed
    ? ownershipBps ?? 0n
    : property.id === 1n ? 333n : 0n;

  if (bps === 0n) return null;

  const ownershipPercent = Number(bps) / 100;
  const myValue = (Number(property.totalPrice) * Number(bps)) / 10_000 / 1_000_000;

  return (
    <Link href={`/property/${property.id}`}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 0",
        borderBottom: isLast ? "none" : "1.5px dashed var(--ink-soft)",
        cursor: "pointer",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(134,217,196,0.15)"}
      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "transparent"}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={property.imageURI}
            alt={property.name}
            style={{ width: 44, height: 44, borderRadius: 10, objectFit: "cover", border: "2px solid var(--ink)", boxShadow: "2px 2px 0 var(--ink)" }}
          />
          <div>
            <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)" }}>{property.name}</p>
            <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>📍 {property.location}</p>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem", color: "var(--pink-dk)", fontWeight: 700 }}>
            {ownershipPercent.toFixed(2)}%
          </p>
          <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>
            ${myValue.toLocaleString()} USDT
          </p>
        </div>
      </div>
    </Link>
  );
}
