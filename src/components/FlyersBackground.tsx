const FLYERS = [
  {
    tint: "tint-sky",
    eyebrow: "English Tutoring",
    title: "Speak with Confidence",
    body: "One-on-one lessons in grammar, fluency, and professional communication.",
    cta: "Enroll · $100/mo",
  },
  {
    tint: "tint-cream",
    eyebrow: "Advanced Skills",
    title: "Master Business English",
    body: "Debate, negotiation, and presentation skills for professionals.",
    cta: "Learn more",
  },
  {
    tint: "",
    eyebrow: "Editorial Services",
    title: "Words that Convert",
    body: "SEO writing, proofreading, and editorial strategy from a Senior Editor.",
    cta: "Get in touch",
  },
  {
    tint: "tint-rose",
    eyebrow: "Now Enrolling",
    title: "Basic English Skills",
    body: "Build everyday fluency — listening, speaking, reading, writing.",
    cta: "Book a class",
  },
  {
    tint: "tint-sky",
    eyebrow: "Published Work",
    title: "Thrive Global · Opera News",
    body: "Long-form editorial for pan-African and international readers.",
    cta: "View portfolio",
  },
  {
    tint: "tint-cream",
    eyebrow: "Public Speaking",
    title: "Own the Room",
    body: "From stage presence to persuasion — coaching that builds confidence.",
    cta: "Start today",
  },
];

// Fixed pseudo-random placements so cards feel scattered but not animated.
const POSITIONS = [
  { top: "6%", left: "4%", rot: -8 },
  { top: "14%", left: "82%", rot: 6 },
  { top: "32%", left: "-2%", rot: 4 },
  { top: "44%", left: "88%", rot: -5 },
  { top: "60%", left: "6%", rot: 7 },
  { top: "72%", left: "80%", rot: -6 },
  { top: "86%", left: "12%", rot: 3 },
  { top: "94%", left: "70%", rot: -9 },
  { top: "22%", left: "45%", rot: -3 },
  { top: "54%", left: "40%", rot: 5 },
  { top: "78%", left: "48%", rot: -4 },
];

export function FlyersBackground() {
  return (
    <div className="flyers-bg" aria-hidden>
      {POSITIONS.map((pos, i) => {
        const f = FLYERS[i % FLYERS.length];
        return (
          <div
            key={i}
            className={`flyer ${f.tint}`}
            style={{
              top: pos.top,
              left: pos.left,
              transform: `rotate(${pos.rot}deg)`,
            }}
          >
            <div className="flyer-eyebrow">{f.eyebrow}</div>
            <div className="flyer-title">{f.title}</div>
            <div className="flyer-rule" />
            <div className="flyer-body">{f.body}</div>
            <div className="flyer-cta">
              <span>{f.cta}</span>
              <span>→</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}