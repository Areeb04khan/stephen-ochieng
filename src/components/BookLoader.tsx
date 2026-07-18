import { useEffect, useState } from "react";

const PAGES = [
  {
    h: "Chapter I — About",
    body:
      "Stephen Odhiambo Ochieng — Senior Editor, Content Writer, and English Language Tutor based in Nairobi, Kenya.",
  },
  {
    h: "Chapter II — Craft",
    body:
      "Seven years shaping editorial voice at Opera News Kenya, Thrive Global, and The Prime Focus.",
  },
  {
    h: "Chapter III — Teaching",
    body:
      "Bespoke Basic and Advanced English curricula. Grammar, fluency, professional communication.",
  },
  {
    h: "Chapter IV — Results",
    body:
      "Students admitted into international universities and diplomatic careers with confident English.",
  },
  {
    h: "Chapter V — Welcome",
    body: "Turn the page — let's begin.",
  },
];

export function BookLoader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 6800);
    return () => clearTimeout(t);
  }, []);
  if (hidden) return null;

  // Cover opens at 0s (1.1s). Then pages flip sequentially every 0.7s.
  const pageStart = 1.2;
  const pageStagger = 0.7;

  return (
    <div className="book-loader" aria-hidden>
      <div className="book-scene">
        <div className="book">
          {/* Static spine/left inside once cover opens */}
          <div className="book-spine" />

          {/* Static back page revealed at the end */}
          <div className="book-back">
            <div className="book-back-content">
              <div>
                <div style={{ fontSize: 10, letterSpacing: 4, opacity: 0.6 }}>PORTFOLIO</div>
                <div style={{ fontSize: 24, marginTop: 8 }}>Stephen</div>
                <div style={{ fontSize: 24, fontStyle: "italic" }}>Ochieng</div>
                <div style={{ height: 1, background: "rgba(15,23,42,0.2)", margin: "12px auto", width: 60 }} />
                <div style={{ fontSize: 9, letterSpacing: 2, textTransform: "uppercase", opacity: 0.7 }}>
                  Editor · Writer · Tutor
                </div>
              </div>
            </div>
          </div>

          {/* Pages (rendered in reverse so first-flipped sits on top) */}
          {PAGES.map((p, i) => {
            const flipIndex = PAGES.length - 1 - i;
            return (
              <div
                key={i}
                className="book-page"
                style={{
                  animationDelay: `${pageStart + flipIndex * pageStagger}s`,
                  zIndex: 20 + i,
                }}
              >
                <div className="face">
                  <div className="h">{p.h}</div>
                  <p>{p.body}</p>
                  <p style={{ opacity: 0.6, marginTop: 8 }}>
                    "Words are the tools of transformation."
                  </p>
                </div>
                <div className="face back">
                  <div className="h">Notes</div>
                  <p style={{ opacity: 0.7 }}>
                    Editorial precision. Patient teaching. Strategic voice.
                  </p>
                </div>
              </div>
            );
          })}

          {/* Cover (opens first, z-index highest) */}
          <div className="book-cover">
            <div className="face">
              <div>
                <div style={{ fontSize: 10, letterSpacing: 4, opacity: 0.65 }}>THE PORTFOLIO OF</div>
                <div style={{ fontSize: 30, marginTop: 12 }}>Stephen</div>
                <div style={{ fontSize: 30, fontStyle: "italic" }}>Ochieng</div>
                <div style={{ height: 1, background: "rgba(248,250,252,0.4)", margin: "16px auto", width: 70 }} />
                <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", opacity: 0.7 }}>
                  Editor · Writer · Tutor
                </div>
              </div>
            </div>
            <div className="face back" />
          </div>
        </div>
        <div className="book-caption">
          <div style={{ fontSize: 18 }}>Turning the pages…</div>
          <div style={{ fontSize: 11, marginTop: 6, letterSpacing: 3, textTransform: "uppercase", opacity: 0.6, fontFamily: "Inter, sans-serif" }}>
            Preparing your experience
          </div>
        </div>
      </div>
    </div>
  );
}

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
