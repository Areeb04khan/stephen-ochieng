const FLYERS = Array.from({ length: 14 }).map((_, i) => {
  const variants = ["", "v2", "v3", "v4"];
  return {
    variant: variants[i % variants.length],
    left: `${(i * 7 + 3) % 95}%`,
    duration: 18 + (i % 6) * 4,
    delay: -(i * 2.3),
    sway: 5 + (i % 4) * 2,
    scale: 0.7 + ((i % 5) * 0.15),
  };
});

export function FlyersBackground() {
  return (
    <div className="flyers-bg" aria-hidden>
      {FLYERS.map((f, i) => (
        <div
          key={i}
          className={`flyer ${f.variant}`}
          style={{
            left: f.left,
            transform: `scale(${f.scale})`,
            animationDuration: `${f.duration}s, ${f.sway}s`,
            animationDelay: `${f.delay}s, ${f.delay / 2}s`,
          }}
        >
          <div className="flyer-lines">
            <span style={{ width: "80%" }} />
            <span style={{ width: "60%" }} />
            <span style={{ width: "70%" }} />
            <span style={{ width: "50%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
