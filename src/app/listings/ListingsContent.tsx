"use client";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import { properties, locations } from "@/lib/properties";
import type { PropertyType } from "@/lib/properties";

type FilterType = "all" | PropertyType;

export default function ListingsContent() {
  const searchParams = useSearchParams();
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [bedsFilter, setBedsFilter] = useState("Any");
  const [maxPrice, setMaxPrice] = useState<number>(0);

  // Apply URL params on mount
  useEffect(() => {
    const type = searchParams.get("type");
    const location = searchParams.get("location");
    if (type === "rent" || type === "sale") setTypeFilter(type);
    if (location) setLocationFilter(location);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (locationFilter !== "All Locations" && p.location !== locationFilter) return false;
      if (bedsFilter !== "Any") {
        if (bedsFilter === "4+") {
          if (p.bedrooms < 4) return false;
        } else {
          if (p.bedrooms !== parseInt(bedsFilter)) return false;
        }
      }
      if (maxPrice > 0 && p.price > maxPrice) return false;
      return true;
    });
  }, [typeFilter, locationFilter, bedsFilter, maxPrice]);

  const activeCount = filtered.length;
  const hasFilters = typeFilter !== "all" || locationFilter !== "All Locations" || bedsFilter !== "Any" || maxPrice > 0;

  const resetFilters = () => {
    setTypeFilter("all");
    setLocationFilter("All Locations");
    setBedsFilter("Any");
    setMaxPrice(0);
  };

  return (
    <div style={{ paddingTop: "70px", minHeight: "100vh" }}>
      {/* Header */}
      <div
        style={{
          background: "#fafafa",
          borderBottom: "1px solid rgba(0,0,0,0.05)",
          padding: "4rem 1.5rem 3rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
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
            Property Listings
          </h1>
          <p style={{ color: "#555555", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            {activeCount} {activeCount === 1 ? "property" : "properties"} found
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 1.5rem" }}>
        {/* Filters */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid rgba(0,0,0,0.05)",
            padding: "2rem",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1.5rem",
              alignItems: "end",
            }}
          >
            {/* Type */}
            <div>
              <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px", display: "block" }}>
                Type
              </label>
              <div style={{ display: "flex", gap: "0" }}>
                {(["all", "rent", "sale"] as FilterType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    style={{
                      flex: 1,
                      padding: "12px 8px",
                      border: "1px solid",
                      borderColor: typeFilter === t ? "#0a0a0a" : "rgba(0,0,0,0.1)",
                      background: typeFilter === t ? "#0a0a0a" : "transparent",
                      color: typeFilter === t ? "#ffffff" : "#555555",
                      fontWeight: 500,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      fontFamily: "inherit",
                    }}
                  >
                    {t === "all" ? "All" : `${t}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px", display: "block" }}>
                Location
              </label>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "0",
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "transparent",
                  color: locationFilter !== "All Locations" ? "#0a0a0a" : "#555555",
                  fontWeight: 400,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} style={{ background: "#ffffff", color: "#0a0a0a" }}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px", display: "block" }}>
                Bedrooms
              </label>
              <select
                value={bedsFilter}
                onChange={(e) => setBedsFilter(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "0",
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "transparent",
                  color: bedsFilter !== "Any" ? "#0a0a0a" : "#555555",
                  fontWeight: 400,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {["Any", "1", "2", "3", "4+"].map((b) => (
                  <option key={b} value={b} style={{ background: "#ffffff", color: "#0a0a0a" }}>
                    {b === "Any" ? "Any Bedrooms" : `${b} Bedroom${b === "1" ? "" : "s"}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Price */}
            <div>
              <label style={{ color: "#555555", fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px", display: "block" }}>
                Max Price
              </label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "0",
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "transparent",
                  color: maxPrice > 0 ? "#0a0a0a" : "#555555",
                  fontWeight: 400,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  outline: "none",
                  appearance: "none",
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                <option value={0} style={{ background: "#ffffff", color: "#0a0a0a" }}>Any Price</option>
                <option value={75000} style={{ background: "#ffffff", color: "#0a0a0a" }}>Up to KSh 75K/mo</option>
                <option value={100000} style={{ background: "#ffffff", color: "#0a0a0a" }}>Up to KSh 100K/mo</option>
                <option value={200000} style={{ background: "#ffffff", color: "#0a0a0a" }}>Up to KSh 200K/mo</option>
                <option value={10000000} style={{ background: "#ffffff", color: "#0a0a0a" }}>Up to KSh 10M</option>
                <option value={15000000} style={{ background: "#ffffff", color: "#0a0a0a" }}>Up to KSh 15M</option>
              </select>
            </div>

            {/* Reset */}
            {hasFilters && (
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <button
                  onClick={resetFilters}
                  style={{
                    padding: "12px 16px",
                    borderRadius: "0",
                    border: "1px solid #0a0a0a",
                    background: "transparent",
                    color: "#0a0a0a",
                    fontWeight: 500,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    fontFamily: "inherit",
                    width: "100%",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.background = "#0a0a0a"; e.currentTarget.style.color = "#ffffff"; }}
                  onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#0a0a0a"; }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "5rem 2rem",
              background: "#fafafa",
              border: "1px solid rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ fontFamily: "var(--font-display)", color: "#0a0a0a", fontWeight: 400, fontSize: "2rem", marginBottom: "1rem" }}>
              No properties found
            </h3>
            <p style={{ color: "#555555", marginBottom: "2rem", textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.85rem" }}>
              Adjust your filters to discover more listings.
            </p>
            <button
              onClick={resetFilters}
              style={{
                padding: "14px 28px",
                border: "1px solid #0a0a0a",
                background: "transparent",
                color: "#0a0a0a",
                fontWeight: 500,
                fontSize: "0.85rem",
                cursor: "pointer",
                fontFamily: "inherit",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => { e.currentTarget.style.background = "#0a0a0a"; e.currentTarget.style.color = "#ffffff"; }}
              onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#0a0a0a"; }}
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
