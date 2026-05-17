"use client";

import Link from "next/link";
import { assetPath } from "@/lib/assets";

interface Property {
  id: bigint;
  name: string;
  location: string;
  imageURI: string;
  totalPrice: bigint;
  raised: bigint;
  funded: boolean;
  active: boolean;
}

function formatUSDT(amount: bigint): string {
  return (Number(amount) / 1_000_000).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

// Slight rotation alternates per card index for scrapbook feel
const ROTATIONS = ["-rotate-1", "rotate-1", "-rotate-0.5", "rotate-0.5"];
const BG_COLORS = ["#fff0f7", "#f0fdf6", "#fff7ec", "#f3eafc"];

export function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const percent =
    property.totalPrice > 0n
      ? Number((property.raised * 100n) / property.totalPrice)
      : 0;

  const remaining = property.totalPrice - property.raised;
  const rot = index % 2 === 0 ? "-1deg" : "1deg";
  const bg = BG_COLORS[index % BG_COLORS.length];

  return (
    <Link href={`/property/${property.id}`}>
      <div
        className="card-scrap overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1"
        style={{
          background: bg,
          transform: `rotate(${rot})`,
          transition: "transform 0.2s, box-shadow 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = "rotate(0deg) translateY(-4px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "6px 6px 0 var(--ink)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = `rotate(${rot})`;
          (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 var(--ink)";
        }}
      >
        {/* Tape strip at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-5 rounded-sm opacity-80 -rotate-3" style={{
          background: "rgba(236,155,196,0.7)",
          border: "1px solid rgba(58,38,87,0.3)",
        }} />

        <div className="relative h-44 overflow-hidden" style={{ borderBottom: "2.5px solid var(--ink)" }}>
          <img
            src={property.imageURI}
            alt={property.name}
            className="w-full h-full object-cover"
          />
          {property.funded && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(58,38,87,0.55)" }}>
              <span className="font-caveat font-bold text-lg px-4 py-1 rounded-full" style={{
                background: "var(--mint)",
                border: "2px solid var(--ink)",
                color: "var(--ink)",
                boxShadow: "2px 2px 0 var(--ink)",
              }}>
                ✓ Financiada
              </span>
            </div>
          )}
          {/* Avalanche badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full" style={{
            background: "rgba(255,247,236,0.92)",
            border: "1.5px solid var(--ink)",
            boxShadow: "1px 1px 0 var(--ink)",
          }}>
            <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" className="w-3.5 h-3.5 object-contain" />
            <span className="text-xs" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink)" }}>Fuji</span>
          </div>
        </div>

        <div className="p-4 pt-5">
          <h3 className="font-caveat font-bold text-xl mb-0.5" style={{ color: "var(--ink)" }}>{property.name}</h3>
          <p className="text-sm mb-4" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>
            📍 {property.location}
          </p>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>
              <span>Financiado</span>
              <span className="font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "var(--ink)" }}>{percent}%</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(58,38,87,0.12)", border: "1.5px solid var(--ink)" }}>
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(percent, 100)}%`,
                  background: property.funded ? "var(--mint-dk)" : "var(--pink-dk)",
                }}
              />
            </div>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>Valor total</p>
              <p className="font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: "1.25rem", color: "var(--ink)" }}>
                ${formatUSDT(property.totalPrice)} USDT
              </p>
            </div>
            {!property.funded && (
              <div className="text-right">
                <p className="text-xs" style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)" }}>Disponible</p>
                <p className="font-bold" style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: "var(--pink-dk)" }}>
                  ${formatUSDT(remaining)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
