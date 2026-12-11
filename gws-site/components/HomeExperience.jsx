"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Shark from "@/components/Shark";
import TrialForm from "@/components/TrialForm";
import ContactForm from "@/components/ContactForm";
import StreamerShowcase from "@/components/StreamerShowcase";
import InstallGuide from "@/components/InstallGuide";

export default function HomeExperience({ telegramUrl = "#" }) {
  // "splash" | "new" | "existing"
  const [mode, setMode] = useState("splash");

  useEffect(() => {
    function syncFromHash() {
      const h = (window.location.hash || "").toLowerCase();
      if (["#new", "#streamer", "#devices", "#trial"].includes(h)) {
        setMode("new");
      } else if (["#existing", "#install", "#contact", "#support"].includes(h)) {
        setMode("existing");
      }
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  function chooseMode(nextMode, scrollTargetId = null) {
    setMode(nextMode);
    if (typeof window !== "undefined") {
      const nextHash = scrollTargetId ? `#${scrollTargetId}` : `#${nextMode}`;
      window.history.replaceState(null, "", nextHash);
      requestAnimationFrame(() => {
        if (scrollTargetId) {
          const el = document.getElementById(scrollTargetId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  return (
    <>
      <Nav activeMode={mode} onSelectMode={chooseMode} />

      {/* ── SPLASH ENTRY GATE ── */}
      {mode === "splash" && (
        <main className="splash-stage">
          <div className="caustics" />
          <div className="container splash-inner">
            <div className="splash-top">
              <div className="splash-shark-wrap">
                <Shark className="splash-shark-svg" />
              </div>
              <span className="eyebrow">● GREAT WHITE STREAMS</span>
              <h1>
                TV that finally <span className="accent">plays nice.</span>
              </h1>
              <p className="splash-sub">
                No cable box. No 47 remotes. No calling your tech-savvy nephew. Powered by our custom{" "}
                <strong style={{ color: "var(--foam)" }}>GWS Streamer</strong> app — built for real
                living rooms.
              </p>
            </div>

            <div className="splash-prompt">Where are we headed?</div>

            <div className="splash-doors">
              <button
                type="button"
                className="door-card door-new"
                onClick={() => chooseMode("new")}
              >
                <div className="door-top">
                  <span className="door-badge">NEW HERE</span>
                  <span className="door-ico">🦈</span>
                </div>
                <h2>I&apos;m a New Customer</h2>
                <p>
                  See how <strong>GWS Streamer</strong> works, check which TV box or Firestick to use,
                  and grab a free trial.
                </p>
                <span className="door-cta">
                  Explore GWS &amp; Free Trial <span>→</span>
                </span>
              </button>

              <button
                type="button"
                className="door-card door-existing"
                onClick={() => chooseMode("existing")}
              >
                <div className="door-top">
                  <span className="door-badge door-badge-ok">ALREADY A MEMBER</span>
                  <span className="door-ico">📺</span>
                </div>
                <h2>I&apos;m an Existing Customer</h2>
                <p>
                  Jump straight to the <strong>Firestick &amp; Google TV</strong> install guide,
                  Downloader code <strong>2354198</strong>, and support.
                </p>
                <span className="door-cta">
                  Open Install Guide &amp; Support <span>→</span>
                </span>
              </button>
            </div>

            <div className="splash-foot-note">
              Looking for just the install steps?{" "}
              <Link href="/install">Open standalone Install Guide →</Link>
            </div>
          </div>
        </main>
      )}

      {/* ── STICKY MODE BAR (shown after entering New or Existing) ── */}
      {mode !== "splash" && (
        <div className="mode-ribbon">
          <div className="container mode-ribbon-inner">
            <button
              type="button"
              className="mode-back"
              onClick={() => {
                setMode("splash");
                window.history.replaceState(null, "", "/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              ← Start
            </button>
            <div className="mode-switcher" role="tablist" aria-label="Switch customer view">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "new"}
                className={`mode-pill ${mode === "new" ? "active" : ""}`}
                onClick={() => chooseMode("new")}
              >
                🦈 New Customer
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "existing"}
                className={`mode-pill ${mode === "existing" ? "active" : ""}`}
                onClick={() => chooseMode("existing")}
              >
                📺 Existing Customer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── NEW CUSTOMER EXPERIENCE ── */}
      {mode === "new" && (
        <main>
          <header className="hero hero-compact">
            <div className="caustics" />
            <div className="container hero-grid">
              <div>
                <span className="eyebrow">● NEW TO GREAT WHITE STREAMS</span>
                <h1>
                  Your living room TV, <span className="accent">built for humans.</span>
                </h1>
                <p className="hero-sub">
                  Live TV, sports, pay-per-view, movies, and series — running inside{" "}
                  <strong style={{ color: "var(--foam)" }}>GWS Streamer</strong>, our own custom TV app
                  designed so everyone in the house can actually use it without a manual.
                </p>
                <div className="hero-cta">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => chooseMode("new", "trial")}
                  >
                    Grab a Free Trial →
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => chooseMode("new", "streamer")}
                  >
                    See GWS Streamer
                  </button>
                </div>
              </div>
              <div className="shark-stage">
                <Shark />
              </div>
            </div>
          </header>

          <StreamerShowcase
            onJumpTrial={() => chooseMode("new", "trial")}
            onJumpInstall={() => chooseMode("existing", "install")}
          />

          {/* Device Compatibility & Hardware Bundles */}
          <section id="devices" className="section-pad" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">● WHAT YOU NEED ON YOUR TV</span>
                <h2>Works on the devices people actually own.</h2>
                <p>
                  No weird boxes required. Already have a Google TV or Firestick? You&apos;re good.
                  Need hardware? Ask about our pre-loaded, plug-and-play setups.
                </p>
              </div>

              <div className="grid grid-3">
                <div className="card device-card best">
                  <span className="tag" style={{ color: "var(--ok)" }}>⭐ TOP PICK</span>
                  <h3 style={{ marginTop: 10 }}>Google TV &amp; Android TV</h3>
                  <p>
                    <strong>onn. 4K boxes</strong>, Chromecast with Google TV, Google TV Streamer,
                    Nvidia Shield, and Android TVs (Sony, TCL, Hisense). Fast, clean, zero Amazon bloat.
                  </p>
                </div>

                <div className="card device-card">
                  <span className="tag">✅ SUPPORTED</span>
                  <h3 style={{ marginTop: 10 }}>Firestick &amp; Fire TV (Fire OS)</h3>
                  <p>
                    Standard Android-based Fire TV Sticks &amp; Cubes install{" "}
                    <strong>GWS Streamer</strong> in under 5 minutes with Downloader code{" "}
                    <code>2354198</code>.
                  </p>
                </div>

                <div className="card device-card warn-card">
                  <span className="tag" style={{ color: "var(--warn)" }}>⚠️ WON&apos;T RUN THE APP</span>
                  <h3 style={{ marginTop: 10 }}>Vega OS, Roku &amp; Apple TV</h3>
                  <p>
                    Newer <strong>Vega OS</strong> Firesticks (<em>4K Select 2025</em> &amp;{" "}
                    <em>HD 2026</em>), Roku, Apple TV, and built-in Samsung/LG TV menus block custom
                    Android apps. Grab a cheap <strong>onn. 4K</strong> or ask us for a ready-to-go bundle.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Honest Ground Rules (Anti-Slop Trust Section) */}
          <section className="section-pad" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="honest-band">
                <span className="eyebrow">● STRAIGHT TALK · NO HYPE</span>
                <h2>How we actually run things.</h2>
                <div className="honest-grid">
                  <div>
                    <h4>No fake uptime promises</h4>
                    <p>
                      Live internet TV depends on upstream feeds and home Wi-Fi. We keep things tuned and
                      give you reliable backup options, but we never promise &ldquo;100% never buffers.&rdquo;
                    </p>
                  </div>
                  <div>
                    <h4>VOD &amp; Free TV are as-is</h4>
                    <p>
                      Movies, series (VOD), and the optional Free TV tab are awesome extras, but they&apos;re
                      always provided <strong>as-is</strong> — your subscription is for live TV service.
                    </p>
                  </div>
                  <div>
                    <h4>Real person when you&apos;re stuck</h4>
                    <p>
                      No ticket abyss or robot replies. Need a hand picking a device, setting up a Firestick,
                      or adding another TV in the house? Just message us.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Free Trial Section */}
          <section id="trial" className="section-pad" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="grid grid-2" style={{ alignItems: "center" }}>
                <div>
                  <span className="eyebrow">● TRY IT FIRST</span>
                  <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--foam)", margin: "14px 0" }}>
                    Test it on your own TV tonight.
                  </h2>
                  <p style={{ color: "var(--muted)", marginBottom: 18 }}>
                    Drop your name, email, and what device is plugged into your TV. We&apos;ll send your
                    trial login and get you watching — no card needed to try it.
                  </p>
                  <p style={{ color: "var(--muted)", fontSize: 14 }}>
                    Already have a login?{" "}
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={() => chooseMode("existing", "install")}
                    >
                      Switch to the Existing Customer Install Guide →
                    </button>
                  </p>
                </div>
                <TrialForm />
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ── EXISTING CUSTOMER EXPERIENCE ── */}
      {mode === "existing" && (
        <main>
          <section id="install" className="section-pad" style={{ paddingTop: 38 }}>
            <div className="container">
              <InstallGuide defaultDevice="firestick" />
            </div>
          </section>

          <section id="contact" className="section-pad" style={{ paddingTop: 0 }}>
            <div className="container">
              <div className="grid grid-2" style={{ alignItems: "center" }}>
                <ContactForm />
                <div>
                  <span className="eyebrow">● MEMBER SUPPORT</span>
                  <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--foam)", margin: "14px 0" }}>
                    Stuck on a step or need a renewal?
                  </h2>
                  <p style={{ color: "var(--muted)", marginBottom: 18 }}>
                    Send a quick note with your username and device (Firestick or Google TV) and
                    we&apos;ll sort you out.
                  </p>
                  {telegramUrl && telegramUrl !== "#" && (
                    <p style={{ color: "var(--muted)", marginBottom: 18 }}>
                      Prefer chat?{" "}
                      <a href={telegramUrl} target="_blank" rel="noreferrer">
                        Message us on Telegram →
                      </a>
                    </p>
                  )}
                  <div className="legacy-box">
                    <strong>Moving from an older setup?</strong>
                    <p>
                      Still need our legacy migration notes?{" "}
                      <Link href="/hush-update">Legacy Hush update guide</Link> ·{" "}
                      <Link href="/stremio-alternative">Stremio alternative notes</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer />
    </>
  );
}
