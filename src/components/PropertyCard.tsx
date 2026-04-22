"use client";
import Link from "next/link";
import Image from "next/image";
import { Property } from "@/lib/properties";
import { config } from "@/lib/config";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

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

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const waMessage = encodeURIComponent(
    `Hi, I'm interested in the ${property.title} in ${property.location} (${property.priceLabel}). Please share more details.`
  );

  return (
    <>
      <Link
        href={`/listings/${property.id}`}
        className={`property-card animate-fade-in-up`}
        style={{ textDecoration: "none", display: "block", animationDelay: `${index * 80}ms`, animationFillMode: "both" }}
      >
        <article className="card-inner">
          {/* Image */}
          <div className="card-image-wrap">
            <Image
              src={property.image}
              alt={`${property.title} in ${property.location}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="card-image"
            />
            <div className="card-image-overlay" />
            {property.badge && <div className="card-badge">{property.badge}</div>}
            <div
              className="card-type-badge"
              style={{
                background: property.type === "rent" ? "rgba(37,211,102,0.15)" : "rgba(0,0,0,0.05)",
                border: `1px solid ${property.type === "rent" ? "rgba(37,211,102,0.4)" : "rgba(0,0,0,0.1)"}`,
                color: property.type === "rent" ? "#25D366" : "#111111",
              }}
            >
              For {property.type === "rent" ? "Rent" : "Sale"}
            </div>
            <div className="card-price-overlay">
              <div className="card-price">{property.priceLabel}</div>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: "1.2rem" }}>
            <h3 className="card-title">{property.title}</h3>
            <div className="card-meta">
              <span className="card-meta-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#111111" style={{ flexShrink: 0 }}>
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                {property.location}
              </span>
              <span className="card-meta-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#111111" style={{ flexShrink: 0 }}>
                  <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z" />
                </svg>
                {property.bedroomLabel}
              </span>
              {property.size && <span className="card-meta-item">📐 {property.size}</span>}
            </div>

            <div className="card-amenities">
              {property.amenities.slice(0, 3).map((amenity) => (
                <span key={amenity} className="card-amenity-tag">
                  {amenityIcons[amenity] || "✓"} {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="card-amenity-more">+{property.amenities.length - 3} more</span>
              )}
            </div>

            <a
              href={`https://wa.me/${config.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="card-cta"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Enquire on WhatsApp
            </a>
          </div>
        </article>
      </Link>

      <style>{`
        .card-inner {
          background: #ffffff;
          border: 1px solid rgba(0,0,0,0.05);
          border-radius: 0;
          overflow: hidden;
          transition: all 0.4s ease;
          cursor: pointer;
        }
        .card-inner:hover {
          border-color: rgba(0,0,0,0.2);
        }
        .card-image-wrap {
          position: relative;
          height: 250px;
          overflow: hidden;
        }
        .card-image {
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-inner:hover .card-image {
          transform: scale(1.03);
        }
        .card-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%);
        }
        .card-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: #0a0a0a;
          color: #ffffff;
          padding: 6px 12px;
          border-radius: 0;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }
        .card-type-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          padding: 6px 12px;
          border-radius: 0;
          font-size: 0.65rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          backdrop-filter: blur(4px);
        }
        .card-price-overlay {
          position: absolute;
          bottom: 16px;
          left: 16px;
          right: 16px;
        }
        .card-price {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 400;
          color: #fff;
          letter-spacing: 0.02em;
        }
        .card-title {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 400;
          color: #0a0a0a;
          margin-bottom: 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .card-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .card-meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #555555;
          font-size: 0.8rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .card-amenities {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        .card-amenity-tag {
          border: 1px solid rgba(0,0,0,0.05);
          color: #555555;
          padding: 4px 10px;
          border-radius: 0;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .card-amenity-more {
          background: rgba(0,0,0,0.02);
          color: #0a0a0a;
          padding: 4px 10px;
          border-radius: 0;
          font-size: 0.7rem;
        }
        .card-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: transparent;
          border: 1px solid #0a0a0a;
          color: #0a0a0a;
          padding: 14px;
          border-radius: 0;
          font-weight: 400;
          font-size: 0.85rem;
          text-decoration: none;
          transition: all 0.3s ease;
          width: 100%;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .card-cta:hover {
          background: #0a0a0a;
          color: #ffffff;
        }
      `}</style>
    </>
  );
}
