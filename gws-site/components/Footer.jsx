import Link from "next/link";
import AppIcon from "./AppIcon";

export default function Footer() {
  const tg = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_URL || "#";
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="foot-inner">
          <div style={{ maxWidth: 340 }}>
            <Link href="/" className="brand">
              <AppIcon size={40} />
              <span>
                GWS
                <small>Great White Streams</small>
              </span>
            </Link>
            <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 14 }}>
              Home of <strong>GWS Streamer</strong> — custom TV streaming setup, Firestick &amp;
              Google TV guides, and real human support.
            </p>
          </div>

          <div className="foot-links">
            <div className="foot-col">
              <h5>New Customers</h5>
              <Link href="/#streamer">Meet GWS Streamer</Link>
              <Link href="/#devices">Supported Devices</Link>
              <Link href="/#trial">Free Trial</Link>
            </div>
            <div className="foot-col">
              <h5>Existing Customers</h5>
              <Link href="/install">Firestick Install Guide</Link>
              <Link href="/install?device=google-tv">Google TV Install Guide</Link>
              <Link href="/#contact">Support</Link>
              {tg && tg !== "#" && (
                <a href={tg} target="_blank" rel="noreferrer">
                  Telegram Chat
                </a>
              )}
            </div>
            <div className="foot-col">
              <h5>Members</h5>
              <Link href="/admin">Admin Panel</Link>
              <Link href="/hush-update">Legacy Update Guide</Link>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {year} Great White Streams.</span>
          <span>VOD &amp; Free TV offered as-is · No uptime guarantees</span>
        </div>
      </div>
    </footer>
  );
}
