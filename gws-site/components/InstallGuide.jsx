"use client";

import { useState } from "react";

const DOWNLOADER_CODE = "2354198";
const APK_URL =
  "https://github.com/boberthegr8/greatwhitestreams4/releases/download/gws-streamer-v2.13.4/GWS-Streamer-2.13.4.apk";

function StepCard({ number, badge, title, children, accent = "var(--cyan)" }) {
  return (
    <div className="gws-step" style={{ "--step-accent": accent }}>
      <div className="gws-step-num">{number}</div>
      <div className="gws-step-body">
        <div className="gws-step-head">
          <h3>{title}</h3>
          {badge && <span className="gws-step-badge">{badge}</span>}
        </div>
        <div className="gws-step-content">{children}</div>
      </div>
    </div>
  );
}

export default function InstallGuide({ defaultDevice = "firestick", compactHero = false }) {
  const [device, setDevice] = useState(defaultDevice);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(DOWNLOADER_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <div className="install-wrap">
      {!compactHero && (
        <div className="section-head" style={{ marginBottom: 28 }}>
          <span className="eyebrow">● GWS STREAMER v2.13.4 INSTALL GUIDE</span>
          <h2>Up and watching in 5 minutes.</h2>
          <p>
            Pick your device below and follow the numbers in order. Once{" "}
            <strong style={{ color: "var(--foam)" }}>GWS Streamer</strong> is installed,
            future updates happen right inside the app.
          </p>
        </div>
      )}

      {/* Downloader Code Hero Card */}
      <div className="code-banner">
        <div className="code-banner-left">
          <span className="code-label">DOWNLOADER APP SHORT CODE</span>
          <div className="code-row">
            <span className="code-digits" aria-label="Downloader code 2354198">
              {DOWNLOADER_CODE}
            </span>
            <button type="button" className="btn btn-primary code-copy-btn" onClick={copyCode}>
              {copied ? "✓ Copied!" : "Copy Code"}
            </button>
          </div>
          <p className="code-meta">
            Installs <strong>GWS Streamer v2.13.4</strong> (~4.7 MB) · Works on Firestick &amp; Google TV
          </p>
        </div>
        <div className="code-banner-notes">
          <div className="mini-tip">
            <strong>Heads-up on the filename:</strong> Downloader may briefly show{" "}
            <code>GWS-Player-2.7.0.apk</code> while downloading. That&apos;s normal — it installs the
            latest <strong>GWS Streamer</strong> app.
          </div>
          <div className="mini-tip">
            <strong>Not your login:</strong> <code>{DOWNLOADER_CODE}</code> only downloads the app.
            Sign in with your GWS credentials (or scan the TV QR code with your phone) after it opens.
          </div>
        </div>
      </div>

      {/* Device Switcher */}
      <div className="device-tabs" role="tablist" aria-label="Choose your TV device">
        <button
          type="button"
          role="tab"
          aria-selected={device === "firestick"}
          className={`device-tab ${device === "firestick" ? "active" : ""}`}
          onClick={() => setDevice("firestick")}
        >
          <span className="device-tab-ico">🔥</span>
          <span>
            <strong>Firestick / Fire TV</strong>
            <small>Amazon Fire OS devices</small>
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={device === "google-tv"}
          className={`device-tab ${device === "google-tv" ? "active" : ""}`}
          onClick={() => setDevice("google-tv")}
        >
          <span className="device-tab-ico">📺</span>
          <span>
            <strong>Google TV / Android TV</strong>
            <small>onn. 4K, Chromecast, Shield, Sony/TCL/Hisense</small>
          </span>
        </button>
      </div>

      {/* FIRESTICK STEPS */}
      {device === "firestick" && (
        <div className="steps-stack">
          <div className="callout callout-warn">
            <strong>⚠️ Quick Firestick Check (Vega OS):</strong> GWS Streamer runs on standard
            Android <strong>Fire OS</strong> Firesticks. Newer <strong>Vega OS</strong> models —
            specifically the <em>Fire TV Stick 4K Select (2025)</em> and{" "}
            <em>Fire TV Stick HD (2026)</em> — block Android APKs and can&apos;t install custom apps.
            (Need a solid cheap upgrade? An <strong>onn. 4K Google TV</strong> box works great.)
          </div>

          <StepCard number="1" badge="APPSTORE" title="Install Downloader & open it once">
            <p>
              From the Firestick home screen, open <strong>Find / Search</strong>, search for{" "}
              <strong>Downloader</strong> (the orange icon by AFTVnews), and install it.
            </p>
            <p>
              <strong>Important:</strong> Open Downloader once and click <strong>Allow</strong> on
              the storage prompt before moving to Step 2 — otherwise it won&apos;t show up in Settings.
            </p>
          </StepCard>

          <StepCard number="2" badge="REQUIRED" title="Allow Unknown Apps for Downloader">
            <p>
              Go to <span className="kbd-path">Settings → My Fire TV (or Device &amp; Software) → Developer Options</span>.
            </p>
            <div className="callout callout-info">
              <strong>Don&apos;t see Developer Options?</strong> Go to{" "}
              <span className="kbd-path">My Fire TV → About</span>, highlight your Fire TV device name
              at the top, and press the center <strong>Select</strong> button <strong>7 times fast</strong>{" "}
              until it says <em>&ldquo;No need, you are already a developer.&rdquo;</em> Press Back once and
              Developer Options will appear.
            </div>
            <p>
              Open <strong>Install Unknown Apps</strong> → select <strong>Downloader</strong> → turn it{" "}
              <strong>ON</strong>. <em>(Leave ADB Debugging OFF.)</em>
            </p>
          </StepCard>

          <StepCard number="3" badge="DOWNLOAD" title={`Type code ${DOWNLOADER_CODE} into Downloader`}>
            <p>
              Open <strong>Downloader</strong>, make sure <strong>Home</strong> is highlighted on the left,
              click the URL box, type <strong>{DOWNLOADER_CODE}</strong> (no spaces), and hit{" "}
              <strong>Go</strong>.
            </p>
            <p>
              Wait through the 5-second redirect screen — the GWS Streamer file (~4.7 MB) downloads automatically.
            </p>
          </StepCard>

          <StepCard number="4" badge="INSTALL & CLEANUP" title="Install, then delete the installer file" accent="var(--ok)">
            <p>
              When the install prompt pops up, click <strong>Install</strong>.
            </p>
            <p>
              Once it finishes, click <strong>Done</strong> (not Open yet). Back in Downloader, click{" "}
              <strong>Delete</strong> → <strong>Delete</strong> to clear the leftover APK file and keep
              your Firestick fast.
            </p>
          </StepCard>

          <StepCard number="5" badge="SIGN IN" title="Open GWS Streamer & scan the QR code" accent="var(--ok)">
            <p>
              Press Home, open <strong>Your Apps &amp; Channels</strong>, and launch{" "}
              <strong>GWS Streamer</strong> (press the Menu button <code>☰</code> to move it to the front
              of your home row).
            </p>
            <p>
              <strong>Skip typing with the remote:</strong> Scan the <strong>QR code</strong> on your TV
              with your phone (connected to the same Wi-Fi) to drop your GWS login straight onto the TV.
            </p>
          </StepCard>
        </div>
      )}

      {/* GOOGLE TV / ANDROID TV STEPS */}
      {device === "google-tv" && (
        <div className="steps-stack">
          <StepCard number="1" badge="PLAY STORE" title="Install Downloader from Google Play">
            <p>
              Open the <strong>Google Play Store</strong> on your Google TV / Android TV (onn. 4K,
              Chromecast, Google TV Streamer, Shield, Sony, TCL, or Hisense).
            </p>
            <p>
              Search for <strong>Downloader</strong> (orange icon by AFTVnews), install it, open it once,
              and tap <strong>Allow</strong> when asked for media/storage permissions.
            </p>
          </StepCard>

          <StepCard number="2" badge="PERMISSIONS" title="Turn on Install Unknown Apps">
            <p>
              Press Home → open <strong>Settings ⚙️</strong> →{" "}
              <span className="kbd-path">Apps → Special app access → Install unknown apps</span> → find{" "}
              <strong>Downloader</strong> and switch it <strong>ON / Allowed</strong>.
            </p>
            <div className="callout callout-info">
              <strong>Greyed out or missing on Google TV?</strong> Go to{" "}
              <span className="kbd-path">Settings → System → About</span>, scroll down to{" "}
              <strong>Android TV OS build</strong>, and press <strong>OK 7 times</strong> until it says{" "}
              <em>&ldquo;You are now a developer!&rdquo;</em> Then return to{" "}
              <span className="kbd-path">Apps → Special app access → Install unknown apps</span> and enable
              Downloader.
            </div>
          </StepCard>

          <StepCard number="3" badge="DOWNLOAD" title={`Open Downloader & enter ${DOWNLOADER_CODE}`}>
            <p>
              Launch <strong>Downloader</strong>, click the URL/Search box on the <strong>Home</strong> tab,
              type <strong>{DOWNLOADER_CODE}</strong>, and click <strong>Go</strong>.
            </p>
            <p>Wait 5 seconds and the APK will download automatically.</p>
          </StepCard>

          <StepCard number="4" badge="IMPORTANT" title="Install & clear Google Play Protect" accent="var(--warn)">
            <p>
              Tap <strong>Install</strong> when prompted.
            </p>
            <div className="callout callout-warn">
              <strong>⚠️ If Google Play Protect warns &ldquo;Unrecognized app&rdquo;:</strong>
              <ol className="compact-ol">
                <li>
                  Click <strong>&ldquo;More details&rdquo;</strong> (small text or dropdown arrow below the warning).
                </li>
                <li>
                  Click <strong>&ldquo;Install anyway&rdquo;</strong> — do <strong>not</strong> click
                  &ldquo;Got it&rdquo; or &ldquo;Cancel&rdquo;.
                </li>
              </ol>
              <small style={{ color: "var(--muted)", display: "block", marginTop: 8 }}>
                If Google TV instead opens a permission popup on the first try, tap <strong>Settings</strong>,
                toggle Downloader ON, then go back to <strong>Downloader → Files</strong> to install without
                re-downloading.
              </small>
            </div>
          </StepCard>

          <StepCard number="5" badge="READY" title="Delete the APK, pin GWS Streamer & scan QR" accent="var(--ok)">
            <p>
              When installation finishes, click <strong>Done</strong> → in Downloader click{" "}
              <strong>Delete → Delete</strong> to keep your storage clean.
            </p>
            <p>
              Press Home, find <strong>GWS Streamer</strong> in Your Apps (hold OK →{" "}
              <strong>Move</strong> or <strong>Add to Favorites</strong>), open it, and scan the{" "}
              <strong>QR code</strong> with your phone on the same Wi-Fi to sign in effortlessly.
            </p>
          </StepCard>
        </div>
      )}

      {/* After-install Pro Tips */}
      <div className="tips-grid">
        <div className="tip-card">
          <div className="tip-ico">🔄</div>
          <h4>Future Updates Are Built In</h4>
          <p>
            You don&apos;t need Downloader next time. Open{" "}
            <strong>Settings → Check for updates</strong> inside GWS Streamer. On your first in-app
            update, Android will ask once to allow unknown apps for GWS Streamer itself.
          </p>
        </div>
        <div className="tip-card">
          <div className="tip-ico">🎮</div>
          <h4>TV Remote Cheat Sheet</h4>
          <p>
            In the Live TV Guide, press <strong>Left</strong> (or <strong>Back</strong>) to pop open
            categories, <strong>Left</strong> again for the main menu, and <strong>Right / Back</strong>{" "}
            to snap back to the full-screen guide.
          </p>
        </div>
        <div className="tip-card">
          <div className="tip-ico">🛡️</div>
          <h4>Keep Old Apps Until Tested</h4>
          <p>
            Leave any older streaming app installed until you&apos;ve signed into GWS Streamer and played
            a live channel. Need the raw APK for an Android phone/tablet?{" "}
            <a href={APK_URL} target="_blank" rel="noreferrer">
              Direct APK download →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
