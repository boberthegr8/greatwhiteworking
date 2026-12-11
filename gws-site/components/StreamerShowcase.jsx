"use client";

import { useState } from "react";

const PERSONAS = [
  {
    id: "livetv",
    tab: "📺 Live TV & Guide",
    badge: "CLEAN CHANNEL GUIDE",
    headline: "Flip through live channels without fighting five menus.",
    blurb:
      "Most IPTV apps bury everything behind clunky 2012 screens. GWS Streamer gives you a clean, full-screen collapsible TV guide built for a real remote — press Left for categories, star your favorite channels, and jump right in.",
    bullets: [
      "Full-screen collapsible TV guide (scroll back or ahead with the remote)",
      "Optional Picture-in-Picture channel preview while you browse",
      "Favorites, Recents, quick search & catch-up where supported",
      "Faster channel pre-tuning automatically enabled on 2+ connection plans",
    ],
    screenTitle: "LIVE TV · CHANNEL GUIDE",
    screenMode: "epg",
  },
  {
    id: "movies",
    tab: "🍿 Movie Night",
    badge: "CUSTOM VOD HUB",
    headline: "No more scrolling past 40,000 things you'll never watch.",
    blurb:
      "Pick up where you left off in Your Night, browse provider-rated Top 10 Movies & Shows, check Recently Added, and hide entire categories nobody in your house cares about. Your home screen actually looks like yours.",
    bullets: [
      "\"Your Night\" continue-watching & next-episode row right on top",
      "Separate Top 10 Movies, Top 10 Shows & Mood / Movie-Night shelves",
      "Bulk-hide unwanted categories so the library stays clean for your house",
      "Honest note: VOD movies & series are always provided as-is",
    ],
    screenTitle: "VOD HUB · YOUR NIGHT",
    screenMode: "vod",
  },
  {
    id: "everyone",
    tab: "🛋️ Whole Household",
    badge: "ZERO TECH HEADACHE",
    headline: "If your parents can use a cable remote, they can use this.",
    blurb:
      "We built GWS Streamer from scratch for TV screens — not a bloated phone app stretched onto a 65-inch TV. Tiny 4.7 MB download, big readable focus rings, built-in audio decoding for stubborn TVs, and a Sleep Timer for late-night watching.",
    bullets: [
      "Built D-pad first — big clear focus highlights, zero mouse mode needed",
      "Built-in FFmpeg audio fallback handles tricky TV surround formats",
      "Self-updating inside Settings — no re-typing Downloader codes later",
      "Includes an optional experimental Free TV tab kept separate from your account",
    ],
    screenTitle: "MADE FOR REAL REMOTES",
    screenMode: "simple",
  },
  {
    id: "qr",
    tab: "📱 QR Phone Sign-In",
    badge: "NO REMOTE TYPING",
    headline: "Never type a 12-character password with arrow keys again.",
    blurb:
      "Hunting and pecking letters on an on-screen TV keyboard is the worst part of setting up any TV app. Point your phone camera at the QR code on your TV screen (same Wi-Fi), paste your login once, and boom — you're watching.",
    bullets: [
      "Works right from your iPhone or Android camera — no extra phone app",
      "Sends your server, username & password straight over local Wi-Fi",
      "Takes 15 seconds instead of 10 minutes of remote frustration",
      "Stays signed in so you only ever do it once per TV",
    ],
    screenTitle: "PHONE QR SIGN-IN",
    screenMode: "qr",
  },
];

