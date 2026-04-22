"use client";
import Link from "next/link";
import { config } from "@/lib/config";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#ffffff",
        borderTop: "1px solid rgba(0,0,0,0.05)",
        padding: "4rem 2rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "3rem",
            marginBottom: "4rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1.5rem" }}>
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "#0a0a0a",
                  borderRadius: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: "20px",
                  color: "#ffffff",
                  flexShrink: 0,
                }}
              >
                M
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "1.4rem", color: "#0a0a0a" }}>
                Moffat <span style={{ color: "#555555" }}>Holdings</span>
              </span>
            </div>
            <p style={{ color: "#555555", fontSize: "0.9rem", lineHeight: "1.8", maxWidth: "280px" }}>
              Premium real estate in Nairobi's most sought-after neighborhoods. Refined living, elevated lifestyle.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "1.5rem" }}>
              <a
                href="https://www.tiktok.com/@moffat.holdings"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="TikTok"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: "#0a0a0a", fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              Quick Links
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { label: "Home", href: "/" },
                { label: "All Listings", href: "/listings" },
                { label: "For Rent", href: "/listings?type=rent" },
                { label: "For Sale", href: "/listings?type=sale" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="footer-link"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h3 style={{ color: "#0a0a0a", fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              Locations
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {["Kileleshwa", "Kilimani", "Westlands", "Lavington"].map((loc) => (
                <Link
                  key={loc}
                  href={`/listings?location=${loc}`}
                  className="footer-link"
                >
                  {loc}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ color: "#0a0a0a", fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              Contact
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <a
                href={`tel:${config.phone}`}
                className="footer-link footer-contact-link"
              >
                Call: {config.phoneFormatted}
              </a>
              <a
                href={`https://wa.me/${config.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0a0a0a", textDecoration: "none", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "8px", fontWeight: 400, transition: "color 0.3s ease" }}
                className="footer-whatsapp-link"
              >
                WhatsApp Us
              </a>
              <p style={{ color: "#555555", fontSize: "0.9rem", marginTop: "0.5rem" }}>Nairobi, Kenya</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(0,0,0,0.05)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <p style={{ color: "#555555", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            © {new Date().getFullYear()} Moffat Holdings. All rights reserved.
          </p>
          <p style={{ color: "#555555", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            TikTok:{" "}
            <a
              href="https://www.tiktok.com/@moffat.holdings"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#0a0a0a", textDecoration: "none", fontWeight: 500 }}
            >
              @moffat.holdings
            </a>
          </p>
        </div>
      </div>
      <style>{`
        .footer-social-btn {
          width: 40px;
          height: 40px;
          border-radius: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.1);
          color: #0a0a0a;
        }
        .footer-social-btn:hover {
          background: #0a0a0a;
          color: #ffffff;
        }
        .footer-link {
          color: #555555;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: #0a0a0a;
        }
        .footer-contact-link {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .footer-whatsapp-link:hover {
          color: #555555 !important;
        }
      `}</style>
    </footer>
  );
}
