"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { config } from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(255,255,255,0.95)"
          : "rgba(255,255,255,0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <nav
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 2rem",
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}
        >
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
            }}
          >
            M
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "1.4rem",
              color: "#0a0a0a",
              letterSpacing: "-0.01em",
            }}
          >
            Moffat <span style={{ color: "#555555" }}>Holdings</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
          className="hidden-mobile"
        >
          {[
            { label: "Home", href: "/" },
            { label: "Listings", href: "/listings" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/${config.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-whatsapp-btn"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#0a0a0a",
            cursor: "pointer",
            padding: "8px",
            display: "none",
          }}
          className="show-mobile"
          aria-label="Toggle menu"
        >
          <div style={{ width: "24px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <span
              style={{
                display: "block",
                height: "1px",
                background: "#0a0a0a",
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                height: "1px",
                background: "#0a0a0a",
                transition: "all 0.3s",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                height: "1px",
                background: "#0a0a0a",
                transition: "all 0.3s",
                transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
              }}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(20px)",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            borderTop: "1px solid rgba(0,0,0,0.05)",
            height: "100vh",
          }}
        >
          {[
            { label: "Home", href: "/" },
            { label: "Listings", href: "/listings" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#0a0a0a",
                textDecoration: "none",
                fontWeight: 400,
                fontSize: "1.2rem",
                padding: "15px 0",
                borderBottom: "1px solid rgba(0,0,0,0.05)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`https://wa.me/${config.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#0a0a0a",
              color: "#fff",
              padding: "18px 24px",
              borderRadius: "0",
              fontWeight: 400,
              fontSize: "1rem",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "1rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            WhatsApp Us
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
        .nav-link {
          color: #555555;
          textDecoration: none;
          font-weight: 500;
          font-size: 0.85rem;
          text-transform: uppercase;
          transition: color 0.3s ease;
          letter-spacing: 0.1em;
        }
        .nav-link:hover {
          color: #0a0a0a;
        }
        .nav-whatsapp-btn {
          background: transparent;
          color: #0a0a0a;
          border: 1px solid #0a0a0a;
          padding: 12px 24px;
          border-radius: 0;
          font-weight: 500;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }
        .nav-whatsapp-btn:hover {
          background: #0a0a0a;
          color: #ffffff;
        }
      `}</style>
    </header>
  );
}
