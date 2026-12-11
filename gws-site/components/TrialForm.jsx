"use client";
import { useState } from "react";

export default function TrialForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Request failed");
      setStatus("done");
      form.reset();
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-card">
        <div className="form-msg ok">
          Got it! We&apos;ll set up your trial and email your login + quick QR sign-in steps shortly.
        </div>
        <button
          className="btn btn-ghost"
          style={{ marginTop: 16 }}
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="t-name">Name</label>
        <input id="t-name" name="name" required placeholder="Your name" />
      </div>
      <div className="field">
        <label htmlFor="t-email">Email</label>
        <input id="t-email" name="email" type="email" required placeholder="you@email.com" />
      </div>
      <div className="field">
        <label htmlFor="t-service">What are you looking for?</label>
        <select id="t-service" name="service" defaultValue="GWS Streamer">
          <option value="GWS Streamer">GWS Streamer App (Recommended)</option>
          <option value="Hardware Bundle">Pre-loaded Firestick / onn. 4K Bundle</option>
          <option value="Not sure yet">Not sure yet — help me pick</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="t-device">What device is on your TV?</label>
        <input
          id="t-device"
          name="device"
          placeholder="e.g. Firestick 4K, onn. 4K Google TV, Shield, Sony TV…"
        />
      </div>
      <div className="field">
        <label htmlFor="t-message">Anything else? (optional)</label>
        <textarea
          id="t-message"
          name="message"
          placeholder="How many TVs, who referred you, or best way to reach you…"
        />
      </div>
      {status === "error" && <div className="form-msg err">{error}</div>}
      <button className="btn btn-primary btn-block" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send My Free Trial Request →"}
      </button>
      <p className="form-note">
        No card needed to try it. We&apos;ll send your login and easy setup steps by email.
      </p>
    </form>
  );
}
