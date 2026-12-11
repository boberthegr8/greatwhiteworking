"use client";

import Link from "next/link";
import AppIcon from "./AppIcon";

export default function Nav({ activeMode = null, onSelectMode = null }) {
  function handleJump(e, targetMode, sectionId) {
    if (onSelectMode) {
      e.preventDefault();
      onSelectMode(targetMode, sectionId);
    }
  }

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link
          href="/"
          className="brand"
          onClick={(e) => {
            if (onSelectMode && activeMode !== "splash") {
              e.preventDefault();
              onSelectMode("splash");
            }
          }}
        >
          <AppIcon size={40} />
          <span>
            GWS<small>Great White Streams</small>
          </span>
        </Link>

        <div className="nav-links">
          <Link href="/#streamer" onClick={(e) => handleJump(e, "new", "streamer")}>
            GWS Streamer
          </Link>
          <Link href="/#devices" onClick={(e) => handleJump(e, "new", "devices")}>
            Devices
          </Link>
          <Link href="/install" onClick={(e) => handleJump(e, "existing", "install")}>
            Install Guide
          </Link>
          <Link href="/#contact" onClick={(e) => handleJump(e, "existing", "contact")}>
            Support
          </Link>
        </div>

        <div className="nav-cta">
          <Link href="/admin" className="btn btn-ghost">
            Admin
          </Link>
          <Link
            href="/#trial"
            className="btn btn-primary"
            onClick={(e) => handleJump(e, "new", "trial")}
          >
            Free Trial
          </Link>
        </div>
      </div>
    </nav>
  );
}