function TvMockup({ persona }) {
  return (
    <div className="tv-frame" aria-label={`GWS Streamer preview: ${persona.screenTitle}`}>
      <div className="tv-bezel">
        <div className="tv-topbar">
          <span className="tv-brand-dot">🦈 GWS STREAMER</span>
          <span className="tv-pill">{persona.screenTitle}</span>
          <span className="tv-ver">MEMBERS ONLY</span>
        </div>

        <div className="tv-screen">
          {persona.screenMode === "epg" && (
            <div className="mock-epg">
              <div className="mock-rail">
                <span className="mr-item active">📺 Live</span>
                <span className="mr-item">🎬 VOD</span>
                <span className="mr-item">⭐ Favs</span>
                <span className="mr-item">⚙️</span>
              </div>
              <div className="mock-guide">
                <div className="mock-timebar">
                  <span>NOW</span>
                  <span>+30m</span>
                  <span>+1h</span>
                  <span>+2h</span>
                </div>
                <div className="mock-row focused">
                  <div className="mock-ch">CH 104</div>
                  <div className="mock-prog">
                    <strong>Primetime Live</strong>
                    <div className="mock-bar"><i style={{ width: "62%" }} /></div>
                  </div>
                </div>
                <div className="mock-row">
                  <div className="mock-ch">CH 208</div>
                  <div className="mock-prog">
                    <strong>Evening News &amp; Weather</strong>
                    <div className="mock-bar"><i style={{ width: "38%" }} /></div>
                  </div>
                </div>
                <div className="mock-row">
                  <div className="mock-ch">CH 312</div>
                  <div className="mock-prog">
                    <strong>Late Movie Showcase</strong>
                    <div className="mock-bar"><i style={{ width: "78%" }} /></div>
                  </div>
                </div>
                <div className="mock-hint">← Categories &nbsp;·&nbsp; OK Play &nbsp;·&nbsp; Back Full Guide</div>
              </div>
            </div>
          )}

          {persona.screenMode === "vod" && (
            <div className="mock-vod">
              <div className="mock-vod-hero">
                <span className="mock-chip">YOUR NIGHT · CONTINUE</span>
                <strong>Pick up right where you left off</strong>
                <div className="mock-bar" style={{ marginTop: 8 }}><i style={{ width: "54%" }} /></div>
              </div>
              <div className="mock-shelf-label">TOP 10 MOVIES · RECENTLY ADDED · HIDE CATEGORIES</div>
              <div className="mock-posters">
                <div className="mock-poster focused"><span>ACTION</span><small>★ Top Pick</small></div>
                <div className="mock-poster"><span>THRILLER</span><small>New</small></div>
                <div className="mock-poster"><span>COMEDY</span><small>Movie Night</small></div>
                <div className="mock-poster"><span>SERIES</span><small>Next Ep</small></div>
              </div>
            </div>
          )}

          {persona.screenMode === "simple" && (
            <div className="mock-simple">
              <div className="mock-tile focused">
                <span>📺</span>
                <strong>Watch Live TV</strong>
                <small>Big guide · Clear text</small>
              </div>
              <div className="mock-tile">
                <span>🎬</span>
                <strong>Movies &amp; Shows</strong>
                <small>Curated for your house</small>
              </div>
              <div className="mock-tile">
                <span>⏱️</span>
                <strong>Sleep Timer &amp; Audio</strong>
                <small>FFmpeg built right in</small>
              </div>
              <div className="mock-tile">
                <span>🔄</span>
                <strong>1-Click Updates</strong>
                <small>Updates itself in Settings</small>
              </div>
            </div>
          )}

          {persona.screenMode === "qr" && (
            <div className="mock-qr">
              <div className="mock-qr-box" aria-hidden="true">
                <div className="qr-grid">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <span
                      key={i}
                      className={
                        [0, 1, 2, 4, 5, 10, 12, 14, 15, 18, 20, 21, 22, 24, 6, 8, 16].includes(i)
                          ? "on"
                          : ""
                      }
                    />
                  ))}
                </div>
              </div>
              <div className="mock-qr-text">
                <span className="mock-chip">SAME WI-FI · 15 SECONDS</span>
                <strong>Scan with your phone</strong>
                <p>Paste your GWS login on your phone — your TV signs in automatically.</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="tv-stand" />
    </div>
  );
}

export default function StreamerShowcase({ onJumpTrial, onJumpInstall }) {
  const [activeId, setActiveId] = useState("livetv");
  const persona = PERSONAS.find((p) => p.id === activeId) || PERSONAS[0];

  return (
    <section id="streamer" className="section-pad">
      <div className="container">
        <div className="section-head" style={{ maxWidth: 740 }}>
          <span className="eyebrow">● MEET GWS STREAMER</span>
          <h2>One custom app. Made for everyone in the house.</h2>
          <p>
            Instead of dumping you into some cluttered third-party app full of broken buttons, we built{" "}
            <strong style={{ color: "var(--foam)" }}>GWS Streamer</strong> exclusively for our members —
            fast on a normal remote, clean enough for anyone in the family, and tailored to how you actually
            watch.
          </p>
        </div>

        {/* Persona Switcher Pills */}
        <div className="persona-tabs" role="tablist" aria-label="Who GWS Streamer is built for">
          {PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={activeId === p.id}
              className={`persona-tab ${activeId === p.id ? "active" : ""}`}
              onClick={() => setActiveId(p.id)}
            >
              {p.tab}
            </button>
          ))}
        </div>

        {/* Interactive Split Stage */}
        <div className="showcase-grid">
          <div className="showcase-copy">
            <span className="tag">{persona.badge}</span>
            <h3>{persona.headline}</h3>
            <p className="showcase-blurb">{persona.blurb}</p>
            <ul className="check-list">
              {persona.bullets.map((b, idx) => (
                <li key={idx}>
                  <span className="chk">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="showcase-actions">
              {onJumpTrial && (
                <button type="button" className="btn btn-primary" onClick={onJumpTrial}>
                  Try It Free →
                </button>
              )}
              {onJumpInstall && (
                <button type="button" className="btn btn-ghost" onClick={onJumpInstall}>
                  See Install Guide
                </button>
              )}
            </div>
          </div>

          <TvMockup persona={persona} />
        </div>

        {/* Honest Quick Facts Strip */}
        <div className="facts-strip">
          <div className="fact-pill">
            <strong>Members-Only App</strong>
            <span>Built exclusively for Great White Streams households</span>
          </div>
          <div className="fact-pill">
            <strong>QR Sign-In</strong>
            <span>Paste login from your phone on the same Wi-Fi</span>
          </div>
          <div className="fact-pill">
            <strong>Self-Updating</strong>
            <span>Future updates happen right inside Settings</span>
          </div>
          <div className="fact-pill">
            <strong>No Bloated Junk</strong>
            <span>Hide categories your family doesn&apos;t watch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
