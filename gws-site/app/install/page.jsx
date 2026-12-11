import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import InstallGuide from "@/components/InstallGuide";

export const metadata = {
  title: "Install GWS Streamer — Firestick & Google TV | Great White Streams",
  description:
    "Step-by-step Firestick and Google TV install guide for GWS Streamer v2.13.4 using Downloader code 2354198.",
};

export default function InstallPage({ searchParams }) {
  const defaultDevice =
    searchParams?.device === "google-tv" ? "google-tv" : "firestick";

  return (
    <>
      <Nav />
      <main className="section-pad" style={{ paddingTop: 44 }}>
        <div className="container">
          <InstallGuide defaultDevice={defaultDevice} />
          <div className="band" style={{ marginTop: 42, padding: "34px 28px" }}>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 30px)" }}>Need your login or a hand setting up?</h2>
            <p style={{ marginBottom: 20 }}>
              New to Great White Streams or need help with your account? Jump back to the main page.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/#trial" className="btn btn-primary">Request a Free Trial →</Link>
              <Link href="/#contact" className="btn btn-ghost">Contact Support</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
