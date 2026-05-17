"use client";

import { useReadContract } from "wagmi";
import { Header } from "@/components/Header";
import { PropertyCard } from "@/components/PropertyCard";
import { BRICKCHAIN_ADDRESS, BRICKCHAIN_ABI, MOCK_PROPERTIES } from "@/lib/contracts";
import { assetPath } from "@/lib/assets";

export default function Home() {
  const { data: properties, isLoading } = useReadContract({
    address: BRICKCHAIN_ADDRESS,
    abi: BRICKCHAIN_ABI,
    functionName: "getAllProperties",
  });

  const isContractDeployed =
    BRICKCHAIN_ADDRESS !== "0x0000000000000000000000000000000000000000";
  const onChain = properties ?? [];
  const displayProperties = [
    ...MOCK_PROPERTIES,
    ...onChain.filter(cp => !MOCK_PROPERTIES.some(mp => mp.id === cp.id)),
  ];

  return (
    <div className="min-h-screen relative z-10">
      <Header />

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 pt-14 pb-8 text-center">

        {/* Avax badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6" style={{
          background: "var(--mint)",
          border: "2px solid var(--ink)",
          boxShadow: "2px 2px 0 var(--ink)",
          fontFamily: "'Patrick Hand', cursive",
          color: "var(--ink)",
          transform: "rotate(-1deg)",
        }}>
          <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: "var(--avax-red)" }} />
          <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" className="w-4 h-4 object-contain" />
          <span className="text-sm">Avalanche Fuji Testnet</span>
        </div>

        <h1 className="font-caveat font-bold mb-4" style={{
          fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
          color: "var(--ink)",
          lineHeight: 1.05,
        }}>
          Invierte en bienes raices
          <br />
          <span style={{
            color: "var(--pink-dk)",
            background: "linear-gradient(180deg, transparent 60%, rgba(236,155,196,0.4) 60%)",
            padding: "0 8px",
          }}>
            desde $100 USDT
          </span>
        </h1>

        <p className="text-lg max-w-xl mx-auto mb-10" style={{
          fontFamily: "'Patrick Hand', cursive",
          color: "var(--ink-soft)",
          lineHeight: 1.6,
        }}>
          Compra fracciones tokenizadas de inmuebles bancarios. Al llegar al 100%,
          el banco recibe los fondos automaticamente y tu fraccion queda registrada on-chain.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-4 justify-center mb-14">
          {[
            { val: String(displayProperties.length), label: "Propiedades activas", bg: "#fff0f7", rot: "-2deg" },
            { val: "$0", label: "Comision agencias", bg: "#f0fdf6", rot: "1.5deg" },
            { val: "100%", label: "Transparente on-chain", bg: "#fff7ec", rot: "-1deg" },
            { val: "~1s", label: "Liquidacion Avalanche", bg: "#f3eafc", rot: "2deg" },
          ].map(({ val, label, bg, rot }) => (
            <div key={label} className="px-5 py-3 card-scrap text-center" style={{ background: bg, transform: `rotate(${rot})`, minWidth: 110 }}>
              <p className="font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: "1.8rem", color: "var(--ink)" }}>{val}</p>
              <p className="text-xs" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Listings */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="font-caveat font-bold text-3xl mb-8" style={{ color: "var(--ink)", transform: "rotate(-0.5deg)" }}>
          Propiedades disponibles ✦
        </h2>

        {isLoading && isContractDeployed ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-scrap h-72 animate-pulse" style={{ background: "#f3eafc" }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProperties
              .filter((p) => p.active)
              .map((property, i) => (
                <PropertyCard key={String(property.id)} property={property} index={i} />
              ))}
          </div>
        )}

        {displayProperties.length === 0 && !isLoading && (
          <div className="text-center py-20" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>
            No hay propiedades activas aun.
          </div>
        )}
      </div>
    </div>
  );
}
