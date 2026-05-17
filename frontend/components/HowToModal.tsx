"use client";

import { assetPath } from "@/lib/assets";

interface Props {
  onClose: () => void;
}

export function HowToModal({ onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(58,38,87,0.55)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        width: "100%",
        maxWidth: 720,
        maxHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        background: "var(--paper)",
        border: "3px solid var(--ink)",
        borderRadius: 18,
        boxShadow: "8px 8px 0 var(--ink)",
        overflow: "hidden",
        backgroundImage: "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}>

        {/* Header */}
        <div style={{
          background: "var(--lavender)",
          borderBottom: "2px solid var(--ink)",
          padding: "14px 22px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
            ))}
          </div>
          <h2 className="font-caveat" style={{ fontSize: "1.7rem", fontWeight: 700, color: "var(--ink)", transform: "rotate(-1deg)", flex: 1, textAlign: "center" }}>
            Como funciona Brick Protocol ✦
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

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)",
          background: "var(--cream)", borderBottom: "2px solid var(--ink)",
        }}>
          {[
            { val: "0%", label: "Comision agencias" },
            { val: "~1s", label: "Liquidacion Avalanche" },
            { val: "1%", label: "Rewards a holders" },
          ].map(({ val, label }, i, arr) => (
            <div key={label} style={{ padding: "12px 18px", borderRight: i < arr.length - 1 ? "2px dashed var(--ink-soft)" : "none" }}>
              <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem", color: "var(--pink-dk)", fontWeight: 700 }}>{val}</p>
              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px", display: "flex", flexDirection: "column", gap: 22 }}>

          {/* Los 3 actores */}
          <div>
            <p className="font-caveat" style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--pink-dk)", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span>✦</span><span>Los participantes</span>
              <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {[
                { icon: "🏦", title: "El Banco", desc: "Lista propiedades, define el precio y recibe el pago automaticamente al llegar al 100%.", bg: "#f3eafc", badge: "Institucion" },
                { icon: "📜", title: "Smart Contract", desc: "Custodia los fondos y ejecuta la liquidacion sin intervencion humana en Avalanche.", bg: "#f0fdf6", badge: "Avalanche" },
                { icon: "👤", title: "El Inversor", desc: "Compra fracciones desde $100 USDT. Su % queda registrado on-chain permanentemente.", bg: "#fff0f7", badge: "Cualquier persona" },
              ].map(({ icon, title, desc, bg, badge }) => (
                <div key={title} style={{ background: bg, border: "2px solid var(--ink)", borderRadius: 14, padding: "14px", boxShadow: "3px 3px 0 var(--ink)", textAlign: "center" }}>
                  <div style={{ fontSize: "2rem", marginBottom: 6 }}>{icon}</div>
                  <div style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.75rem", background: "var(--mint)", border: "1.5px solid var(--ink)", borderRadius: 99, padding: "1px 8px", display: "inline-block", marginBottom: 6, color: "var(--ink)" }}>{badge}</div>
                  <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{title}</p>
                  <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.85rem", color: "var(--ink-soft)", lineHeight: 1.4 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flujo */}
          <div>
            <p className="font-caveat" style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--pink-dk)", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span>✦</span><span>El flujo completo</span>
              <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { n: "01", title: "El banco lista la propiedad", desc: "Con su wallet de administrador sube el inmueble: nombre, imagen, precio en USDT y su address de cobro. El contrato se deploya en Avalanche en segundos.", bg: "#f3eafc" },
                { n: "02", title: "Inversores compran fracciones", desc: "Cualquier persona con wallet puede invertir desde $100 USDT. Se aplica un 2% de fee: 1% a la plataforma y 1% al pool de rewards de esa propiedad.", bg: "#f0fdf6" },
                { n: "03", title: "APR acumulado en tiempo real", desc: "Mientras la propiedad se financia, cada holder ve crecer sus rewards en la pagina de la propiedad. El pool se acumula con cada nueva inversion.", bg: "#fff0f7" },
                { n: "04", title: "100% — Liquidacion + claim de rewards", desc: "Al completarse, el banco recibe los fondos automaticamente. Los holders pueden reclamar su parte del pool de rewards proporcional a su % de ownership.", bg: "#f0fdf6" },
              ].map(({ n, title, desc, bg }, i, arr) => (
                <div key={n} style={{
                  display: "flex", gap: 14, alignItems: "flex-start",
                  padding: "12px 0",
                  borderBottom: i < arr.length - 1 ? "1.5px dashed var(--ink-soft)" : "none",
                }}>
                  <div style={{ width: 32, height: 32, background: i === 2 ? "var(--mint)" : "var(--lavender)", border: "2px solid var(--ink)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'VT323', monospace", fontSize: "1rem", color: "var(--ink)", fontWeight: 700, flexShrink: 0 }}>{n}</div>
                  <div>
                    <p className="font-caveat" style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--ink)", marginBottom: 2 }}>{title}</p>
                    <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)", lineHeight: 1.45 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pasos inversor */}
          <div>
            <p className="font-caveat" style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--pink-dk)", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
              <span>✦</span><span>Como invertir</span>
              <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
              {[
                { n: "01", icon: "🦊", title: "Conecta MetaMask", desc: "Pulsa Conectar Wallet en la esquina superior derecha." },
                { n: "02", icon: "💵", title: "Obtén USDT", desc: "Ve a Mi Portfolio → Faucet & Info → Pedir USDT." },
                { n: "03", icon: "🏠", title: "Elige propiedad", desc: "Explora el listado y pulsa en la que te interese." },
                { n: "04", icon: "✅", title: "Confirma y gana", desc: "Aprueba el USDT y confirma. Tu fraccion queda on-chain y empiezas a acumular rewards del 1% de cada nueva inversion." },
              ].map(({ n, icon, title, desc }) => (
                <div key={n} style={{ background: "var(--cream)", border: "2px solid var(--ink)", borderRadius: 12, padding: 12, boxShadow: "2px 2px 0 var(--ink)" }}>
                  <div style={{ fontSize: "1.6rem", marginBottom: 4 }}>{icon}</div>
                  <p style={{ fontFamily: "'VT323', monospace", fontSize: "0.85rem", color: "var(--ink-soft)", marginBottom: 2 }}>{n}</p>
                  <p className="font-caveat" style={{ fontSize: "1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 3 }}>{title}</p>
                  <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)", lineHeight: 1.35 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div style={{ background: "var(--lavender)", borderTop: "2px solid var(--ink)", padding: "10px 22px", display: "flex", alignItems: "center", gap: 10 }}>
          <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
          <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>Brick Protocol — Avalanche Fuji Testnet</span>
          <button onClick={onClose} className="btn-candy" style={{ marginLeft: "auto", background: "var(--mint)", color: "var(--ink)", fontSize: "1.1rem", padding: "6px 20px", fontFamily: "'Caveat', cursive", fontWeight: 700 }}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
