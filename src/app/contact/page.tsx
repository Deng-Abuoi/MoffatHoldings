"use client";
import { useState } from "react";
import { config } from "@/lib/config";

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi, I'm ${formState.name}. ${formState.message}\n\nMy phone: ${formState.phone}`
    );
    window.open(`https://wa.me/${config.whatsapp}?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: "70px", minHeight: "100vh" }}>
      {/* Header */}
      <div
        style={{
          background: "#fafafa",
          borderBottom: "1px solid rgba(0,0,0,0.05)",
          padding: "4rem 1.5rem 3rem",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 400,
            color: "#0a0a0a",
            letterSpacing: "-0.02em",
            marginBottom: "1rem",
          }}
        >
          Get in Touch
        </h1>
        <p style={{ color: "#555555", maxWidth: "450px", margin: "0 auto", lineHeight: 1.7, letterSpacing: "0.05em", textTransform: "uppercase", fontSize: "0.85rem" }}>
          We respond quickly. Reach us for the fastest reply.
        </p>
      </div>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "3rem 1.5rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Contact Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${config.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card whatsapp"
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "0",
                background: "#0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <div style={{ color: "#0a0a0a", fontWeight: 600, fontSize: "0.95rem", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Chat on WhatsApp
              </div>
              <div style={{ color: "#555555", fontSize: "0.85rem" }}>{config.phoneFormatted} — Fastest reply</div>
            </div>
          </a>

          {/* Call */}
          <a
            href={`tel:${config.phone}`}
            className="contact-card call"
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "0",
                background: "transparent",
                border: "1px solid #0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#0a0a0a">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
            </div>
            <div>
              <div style={{ color: "#0a0a0a", fontWeight: 600, fontSize: "0.95rem", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Call Us Directly
              </div>
              <div style={{ color: "#555555", fontSize: "0.85rem" }}>{config.phoneFormatted}</div>
            </div>
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@moffat.holdings"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card tiktok"
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "0",
                background: "transparent",
                border: "1px solid #0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#0a0a0a">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
              </svg>
            </div>
            <div>
              <div style={{ color: "#0a0a0a", fontWeight: 600, fontSize: "0.95rem", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Follow on TikTok
              </div>
              <div style={{ color: "#555555", fontSize: "0.85rem" }}>@moffat.holdings</div>
            </div>
          </a>

          {/* Location */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
              padding: "1.5rem",
              background: "#ffffff",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: "0",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "0",
                background: "transparent",
                border: "1px solid #0a0a0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#0a0a0a">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <div>
              <div style={{ color: "#0a0a0a", fontWeight: 600, fontSize: "0.95rem", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Based in Nairobi
              </div>
              <div style={{ color: "#555555", fontSize: "0.85rem" }}>
                Kileleshwa · Kilimani · Westlands · Lavington
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid rgba(0,0,0,0.05)",
            borderRadius: "0",
            padding: "2.5rem",
          }}
        >
          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
              <h3 style={{ color: "#0a0a0a", fontWeight: 500, fontSize: "1.2rem", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Message Sent
              </h3>
              <p style={{ color: "#555555", fontSize: "0.875rem", marginBottom: "2rem" }}>
                WhatsApp has been opened with your message. We'll reply shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                style={{
                  padding: "12px 24px",
                  borderRadius: "0",
                  border: "1px solid #0a0a0a",
                  background: "transparent",
                  color: "#0a0a0a",
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "0.875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = "#0a0a0a"; e.currentTarget.style.color = "#ffffff"; }}
                onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#0a0a0a"; }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <>
              <h2 style={{ fontFamily: "var(--font-display)", color: "#0a0a0a", fontWeight: 400, fontSize: "1.5rem", marginBottom: "2rem" }}>
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                  <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px", display: "block" }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px", display: "block" }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="+254 7XX XXX XXX"
                    className="form-input"
                  />
                </div>
                <div>
                  <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px", display: "block" }}>
                    Message
                  </label>
                  <textarea
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="I'm looking for a 2BR apartment in Kileleshwa for rent..."
                    rows={4}
                    className="form-input"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-submit"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Send via WhatsApp
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .contact-card {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          padding: 1.5rem;
          border-radius: 0;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.05);
          background: #ffffff;
        }
        .contact-card:hover {
          border-color: #0a0a0a;
        }
        
        .form-input {
          width: 100%;
          padding: 14px;
          border-radius: 0;
          border: 1px solid rgba(0,0,0,0.1);
          background: #ffffff;
          color: #0a0a0a;
          font-size: 0.95rem;
          outline: none;
          font-family: inherit;
          box-sizing: border-box;
          transition: border-color 0.3s ease;
        }
        .form-input:focus {
          border-color: #0a0a0a;
        }
        
        .btn-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: transparent;
          color: #0a0a0a;
          padding: 16px;
          border-radius: 0;
          font-weight: 500;
          font-size: 0.85rem;
          text-transform: uppercase;
          letterSpacing: 0.05em;
          border: 1px solid #0a0a0a;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }
        .btn-submit:hover {
          background: #0a0a0a;
          color: #ffffff;
        }
      `}</style>
    </div>
  );
}
