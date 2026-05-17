"use client";

import { useState } from "react";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
  useReadContract,
} from "wagmi";
import {
  BRICKCHAIN_ADDRESS,
  BRICKCHAIN_ABI,
  USDT_ADDRESS,
  USDT_ABI,
} from "@/lib/contracts";
import Link from "next/link";
import { assetPath } from "@/lib/assets";

interface BuyModalProps {
  propertyId: bigint;
  propertyName: string;
  totalPrice: bigint;
  raised: bigint;
  onClose: () => void;
}

export function BuyModal({
  propertyId,
  propertyName,
  totalPrice,
  raised,
  onClose,
}: BuyModalProps) {
  const { address } = useAccount();
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"input" | "approve" | "invest" | "done">("input");

  const amountUsdt = amount ? BigInt(Math.floor(parseFloat(amount) * 1_000_000)) : 0n;
  const remaining = totalPrice - raised;
  const percentToBuy = totalPrice > 0n ? Number((amountUsdt * 10000n) / totalPrice) / 100 : 0;

  const { data: allowance } = useReadContract({
    address: USDT_ADDRESS,
    abi: USDT_ABI,
    functionName: "allowance",
    args: [address!, BRICKCHAIN_ADDRESS],
    query: { enabled: !!address },
  });

  const { data: usdtBalance } = useReadContract({
    address: USDT_ADDRESS,
    abi: USDT_ABI,
    functionName: "balanceOf",
    args: [address!],
    query: { enabled: !!address },
  });

  const { writeContract: approveWrite, data: approveTxHash, error: approveError } = useWriteContract();
  const { writeContract: investWrite, data: investTxHash, error: investError } = useWriteContract();

  const { isLoading: approveLoading, isSuccess: approveSuccess } =
    useWaitForTransactionReceipt({ hash: approveTxHash });

  const { isLoading: investLoading, isSuccess: investSuccess } =
    useWaitForTransactionReceipt({ hash: investTxHash });

  const needsApproval = !allowance || allowance < amountUsdt;
  const balance = usdtBalance ? Number(usdtBalance) / 1_000_000 : 0;
  const txError = approveError || investError;

  function handleApprove() {
    setStep("approve");
    approveWrite({
      address: USDT_ADDRESS,
      abi: USDT_ABI,
      functionName: "approve",
      args: [BRICKCHAIN_ADDRESS, amountUsdt],
    });
  }

  function handleInvest() {
    setStep("invest");
    investWrite({
      address: BRICKCHAIN_ADDRESS,
      abi: BRICKCHAIN_ABI,
      functionName: "invest",
      args: [propertyId, amountUsdt],
    });
  }

  // Success state
  if (investSuccess) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(58,38,87,0.55)", backdropFilter: "blur(6px)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div style={{
          width: "100%",
          maxWidth: 440,
          background: "var(--paper)",
          border: "3px solid var(--ink)",
          borderRadius: 18,
          boxShadow: "8px 8px 0 var(--ink)",
          overflow: "hidden",
          backgroundImage: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}>
          {/* Header */}
          <div style={{ background: "var(--mint)", borderBottom: "2px solid var(--ink)", padding: "14px 22px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
              ))}
            </div>
            <h2 className="font-caveat" style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--ink)", flex: 1, textAlign: "center" }}>
              Inversion exitosa
            </h2>
            <button onClick={onClose} style={{
              cursor: "pointer", background: "#ff8da3", border: "2px solid var(--ink)",
              color: "var(--ink)", fontFamily: "'Patrick Hand', cursive", fontWeight: 700,
              width: 28, height: 28, borderRadius: "50%", fontSize: "0.9rem",
              boxShadow: "2px 2px 0 var(--ink)", transition: "transform 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.transform = "rotate(90deg)"}
            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.transform = "none"}
            >✕</button>
          </div>

          {/* Body */}
          <div style={{ padding: "32px 28px", textAlign: "center" }}>
            <div style={{ fontSize: "4rem", marginBottom: 12 }}>🏠</div>
            <p className="font-caveat" style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--ink)", marginBottom: 8 }}>
              Ya eres dueno de una fraccion
            </p>
            <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "1rem", color: "var(--ink-soft)", marginBottom: 24, lineHeight: 1.5 }}>
              Tu participacion en <strong>{propertyName}</strong> queda registrada on-chain permanentemente.
            </p>
            <Link href="/portfolio" onClick={onClose}>
              <button className="btn-candy" style={{ background: "var(--mint)", color: "var(--ink)", fontSize: "1.3rem", fontFamily: "'Caveat', cursive", fontWeight: 700, padding: "10px 32px", boxShadow: "4px 4px 0 var(--ink)", width: "100%" }}>
                Ver mi portfolio ✦
              </button>
            </Link>
          </div>

          {/* Footer */}
          <div style={{ background: "var(--lavender)", borderTop: "2px solid var(--ink)", padding: "10px 22px", display: "flex", alignItems: "center", gap: 8 }}>
            <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
            <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>Avalanche Fuji Testnet</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(58,38,87,0.55)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        width: "100%",
        maxWidth: 480,
        background: "var(--paper)",
        border: "3px solid var(--ink)",
        borderRadius: 18,
        boxShadow: "8px 8px 0 var(--ink)",
        overflow: "hidden",
        backgroundImage: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}>

        {/* Header */}
        <div style={{ background: "var(--lavender)", borderBottom: "2px solid var(--ink)", padding: "14px 22px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
            ))}
          </div>
          <h2 className="font-caveat" style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--ink)", transform: "rotate(-1deg)", flex: 1, textAlign: "center" }}>
            Comprar fraccion 🏠
          </h2>
          <button onClick={onClose} style={{
            cursor: "pointer", background: "#ff8da3", border: "2px solid var(--ink)",
            color: "var(--ink)", fontFamily: "'Patrick Hand', cursive", fontWeight: 700,
            width: 28, height: 28, borderRadius: "50%", fontSize: "0.9rem",
            boxShadow: "2px 2px 0 var(--ink)", transition: "transform 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.transform = "rotate(90deg)"}
          onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.transform = "none"}
          >✕</button>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--cream)", borderBottom: "2px solid var(--ink)" }}>
          {[
            { val: "$" + balance.toLocaleString(), label: "Tu balance USDT" },
            { val: "$" + (Number(remaining) / 1_000_000).toLocaleString(), label: "Disponible" },
          ].map(({ val, label }, i, arr) => (
            <div key={label} style={{ padding: "12px 18px", borderRight: i < arr.length - 1 ? "2px dashed var(--ink-soft)" : "none" }}>
              <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.35rem", color: "var(--pink-dk)", fontWeight: 700 }}>{val}</p>
              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: "22px" }}>

          {/* Property name */}
          <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "1rem", color: "var(--ink-soft)", marginBottom: 16 }}>
            Invirtiendo en: <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: "1.15rem", color: "var(--ink)" }}>{propertyName}</span>
          </p>

          {/* Input */}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)", display: "block", marginBottom: 8 }}>
              Monto a invertir (USDT)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1000"
              style={{
                width: "100%",
                background: "var(--cream)",
                border: "2.5px solid var(--ink)",
                borderRadius: 10,
                padding: "10px 14px",
                fontFamily: "'VT323', monospace",
                fontSize: "1.6rem",
                color: "var(--ink)",
                boxShadow: "3px 3px 0 var(--ink)",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            {amount && (
              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.88rem", color: "var(--pink-dk)", marginTop: 6 }}>
                = {percentToBuy.toFixed(2)}% del inmueble
              </p>
            )}
          </div>

          {/* Quick amounts */}
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            {[100, 500, 1000, 5000].map((val) => (
              <button
                key={val}
                onClick={() => setAmount(String(val))}
                className="btn-candy"
                style={{
                  flex: 1,
                  background: amount === String(val) ? "var(--pink)" : "var(--cream)",
                  color: "var(--ink)",
                  fontSize: "1rem",
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 700,
                  padding: "6px 4px",
                  boxShadow: "2px 2px 0 var(--ink)",
                }}
              >
                ${val}
              </button>
            ))}
          </div>

          {/* Info rows */}
          {[
            { label: "Monto", val: amount ? "$" + Number(amount).toLocaleString() + " USDT" : "—" },
            { label: "Tu porcentaje", val: amount ? percentToBuy.toFixed(2) + "%" : "—" },
            { label: "Red", val: "Avalanche Fuji" },
          ].map(({ label, val }) => (
            <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1.5px dashed var(--ink-soft)" }}>
              <span style={{ fontFamily: "'Patrick Hand', cursive", color: "var(--ink-soft)", fontSize: "0.95rem" }}>{label}</span>
              <span style={{ fontFamily: "'VT323', monospace", color: "var(--pink-dk)", fontSize: "1.1rem", fontWeight: 700 }}>{val}</span>
            </div>
          ))}

          {/* Buttons */}
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
            {needsApproval ? (
              <button
                onClick={handleApprove}
                disabled={!amount || approveLoading || approveSuccess}
                className="btn-candy"
                style={{
                  width: "100%",
                  background: approveSuccess ? "var(--mint)" : "var(--lavender)",
                  color: "var(--ink)",
                  fontSize: "1.3rem",
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 700,
                  padding: "12px",
                  boxShadow: "4px 4px 0 var(--ink)",
                  justifyContent: "center",
                  opacity: (!amount || approveLoading) ? 0.6 : 1,
                }}
              >
                {approveLoading ? "Aprobando..." : approveSuccess ? "✓ Aprobado" : "Aprobar USDT"}
              </button>
            ) : null}

            {(!needsApproval || approveSuccess) && (
              <button
                onClick={handleInvest}
                disabled={!amount || investLoading || (needsApproval && !approveSuccess)}
                className="btn-candy"
                style={{
                  width: "100%",
                  background: "var(--pink)",
                  color: "var(--ink)",
                  fontSize: "1.3rem",
                  fontFamily: "'Caveat', cursive",
                  fontWeight: 700,
                  padding: "12px",
                  boxShadow: "4px 4px 0 var(--ink)",
                  justifyContent: "center",
                  opacity: (!amount || investLoading) ? 0.6 : 1,
                }}
              >
                {investLoading ? "Confirmando..." : "Confirmar inversion 🏠"}
              </button>
            )}
          </div>

          {txError && (
            <div style={{ background: "#fff0f0", border: "2px solid #ff8da3", borderRadius: 10, padding: "8px 12px", marginTop: 8 }}>
              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "#c0392b", lineHeight: 1.4 }}>
                {txError.message.includes("User rejected") || txError.message.includes("user rejected")
                  ? "Transaccion rechazada en MetaMask."
                  : txError.message.includes("insufficient funds") || txError.message.includes("gas")
                  ? "Sin AVAX suficiente para gas. Consigue AVAX en faucet.avax.network"
                  : txError.message.includes("chain") || txError.message.includes("network")
                  ? "Cambia MetaMask a Avalanche Fuji Testnet (chain 43113)"
                  : "Error: " + txError.message.slice(0, 80)}
              </p>
            </div>
          )}
          <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)", textAlign: "center", marginTop: 12, lineHeight: 1.4 }}>
            Tu fraccion queda registrada on-chain permanentemente en Avalanche
          </p>
        </div>

        {/* Footer */}
        <div style={{ background: "var(--lavender)", borderTop: "2px solid var(--ink)", padding: "10px 22px", display: "flex", alignItems: "center", gap: 8 }}>
          <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
          <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>Brick Protocol — Avalanche Fuji Testnet</span>
        </div>
      </div>
    </div>
  );
}
