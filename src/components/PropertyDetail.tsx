"use client";
import Image from "next/image";
import Link from "next/link";
import { Property } from "@/lib/properties";
import { config } from "@/lib/config";

const amenityIcons: Record<string, string> = {
  "Swimming Pool": "🏊",
  "Heated Pool": "🏊",
  "Gym": "💪",
  "Generator": "⚡",
  "24/7 Security": "🔒",
  "Parking": "🚗",
  "Basement Parking": "🚗",
  "Borehole Water": "💧",
  "High-Speed Lifts": "🛗",
  "Kids Play Area": "🎠",
  "Landscaped Gardens": "🌿",
  "Private Garden": "🌿",
  "Rooftop Lounge": "🏙️",
  "Sky Terrace": "🏙️",
  "Sauna & Steam": "🧖",
  "Entertainment Lounge": "🎭",
  "Residents Lounge": "🛋️",
  "High-Speed Internet": "📶",
  "DSQ": "🏠",
  "CCTV": "📷",
  "Electric Fence": "⚡",
};

export default function PropertyDetail({ property }: { property: Property }) {
  const waMessage = encodeURIComponent(
    `Hi, I'm interested in the ${property.title} in ${property.location} (${property.priceLabel}). Please share more details.`
  );

  return (
    <div style={{ paddingTop: "70px", minHeight: "100vh" }}>
      {/* Back nav */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "1.5rem 1.5rem 0" }}>
        <Link
          href="/listings"
          className="back-link"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          Back to Listings
        </Link>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "1.5rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) 340px",
            gap: "2rem",
            alignItems: "start",
          }}
          className="detail-grid"
        >
          {/* Left */}
          <div>
            {/* Image */}
            <div
              style={{
                position: "relative",
                height: "500px",
                borderRadius: "0",
                overflow: "hidden",
                marginBottom: "3rem",
              }}
            >
              <Image
                src={property.image}
                alt={`${property.title} in ${property.location}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 65vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 40%)",
                }}
              />
              {/* Badges */}
              <div style={{ position: "absolute", top: "20px", left: "20px", display: "flex", gap: "10px" }}>
                {property.badge && (
                  <div
                    style={{
                      background: "#0a0a0a",
                      color: "#ffffff",
                      padding: "8px 16px",
                      fontSize: "0.7rem",
                      fontWeight: 500,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {property.badge}
                  </div>
                )}
                <div
                  style={{
                    background: "rgba(255,255,255,0.9)",
                    border: "1px solid rgba(0,0,0,0.1)",
                    color: "#0a0a0a",
                    padding: "8px 16px",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  For {property.type === "rent" ? "Rent" : "Sale"}
                </div>
              </div>
            </div>

            {/* Title & Meta */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 400,
                color: "#0a0a0a",
                letterSpacing: "-0.01em",
                marginBottom: "1.5rem",
              }}
            >
              {property.title}
            </h1>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem", marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555555", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {property.location}, Nairobi
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555555", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {property.bedroomLabel}
              </div>
              {property.size && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#555555", fontSize: "0.9rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  {property.size}
                </div>
              )}
            </div>

            {/* Amenities */}
            <div
              style={{
                background: "transparent",
                marginBottom: "4rem",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  color: "#0a0a0a",
                  marginBottom: "2rem",
                }}
              >
                Building Amenities
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                  gap: "1rem",
                }}
              >
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "16px",
                      background: "rgba(0,0,0,0.02)",
                      border: "1px solid rgba(0,0,0,0.05)",
                      color: "#0a0a0a",
                      fontSize: "0.85rem",
                      fontWeight: 400,
                      letterSpacing: "0.02em",
                    }}
                  >
                    <span style={{ fontSize: "1.2rem", opacity: 0.8 }}>{amenityIcons[amenity] || "✓"}</span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div
              style={{
                background: "transparent",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  color: "#0a0a0a",
                  marginBottom: "2rem",
                }}
              >
                About This Property
              </h2>
              <p style={{ color: "#555555", lineHeight: 2, fontSize: "1rem", fontWeight: 300 }}>
                This {property.bedroomLabel.toLowerCase()} apartment is located in the prime neighborhood of{" "}
                <strong style={{ color: "#111111" }}>{property.location}</strong>, Nairobi. Offering modern finishes and
                premium amenities, it is ideal for those seeking{" "}
                {property.type === "rent" ? "comfortable rental living" : "a smart real estate investment"}.
                The property is listed at <strong style={{ color: "#111111" }}>{property.priceLabel}</strong>{property.type === "rent" ? " per month" : ""} and
                comes with access to all building facilities including{" "}
                {property.amenities.slice(0, 3).join(", ")}, and more.
                {property.size && ` Total area is ${property.size}.`}
              </p>
            </div>
          </div>

          {/* Right — Sticky CTA sidebar */}
          <div>
            <div
              style={{
                position: "sticky",
                top: "90px",
                background: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: "0",
                padding: "2.5rem 2rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.2rem",
                  fontWeight: 400,
                  color: "#0a0a0a",
                  marginBottom: "8px",
                  letterSpacing: "-0.01em",
                }}
              >
                {property.priceLabel}
              </div>
              <p style={{ color: "#555555", fontSize: "0.85rem", marginBottom: "2rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {property.type === "rent" ? "Per month" : "Total price"}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0", marginBottom: "2.5rem" }}>
                {[
                  { label: "Type", value: `For ${property.type}` },
                  { label: "Location", value: property.location },
                  { label: "Bedrooms", value: property.bedroomLabel },
                  ...(property.size ? [{ label: "Size", value: property.size }] : []),
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "16px 0",
                      borderBottom: "1px solid rgba(0,0,0,0.05)",
                    }}
                  >
                    <span style={{ color: "#555555", fontSize: "0.85rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>{row.label}</span>
                    <span style={{ color: "#0a0a0a", fontSize: "0.9rem", fontWeight: 500, textTransform: "capitalize" }}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={`https://wa.me/${config.whatsapp}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-full"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Enquire on WhatsApp
              </a>

              <a
                href={`tel:${config.phone}`}
                className="btn-outline-full"
              >
                Call: 0706 269 159
              </a>

              <p style={{ color: "#a0a0a0", fontSize: "0.7rem", textAlign: "center", marginTop: "1.5rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Moffat Holdings · Nairobi
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #555555;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }
        .back-link:hover {
          color: #0a0a0a;
        }
        .btn-whatsapp-full {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: #0a0a0a;
          color: #fff;
          padding: 18px;
          border-radius: 0;
          font-weight: 400;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          margin-bottom: 12px;
          width: 100%;
          box-sizing: border-box;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .btn-whatsapp-full:hover {
          background: #333333;
        }
        .btn-outline-full {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: transparent;
          color: #0a0a0a;
          border: 1px solid #0a0a0a;
          padding: 16px;
          border-radius: 0;
          font-weight: 400;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          width: 100%;
          box-sizing: border-box;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .btn-outline-full:hover {
          background: #0a0a0a;
          color: #ffffff;
        }
      `}</style>
    </div>
  );
}
