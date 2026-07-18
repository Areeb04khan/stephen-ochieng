import { useEffect, useState } from "react";

export function BookLoader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 3800);
    return () => clearTimeout(t);
  }, []);
  if (hidden) return null;
  return (
    <div className="book-loader" aria-hidden>
      <div className="book-loader-inner">
        <div className="book">
          <div className="book-page left">
            <div className="book-title">
              <div>
                <div style={{ fontSize: 14, letterSpacing: 4, opacity: 0.7 }}>OPENING</div>
                <div style={{ fontSize: 26, marginTop: 8 }}>Stephen</div>
                <div style={{ fontSize: 26, fontStyle: "italic" }}>Ochieng</div>
              </div>
            </div>
          </div>
          <div className="book-page right" />
        </div>
        <div className="book-caption">
          <div style={{ fontSize: 20 }}>Turning the page…</div>
          <div style={{ fontSize: 12, marginTop: 6, letterSpacing: 3, textTransform: "uppercase", opacity: 0.6 }}>
            Editor · Writer · Tutor
          </div>
        </div>
      </div>
    </div>
  );
}
