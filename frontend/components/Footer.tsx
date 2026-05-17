import { BRICKCHAIN_ADDRESS } from "@/lib/contracts";
import { assetPath } from "@/lib/assets";

const trustNotes = [
  "Escrow on-chain",
  "Avalanche Fuji",
  "Desde $100 USDT",
  "Liquidación automática",
];

export function Footer() {
  return (
    <footer
      className="relative z-10 mt-16 w-full overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(255,247,236,0.98) 0%, rgba(250,243,255,0.98) 42%, rgba(240,253,246,0.98) 100%)",
        borderTop: "3px solid var(--ink)",
        boxShadow: "0 -5px 0 rgba(58,38,87,0.16)",
      }}
    >
      <div
        className="absolute left-0 right-0 top-0 h-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 10px 17px, transparent 8px, var(--pink) 8.5px, var(--pink) 10.5px, transparent 11px) repeat-x",
          backgroundSize: "22px 20px",
          opacity: 0.85,
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          opacity: 0.22,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-stretch">
          <div
            className="card-scrap p-6 md:p-8"
            style={{
              background: "rgba(255,247,236,0.86)",
              transform: "rotate(-0.4deg)",
            }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-caveat font-bold text-4xl md:text-5xl" style={{ color: "var(--ink)", lineHeight: 1 }}>
                Brick<span style={{ color: "var(--pink-dk)" }}>Protocol</span>
              </span>
            </div>

            <p className="max-w-2xl text-lg md:text-xl leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Invierte en fracciones tokenizadas de inmuebles bancarios desde $100 USDT. Todo queda registrado on-chain y el smart contract libera los fondos al banco cuando la propiedad llega al 100%.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <a
                href="https://x.com/BrickAvax"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-candy px-5 py-2"
                style={{
                  background: "var(--pink)",
                  color: "var(--ink)",
                  fontSize: "1.15rem",
                  transform: "rotate(-1deg)",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Síguenos en X
              </a>

              {trustNotes.map((note, index) => (
                <span
                  key={note}
                  className="px-4 py-2 rounded-full text-sm md:text-base"
                  style={{
                    background: ["#fff0f7", "#f0fdf6", "#fff7ec", "#f3eafc"][index],
                    border: "2px solid var(--ink)",
                    boxShadow: "3px 3px 0 var(--ink)",
                    color: "var(--ink)",
                    transform: `rotate(${[-1.5, 1, -0.5, 1.4][index]}deg)`,
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          <div
            className="card-scrap p-6 md:p-8 flex flex-col justify-between"
            style={{
              background: "#f3eafc",
              transform: "rotate(0.6deg)",
            }}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={assetPath("/avalanche-avax-logo.png")} alt="Avalanche" className="w-9 h-9 object-contain" />
                <div>
                  <h3 className="font-caveat font-bold text-3xl" style={{ color: "var(--ink)", lineHeight: 1 }}>
                    Built on Avalanche
                  </h3>
                  <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
                    Fuji Testnet para la demo
                  </p>
                </div>
              </div>

              <div className="grid gap-3 mt-6">
                {[
                  ["Contrato", `${BRICKCHAIN_ADDRESS.slice(0, 10)}...${BRICKCHAIN_ADDRESS.slice(-4)}`],
                  ["Activo", "USDT mock"],
                  ["Finalidad", "Real Estate RWA"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-2"
                    style={{ borderBottom: "1.5px dashed var(--ink-soft)" }}
                  >
                    <span style={{ color: "var(--ink-soft)" }}>{label}</span>
                    <span className="font-pixel text-xl" style={{ color: "var(--pink-dk)" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={`https://testnet.avascan.info/blockchain/c/address/${BRICKCHAIN_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-candy mt-7 px-5 py-3 justify-center"
              style={{
                background: "var(--pink)",
                color: "var(--ink)",
                fontSize: "1.25rem",
              }}
            >
              Ver contrato en Avascan ↗
            </a>
          </div>
        </div>
      </div>

      <div
        className="relative w-full px-5 py-5"
        style={{
          background: "rgba(184,165,232,0.5)",
          borderTop: "2px dashed var(--lavender-dk)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
            Hecho para Avalanche Hackathon — Brick Protocol
          </span>
          <span className="font-pixel text-xl md:text-2xl" style={{ color: "var(--pink-dk)" }}>
            fractional real estate, cute but serious
          </span>
        </div>
      </div>
    </footer>
  );
}
