"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AboutModal } from "./AboutModal";
import { HowToModal } from "./HowToModal";
import { assetPath } from "@/lib/assets";

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();
  const [mounted, setMounted] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showHowTo, setShowHowTo] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
      {showHowTo && <HowToModal onClose={() => setShowHowTo(false)} />}

      <header className="sticky top-0 z-40 relative" style={{
        background: "linear-gradient(180deg, rgba(255,247,236,0.97) 0%, rgba(250,243,255,0.95) 100%)",
        borderBottom: "2.5px dashed var(--pink)",
        boxShadow: "0 4px 0 rgba(58,38,87,0.1)",
      }}>
        {/* Wavy bottom edge */}
        <div className="absolute left-0 right-0 bottom-0 translate-y-full h-3 pointer-events-none" style={{
          background: "radial-gradient(circle at 8px 0, var(--cream) 6px, transparent 6px) repeat-x",
          backgroundSize: "16px 12px",
        }} />

        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 relative" style={{ transform: "rotate(-1.5deg)" }}>
            <span className="font-caveat font-bold text-2xl" style={{ color: "var(--ink)" }}>
              Brick<span style={{ color: "var(--pink-dk)" }}>Protocol</span>
            </span>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{
              background: "var(--mint)",
              border: "1.5px solid var(--ink)",
              boxShadow: "1px 1px 0 var(--ink)",
              fontFamily: "'Patrick Hand', cursive",
              color: "var(--ink)",
            }}>
              <img src={assetPath("/avalanche-avax-logo.png")} alt="Avalanche" className="w-3.5 h-3.5 object-contain" />
              <span>Avalanche</span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "Propiedades", href: "/" },
              { label: "Mi Portfolio", href: "/portfolio" },
            ].map(({ label, href }) => (
              <Link key={href} href={href} className="px-3 py-1.5 rounded-full text-sm transition-all hover:-rotate-2" style={{
                fontFamily: "'Patrick Hand', cursive",
                color: "var(--ink-soft)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--mint)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--ink-soft)"; }}
              >
                {label}
              </Link>
            ))}
            {[
              { label: "Como funciona", fn: () => setShowHowTo(true) },
              { label: "Sobre Brick Protocol", fn: () => setShowAbout(true) },
            ].map(({ label, fn }) => (
              <button key={label} onClick={fn} className="px-3 py-1.5 rounded-full text-sm transition-all" style={{
                fontFamily: "'Patrick Hand', cursive",
                color: "var(--ink-soft)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--lavender)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--ink-soft)"; }}
              >
                {label}
              </button>
            ))}
            <a href="https://x.com/BrickAvax" target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full text-sm transition-all flex items-center gap-1.5" style={{
              fontFamily: "'Patrick Hand', cursive",
              color: "var(--ink-soft)",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--cream)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--ink-soft)"; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              @BrickAvax
            </a>
          </nav>

          {/* Wallet */}
          <div>
            {!mounted ? (
              <div className="w-28 h-8 rounded-full animate-pulse" style={{ background: "var(--lavender)", opacity: 0.4 }} />
            ) : isConnected ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:block text-xs px-3 py-1 rounded-full" style={{
                  fontFamily: "'Space Mono', monospace",
                  background: "var(--mint)",
                  border: "1.5px solid var(--ink)",
                  color: "var(--ink)",
                  boxShadow: "1px 1px 0 var(--ink)",
                }}>
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button onClick={() => disconnect()} className="btn-candy text-sm px-4 py-1.5" style={{
                  background: "var(--cream)",
                  color: "var(--ink)",
                  fontSize: "0.85rem",
                }}>
                  Salir
                </button>
              </div>
            ) : (
              <button onClick={() => connect({ connector: injected() })} className="btn-candy px-5 py-2" style={{
                background: "var(--pink)",
                color: "var(--ink)",
                fontSize: "1.1rem",
                fontFamily: "'Caveat', cursive",
                fontWeight: 700,
              }}>
                Conectar Wallet
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
