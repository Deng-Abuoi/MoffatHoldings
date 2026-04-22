"use client";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { getFeaturedProperties } from "@/lib/properties";
import { config } from "@/lib/config";

const stats = [
  { value: "50+", label: "Properties Listed" },
  { value: "4", label: "Prime Locations" },
  { value: "5★", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

const neighborhoods = [
  { name: "Kileleshwa", count: 5, tag: "Residential", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80" },
  { name: "Westlands", count: 3, tag: "Commercial Hub", image: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=600&q=80" },
  { name: "Kilimani", count: 3, tag: "Mixed Use", image: "https://images.unsplash.com/photo-1549517045-bc93de075e53?w=600&q=80" },
  { name: "Lavington", count: 1, tag: "Upmarket", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80" },
];

export default function HomePage() {
  const featured = getFeaturedProperties();

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-gradient" />
        <div className="hero-orb" />

        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span className="hero-pill-text">NAIROBI&apos;S FINEST PROPERTIES</span>
          </div>

          <h1 className="hero-title">
            Live in <span className="text-gold-gradient">Refined Style</span> in Nairobi
          </h1>

          <p className="hero-subtitle">
            Discover premium apartments for rent and sale across Nairobi&apos;s prime neighborhoods.
            Elevated lifestyle. Exceptional quality. Unmatched convenience.
          </p>

          <div className="hero-ctas">
            <Link href="/listings" className="btn-gold">
              Browse Properties
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </Link>
            <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp-outline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat with Us
            </a>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="section-container">
        <div className="section-header">
          <div className="section-pill"><span>HAND-PICKED</span></div>
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-subtitle">Curated selection of our finest properties across Nairobi&apos;s most desirable neighborhoods.</p>
        </div>
        <div className="property-grid">
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link href="/listings" className="btn-outline-gold">
            View All Properties
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="neighborhoods-section">
        <div className="section-container-inner">
          <div className="section-header">
            <h2 className="section-title">Prime Locations</h2>
            <p className="section-subtitle">We operate in Nairobi&apos;s most sought-after neighborhoods.</p>
          </div>
          <div className="neighborhoods-grid">
            {neighborhoods.map((hood, i) => (
              <Link key={hood.name} href={`/listings?location=${hood.name}`} style={{ textDecoration: "none" }}>
                <div className="hood-card animate-fade-in-up" style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}>
                  <div className="hood-bg" style={{ backgroundImage: `url(${hood.image})` }} />
                  <div className="hood-overlay" />
                  <div className="hood-content">
                    <span className="hood-tag">{hood.tag}</span>
                    <div className="hood-name">{hood.name}</div>
                    <div className="hood-count">{hood.count} properties</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="cta-card">
          <div className="cta-orb" />
          <h2 className="cta-title">
            Ready to Find Your <span className="text-gold-gradient">Perfect Home?</span>
          </h2>
          <p className="cta-subtitle">
            Talk to us directly on WhatsApp or give us a call. We respond quickly and will help you find the right property.
          </p>
          <div className="cta-buttons">
            <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp: {config.phoneFormatted}
            </a>
            <a href={`tel:${config.phone}`} className="btn-outline-gold">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Call Us
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero */
        .hero-section { min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden; padding-top: 70px; }
        .hero-bg { position: absolute; inset: 0; background-image: url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80); background-size: cover; background-position: center; }
        .hero-gradient { position: absolute; inset: 0; background: linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.4) 100%); }
        .hero-orb { position: absolute; top: -10%; right: -10%; width: 800px; height: 800px; background: radial-gradient(circle, rgba(0,0,0,0.02) 0%, transparent 60%); border-radius: 50%; pointer-events: none; }
        .hero-content { position: relative; max-width: 1200px; margin: 0 auto; padding: 5rem 1.5rem; width: 100%; }
        .hero-pill { display: inline-flex; align-items: center; gap: 8px; background: transparent; border: 1px solid rgba(0,0,0,0.1); border-radius: 0; padding: 6px 16px; margin-bottom: 2rem; }
        .hero-pill-dot { width: 4px; height: 4px; background: #0a0a0a; }
        .hero-pill-text { color: #0a0a0a; font-size: 0.75rem; font-weight: 500; letter-spacing: 0.2em; text-transform: uppercase; }
        .hero-title { font-family: var(--font-display); font-size: clamp(3rem, 7vw, 5.5rem); font-weight: 400; line-height: 1.05; color: #0a0a0a; letter-spacing: -0.01em; margin-bottom: 2rem; max-width: 800px; }
        .hero-subtitle { font-size: clamp(1rem, 2vw, 1.1rem); font-weight: 300; color: #555555; line-height: 1.8; max-width: 500px; margin-bottom: 3rem; }
        .hero-ctas { display: flex; flex-wrap: wrap; gap: 1rem; }
        .hero-stats { display: flex; flex-wrap: wrap; gap: 3rem; margin-top: 5rem; padding-top: 3rem; border-top: 1px solid rgba(0,0,0,0.05); }
        .stat-value { font-family: var(--font-display); font-size: 2.2rem; font-weight: 400; color: #0a0a0a; letter-spacing: -0.02em; }
        .stat-label { color: #555555; font-size: 0.8rem; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.1em; }

        /* Buttons */
        .btn-gold { background: #0a0a0a; color: #ffffff; padding: 18px 36px; font-weight: 400; font-size: 0.95rem; text-decoration: none; display: inline-flex; align-items: center; gap: 12px; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); letter-spacing: 0.05em; text-transform: uppercase; }
        .btn-gold:hover { background: #333333; }
        .btn-whatsapp-outline { background: transparent; color: #0a0a0a; border: 1px solid #0a0a0a; padding: 18px 36px; font-weight: 400; font-size: 0.95rem; text-decoration: none; display: inline-flex; align-items: center; gap: 12px; transition: all 0.3s ease; letter-spacing: 0.05em; text-transform: uppercase; }
        .btn-whatsapp-outline:hover { background: #0a0a0a; color: #ffffff; }
        .btn-whatsapp { background: #0a0a0a; color: #fff; padding: 16px 32px; font-weight: 400; font-size: 0.9rem; text-decoration: none; display: inline-flex; align-items: center; gap: 12px; transition: all 0.3s ease; letter-spacing: 0.05em; text-transform: uppercase; }
        .btn-whatsapp:hover { background: #333333; }
        .btn-outline-gold { display: inline-flex; align-items: center; gap: 12px; border: 1px solid rgba(0,0,0,0.1); color: #0a0a0a; padding: 16px 32px; font-weight: 400; font-size: 0.9rem; text-decoration: none; transition: all 0.3s ease; letter-spacing: 0.05em; text-transform: uppercase; }
        .btn-outline-gold:hover { border-color: #0a0a0a; }

        /* Section */
        .section-container { padding: 8rem 1.5rem; max-width: 1200px; margin: 0 auto; }
        .section-container-inner { max-width: 1200px; margin: 0 auto; }
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-pill { display: inline-flex; align-items: center; gap: 8px; background: transparent; border: 1px solid rgba(0,0,0,0.1); padding: 4px 12px; margin-bottom: 1.5rem; color: #0a0a0a; font-size: 0.65rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; }
        .section-title { font-family: var(--font-display); font-size: clamp(2.2rem, 4vw, 3.2rem); font-weight: 400; color: #0a0a0a; letter-spacing: -0.01em; margin-bottom: 1rem; }
        .section-subtitle { color: #555555; max-width: 500px; margin: 0 auto; line-height: 1.8; font-weight: 300; }
        .property-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }

        /* Neighborhoods */
        .neighborhoods-section { padding: 8rem 1.5rem; background: #fafafa; }
        .neighborhoods-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1px; background: rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.05); }
        .hood-card { position: relative; height: 280px; overflow: hidden; cursor: pointer; transition: transform 0.4s ease; background: #fff; }
        .hood-bg { position: absolute; inset: 0; background-size: cover; background-position: center; transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1); filter: grayscale(50%); }
        .hood-card:hover .hood-bg { transform: scale(1.05); filter: grayscale(0%); }
        .hood-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%); transition: opacity 0.4s ease; }
        .hood-card:hover .hood-overlay { opacity: 0.8; }
        .hood-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 2rem; }
        .hood-tag { display: inline-block; background: transparent; border: 1px solid rgba(255,255,255,0.4); color: #ffffff; padding: 4px 10px; font-size: 0.6rem; font-weight: 500; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 10px; }
        .hood-name { font-family: var(--font-display); color: #ffffff; font-weight: 400; font-size: 1.5rem; margin-bottom: 4px; }
        .hood-count { color: rgba(255,255,255,0.7); font-size: 0.75rem; letter-spacing: 0.05em; text-transform: uppercase; }

        /* CTA */
        .cta-section { padding: 8rem 1.5rem; max-width: 800px; margin: 0 auto; text-align: center; }
        .cta-card { background: transparent; border: none; padding: 0; position: relative; }
        .cta-orb { display: none; }
        .cta-title { font-family: var(--font-display); font-size: clamp(2.2rem, 4vw, 3.5rem); font-weight: 400; color: #0a0a0a; letter-spacing: -0.01em; margin-bottom: 1.5rem; }
        .cta-subtitle { color: #555555; font-size: 1.05rem; line-height: 1.8; margin: 0 auto 3rem; max-width: 500px; font-weight: 300; }
        .cta-buttons { display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; }
      `}</style>
    </>
  );
}
