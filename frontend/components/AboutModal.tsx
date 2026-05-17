"use client";

import { useState } from "react";
import { assetPath } from "@/lib/assets";

interface Props {
  onClose: () => void;
}

const SECTIONS = [
  { id: "vision", label: "Vision general" },
  { id: "problema", label: "El problema" },
  { id: "solucion", label: "La solucion" },
  { id: "banco", label: "Para los bancos" },
  { id: "inversor", label: "Para los inversores" },
  { id: "fees", label: "Modelo de fees" },
  { id: "contrato", label: "Smart contract" },
  { id: "avalanche", label: "Por que Avalanche" },
  { id: "roadmap", label: "Roadmap" },
];

export function AboutModal({ onClose }: Props) {
  const [active, setActive] = useState("vision");

  function scrollTo(id: string) {
    setActive(id);
    document.getElementById("about-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(58,38,87,0.55)", backdropFilter: "blur(6px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        width: "100%", maxWidth: 900,
        height: "90vh",
        display: "flex", flexDirection: "column",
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
          background: "var(--lavender)", borderBottom: "2px solid var(--ink)",
          padding: "14px 22px", display: "flex", alignItems: "center", gap: 12, flexShrink: 0,
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff8da3", "#ffe26d", "#a8e6c1"].map((c) => (
              <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c, border: "1.5px solid var(--ink)" }} />
            ))}
          </div>
          <h2 className="font-caveat" style={{ fontSize: "1.7rem", fontWeight: 700, color: "var(--ink)", transform: "rotate(-1deg)", flex: 1, textAlign: "center" }}>
            Sobre Brick Protocol ✦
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
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", background: "var(--cream)", borderBottom: "2px solid var(--ink)", flexShrink: 0 }}>
          {[
            { val: "0%", label: "Comision" },
            { val: "Dia 0", label: "Inicio venta" },
            { val: "Auto", label: "Cobro banco" },
            { val: "100%", label: "On-chain" },
          ].map(({ val, label }, i, arr) => (
            <div key={label} style={{ padding: "12px 18px", borderRight: i < arr.length - 1 ? "2px dashed var(--ink-soft)" : "none" }}>
              <p style={{ fontFamily: "'VT323', monospace", fontSize: "1.4rem", color: "var(--pink-dk)", fontWeight: 700 }}>{val}</p>
              <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.82rem", color: "var(--ink-soft)" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs nav as sidebar layout */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

          {/* Sidebar — tabs */}
          <div style={{
            width: 190, flexShrink: 0,
            borderRight: "2px solid var(--ink)",
            background: "var(--lavender)",
            display: "flex", flexDirection: "column",
            padding: "14px 0",
            overflowY: "auto",
          }}>
            <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-soft)", padding: "0 16px 8px" }}>
              Contenido
            </p>
            {SECTIONS.map((s) => (
              <button key={s.id} onClick={() => scrollTo(s.id)} style={{
                fontFamily: active === s.id ? "'Caveat', cursive" : "'Patrick Hand', cursive",
                fontSize: active === s.id ? "1.1rem" : "0.95rem",
                fontWeight: active === s.id ? 700 : 400,
                padding: "8px 16px",
                textAlign: "left",
                background: active === s.id ? "var(--pink)" : "transparent",
                color: active === s.id ? "var(--ink)" : "var(--ink-soft)",
                border: "none",
                borderLeft: active === s.id ? "3px solid var(--ink)" : "3px solid transparent",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { if (active !== s.id) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.4)"; }}
              onMouseLeave={(e) => { if (active !== s.id) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >{s.label}</button>
            ))}
          </div>

          {/* Content */}
          <div
            id="about-scroll"
            style={{ flex: 1, overflowY: "auto", padding: "28px 30px", background: "var(--paper)" }}
            onScroll={(e) => {
              const c = e.currentTarget;
              for (const s of SECTIONS) {
                const el = document.getElementById("about-" + s.id);
                if (el && el.offsetTop - c.scrollTop < 80) setActive(s.id);
              }
            }}
          >
            <Section id="vision" title="Vision general">
              <P>Brick Protocol convierte inmuebles bancarios en activos digitales fraccionados sobre Avalanche. Cualquier persona puede invertir desde <B>$100 USDT</B> y el banco recibe el pago completo de forma automatica al llegar al 100%.</P>
              <P>No es otra plataforma de inversion minorista. Es una <B>infraestructura de liquidacion institucional</B> con la apertura democratica que solo permite blockchain.</P>
            </Section>

            <Section id="problema" title="El problema">
              <SubTitle>El inmueble recuperado es un pasivo disfrazado de activo</SubTitle>
              <P>Cuando un banco ejecuta una hipoteca, ese inmueble entra en su balance como activo — pero genera gastos reales cada dia: mantenimiento, impuestos prediales, seguros, custodia, gastos legales de titulacion y devaluacion por deterioro.</P>
              <P>En una cartera de 500 propiedades a $800/mes cada una, el banco pierde <B>$400,000 USD al mes</B> solo por tenerlos sin mover.</P>

              <SubTitle>Los canales tradicionales son lentos y caros</SubTitle>
              <BulletList items={[
                "Comisiones de agencias: entre el 3% y el 6% del valor de venta.",
                "Tiempo promedio de venta: 6 a 18 meses en LatAm.",
                "Proceso manual: negociaciones, visitas, due diligence, notarios.",
                "Riesgo de impago: el comprador puede retractarse.",
                "Alcance limitado: solo compradores con capital total.",
              ]} />

              <SubTitle>El tiempo muerto entre recuperacion y venta</SubTitle>
              <P>Existe un periodo critico entre que el banco inicia la recuperacion y puede vender formalmente. Con los canales tradicionales, la comercializacion no puede empezar hasta que ese proceso termine. <B>Con Brick Protocol, puede empezar el dia uno.</B></P>
            </Section>

            <Section id="solucion" title="La solucion">
              <CardList items={[
                { title: "Tokenizacion fraccionada", desc: "El valor se divide en miles de fracciones desde $100, multiplicando el numero de compradores potenciales por 100x o mas.", color: "#fff0f7" },
                { title: "Liquidacion automatica via smart contract", desc: "El contrato acumula fondos y al llegar al 100% transfiere automaticamente al banco. Sin intermediarios, sin riesgo de impago.", color: "#f0fdf6" },
                { title: "Comercializacion desde el dia cero", desc: "El banco puede listar mientras avanza el proceso legal de recuperacion. Para cuando tiene las escrituras, el pago puede estar completo.", color: "#f3eafc" },
              ]} />
            </Section>

            <Section id="banco" title="Para los bancos">
              <P>Brick Protocol esta disenado primariamente como herramienta para instituciones que necesitan liquidar carteras inmobiliarias rapido, barato y sin friccion.</P>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                {[
                  { label: "Comision venta", antes: "3–6%", despues: "0%" },
                  { label: "Tiempo primer ingreso", antes: "6–18 meses", despues: "Dias" },
                  { label: "Riesgo de impago", antes: "Alto", despues: "Nulo" },
                  { label: "Inicio de comercializacion", antes: "Post-titulacion", despues: "Dia 0" },
                ].map(({ label, antes, despues }) => (
                  <div key={label} style={{ background: "var(--cream)", border: "2px solid var(--ink)", borderRadius: 12, padding: "10px 14px", boxShadow: "2px 2px 0 var(--ink)" }}>
                    <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.8rem", color: "var(--ink-soft)", marginBottom: 4 }}>{label}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: "'VT323', monospace", fontSize: "1rem", color: "var(--pink-dk)", textDecoration: "line-through" }}>{antes}</span>
                      <span style={{ color: "var(--ink-soft)", fontSize: "0.8rem" }}>→</span>
                      <span style={{ fontFamily: "'VT323', monospace", fontSize: "1.1rem", color: "var(--mint-dk)", fontWeight: 700 }}>{despues}</span>
                    </div>
                  </div>
                ))}
              </div>
              <P>Para un banco con 200 propiedades a $120k cada una, pasar de 8 meses a 3 semanas de venta representa <B>+$25M USD de impacto</B> en ahorro de comisiones, costos de mantenimiento y capital liberado anticipadamente.</P>
            </Section>

            <Section id="inversor" title="Para los inversores">
              <CardList items={[
                { title: "Acceso desde $100 USDT", desc: "Sin necesidad de ser inversor acreditado. Cualquier persona con wallet puede comprar fracciones de inmuebles reales.", color: "#fff7ec" },
                { title: "Transparencia total", desc: "Cada transaccion queda registrada en Avalanche. Auditable por cualquiera en cualquier momento.", color: "#f0fdf6" },
                { title: "Propiedad registrada on-chain", desc: "Tu porcentaje no esta en una base de datos privada. Esta en el contrato, permanente e inmutable.", color: "#fff0f7" },
                { title: "Activos reales", desc: "No son tokens especulativos. Son fracciones de inmuebles fisicos en ubicaciones reales de Latinoamerica.", color: "#f3eafc" },
              ]} />
            </Section>

            <Section id="fees" title="Modelo de fees y rewards">
              <P>Cada vez que un inversor compra una fraccion, se aplica un <B>2% de fee total</B> sobre el monto invertido. Este fee se divide automaticamente en el contrato:</P>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                {[
                  { icon: "🏦", title: "1% → Brick Protocol", desc: "Va al treasury de la plataforma. Es el modelo de negocio sostenible: sin cobrar al banco, sin comisiones ocultas.", color: "#f3eafc" },
                  { icon: "💰", title: "1% → Pool de holders", desc: "Se acumula en un pool de rewards para esa propiedad. Se reparte entre todos los inversores proporcional a su % de ownership.", color: "#f0fdf6" },
                ].map(({ icon, title, desc, color }) => (
                  <div key={title} style={{ background: color, border: "2px solid var(--ink)", borderRadius: 12, padding: "14px 16px", boxShadow: "3px 3px 0 var(--ink)" }}>
                    <div style={{ fontSize: "1.6rem", marginBottom: 6 }}>{icon}</div>
                    <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{title}</p>
                    <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)", lineHeight: 1.45 }}>{desc}</p>
                  </div>
                ))}
              </div>
              <SubTitle>Sistema de claim (no push)</SubTitle>
              <P>Los rewards <B>no se envian automaticamente</B> a cada holder en cada transaccion — eso seria ineficiente en gas si hay 200 inversores. En su lugar, el contrato los acumula y cada holder puede <B>reclamarlos cuando quiera</B>, una sola transaccion.</P>
              <BulletList items={[
                "El APR acumulado se muestra en tiempo real en la pagina de la propiedad.",
                "El claim solo esta disponible una vez que la propiedad llega al 100%.",
                "El reparto es proporcional: si tienes 5% del inmueble, recibes 5% del pool.",
                "Los rewards son en USDT — sin tokens especulativos.",
              ]} green />
              <SubTitle>Ejemplo practico</SubTitle>
              <div style={{ background: "var(--cream)", border: "2px solid var(--ink)", borderRadius: 12, padding: "14px", boxShadow: "2px 2px 0 var(--ink)", marginTop: 4 }}>
                <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)", lineHeight: 1.6 }}>
                  Propiedad de <B>$150,000 USDT</B>. Raises 100% con 10 inversores. Fee total generado: <B>$3,000 USDT</B> (2% de $150k).<br />
                  → $1,500 a Brick Protocol treasury<br />
                  → $1,500 al pool de holders<br />
                  Un holder con <B>10% de ownership</B> puede reclamar <B>$150 USDT</B>.
                </p>
              </div>
            </Section>

            <Section id="contrato" title="El smart contract">
              <P>El nucleo tecnico es <code style={{ background: "rgba(58,38,87,0.08)", padding: "1px 6px", borderRadius: 4, fontFamily: "'Space Mono', monospace", fontSize: "0.85rem", color: "var(--pink-dk)" }}>Brick Protocol.sol</code> deployado en Avalanche. Su logica es completamente publica y verificable.</P>
              <div style={{ background: "var(--cream)", border: "2px solid var(--ink)", borderRadius: 14, padding: "16px", boxShadow: "3px 3px 0 var(--ink)", marginBottom: 12 }}>
                <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 8 }}>Funciones principales</p>
                {[
                  { fn: "listProperty()", desc: "Solo el banco/owner. Registra inmueble con precio y address de cobro." },
                  { fn: "invest(id, grossAmount)", desc: "Cualquier inversor. 98% al raised, 1% a treasury, 1% al pool de holders." },
                  { fn: "claimRewards(id)", desc: "Holder reclama su parte del pool de rewards. Disponible al llegar al 100%." },
                  { fn: "getAccruedRewards(id, addr)", desc: "Muestra el APR acumulado en tiempo real aunque la propiedad no este financiada." },
                  { fn: "getClaimableRewards(id, addr)", desc: "Rewards disponibles para claim (acumulados menos ya reclamados)." },
                  { fn: "getAllProperties()", desc: "Vista publica. Devuelve todas las propiedades listadas." },
                  { fn: "getOwnershipBps(id, addr)", desc: "Vista publica. Retorna el % de propiedad en basis points." },
                ].map(({ fn, desc }) => (
                  <div key={fn} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px dashed rgba(58,38,87,0.2)" }}>
                    <code style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "var(--pink-dk)", flexShrink: 0 }}>{fn}</code>
                    <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.88rem", color: "var(--ink-soft)" }}>{desc}</span>
                  </div>
                ))}
              </div>
              <BulletList items={[
                "ReentrancyGuard: protege contra ataques de reentrada.",
                "Fondos solo salen al banco (address fijada al crear la propiedad).",
                "Liquidacion atomica: pago al banco en la misma transaccion que completa el 100%.",
                "Sin custodia manual: ningun admin puede mover los fondos acumulados.",
                "Fee del 2% distribuido automaticamente: 1% treasury, 1% pool de holders claimable.",
              ]} green />
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { label: "BrickChain.sol", address: "0x5Da067391045E133Eeb87A481126e48909C6433E", color: "#fff0f7" },
                  { label: "MockUSDT.sol", address: "0x4e4bF88611fc79E436137634917645Ca86F7dE77", color: "#f0fdf6" },
                ].map(({ label, address, color }) => (
                  <div key={label} style={{ background: color, border: "2px solid var(--ink)", borderRadius: 12, padding: "10px 14px", boxShadow: "2px 2px 0 var(--ink)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" as const }}>
                    <span className="font-caveat" style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ink)" }}>{label}</span>
                    <a
                      href={`https://testnet.snowtrace.io/address/${address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "var(--pink-dk)", wordBreak: "break-all" as const, textDecoration: "underline" }}
                    >
                      {address}
                    </a>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="avalanche" title="Por que Avalanche">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { title: "Finalidad en ~1 segundo", desc: "Las transacciones son definitivas casi instantaneamente. Certeza inmediata para el inversor.", color: "#f0fdf6" },
                  { title: "Fees minimos", desc: "El costo de gas es una fraccion del de Ethereum. Inversores con $100 no ven capital erosionado.", color: "#fff0f7" },
                  { title: "EVM compatible", desc: "Solidity, MetaMask, viem, wagmi — todo el ecosistema Ethereum funciona sin cambios.", color: "#fff7ec" },
                  { title: "RWA institucional", desc: "Avalanche es la red de referencia para tokenizacion de activos reales en LatAm institucional.", color: "#f3eafc" },
                ].map(({ title, desc, color }) => (
                  <div key={title} style={{ background: color, border: "2px solid var(--ink)", borderRadius: 12, padding: "12px 14px", boxShadow: "2px 2px 0 var(--ink)" }}>
                    <p className="font-caveat" style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{title}</p>
                    <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.88rem", color: "var(--ink-soft)", lineHeight: 1.4 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="roadmap" title="Roadmap">
              {[
                { fase: "Fase 1 — MVP (actual)", estado: "En desarrollo", ok: true, items: ["Listado de propiedades por el banco", "Compra de fracciones con USDT en Avalanche Fuji", "Liquidacion automatica al banco al 100%", "Fee del 2%: 1% treasury + 1% pool de holders claimable", "APR acumulado en tiempo real por propiedad", "Portfolio del inversor on-chain"] },
                { fase: "Fase 2 — Compliance y KYC", estado: "Proximo", ok: false, items: ["Integracion Wavy Node para verificacion", "Whitelist de inversores verificados", "Credenciales verificables reutilizables", "Panel de cumplimiento para el banco"] },
                { fase: "Fase 3 — Gobernanza de holders", estado: "Futuro", ok: false, items: ["Votacion on-chain para venta del inmueble (mayoria 51%)", "Solo disponible tras financiamiento completo", "Buyout forzado si no hay consenso tras plazo definido", "Distribucion automatica del precio de venta entre holders"] },
                { fase: "Fase 4 — Mercado secundario", estado: "Futuro", ok: false, items: ["Marketplace de fracciones entre inversores", "Price discovery on-chain", "Fee del protocolo en cada reventa"] },
                { fase: "Fase 5 — Escrituras on-chain", estado: "Futuro", ok: false, items: ["NFT de titulo ligado a los tokens", "Integracion con registros publicos de LatAm"] },
              ].map(({ fase, estado, ok, items }) => (
                <div key={fase} style={{ background: ok ? "#f0fdf6" : "var(--cream)", border: "2px solid var(--ink)", borderRadius: 14, padding: "14px 18px", boxShadow: "3px 3px 0 var(--ink)", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <p className="font-caveat" style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--ink)" }}>{fase}</p>
                    <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.78rem", background: ok ? "var(--mint)" : "var(--lavender)", border: "1.5px solid var(--ink)", borderRadius: 99, padding: "1px 10px", color: "var(--ink)" }}>{estado}</span>
                  </div>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    {items.map((item) => (
                      <li key={item} style={{ display: "flex", gap: 8, fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                        <span style={{ color: ok ? "var(--mint-dk)" : "var(--lavender-dk)" }}>{ok ? "✓" : "○"}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Section>

          </div>
        </div>

        {/* Footer */}
        <div style={{ background: "var(--lavender)", borderTop: "2px solid var(--ink)", padding: "10px 22px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <img src={assetPath("/avalanche-avax-logo.png")} alt="AVAX" style={{ width: 16, height: 16, objectFit: "contain" }} />
          <span style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.9rem", color: "var(--ink-soft)" }}>Brick Protocol — Tokenizacion inmobiliaria en Avalanche</span>
          <button onClick={onClose} className="btn-candy" style={{ marginLeft: "auto", background: "var(--mint)", color: "var(--ink)", fontSize: "1.1rem", padding: "6px 20px", fontFamily: "'Caveat', cursive", fontWeight: 700 }}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Helpers de contenido ----

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={"about-" + id} style={{ marginBottom: 36 }}>
      <p style={{
        fontFamily: "'Caveat', cursive", fontSize: "1.4rem", fontWeight: 700,
        color: "var(--pink-dk)", marginBottom: 14,
        display: "flex", alignItems: "center", gap: 10,
      }}>
        <span>✦</span><span>{title}</span>
        <span style={{ flex: 1, borderTop: "2px dashed var(--ink-soft)" }} />
      </p>
      {children}
    </section>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 6, marginTop: 14 }}>{children}</p>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "1rem", lineHeight: 1.6, color: "var(--ink-soft)", marginBottom: 10 }}>{children}</p>;
}

function B({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: "var(--ink)", fontWeight: 700 }}>{children}</strong>;
}

function BulletList({ items, green }: { items: string[]; green?: boolean }) {
  return (
    <ul style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 12 }}>
      {items.map((item) => (
        <li key={item} style={{ display: "flex", gap: 8, fontFamily: "'Patrick Hand', cursive", fontSize: "0.95rem", color: "var(--ink-soft)" }}>
          <span style={{ color: green ? "var(--mint-dk)" : "var(--pink-dk)", flexShrink: 0 }}>{green ? "✓" : "—"}</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function CardList({ items }: { items: { title: string; desc: string; color: string }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 12 }}>
      {items.map(({ title, desc, color }) => (
        <div key={title} style={{ background: color, border: "2px solid var(--ink)", borderRadius: 12, padding: "12px 16px", boxShadow: "2px 2px 0 var(--ink)" }}>
          <p className="font-caveat" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--ink)", marginBottom: 2 }}>{title}</p>
          <p style={{ fontFamily: "'Patrick Hand', cursive", fontSize: "0.92rem", color: "var(--ink-soft)", lineHeight: 1.45 }}>{desc}</p>
        </div>
      ))}
    </div>
  );
}
