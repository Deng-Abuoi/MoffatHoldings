import { Suspense } from "react";
import ListingsContent from "./ListingsContent";

export default function ListingsPage() {
  return (
    <Suspense
      fallback={
        <div style={{ paddingTop: "70px", minHeight: "100vh" }}>
          <div
            style={{
              background: "linear-gradient(180deg, rgba(7,15,30,1) 0%, rgba(10,22,40,0.95) 100%)",
              borderBottom: "1px solid rgba(30,48,80,0.4)",
              padding: "3rem 1.5rem 2rem",
            }}
          >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div
                style={{
                  width: "200px",
                  height: "36px",
                  background: "rgba(30,48,80,0.4)",
                  borderRadius: "8px",
                }}
                className="shimmer"
              />
            </div>
          </div>
        </div>
      }
    >
      <ListingsContent />
    </Suspense>
  );
}
