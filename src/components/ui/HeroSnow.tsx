/** Subtle CSS-only snowfall for the seasonal hero. Deterministic (no Math.random) → hydration-safe. */
export default function HeroSnow({ count = 36 }: { count?: number }) {
  const flakes = Array.from({ length: count }, (_, i) => {
    const r = (n: number) => { const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); }; // seeded 0..1
    return {
      left: `${(r(1) * 100).toFixed(2)}%`,
      size: `${(3 + r(2) * 5).toFixed(1)}px`,
      duration: `${(9 + r(3) * 10).toFixed(1)}s`,
      delay: `-${(r(4) * 18).toFixed(1)}s`,
      drift: `${(r(5) * 60 - 30).toFixed(0)}px`,
      opacity: (0.45 + r(6) * 0.5).toFixed(2),
    };
  });

  return (
    <div className="hero-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="hero-snow__flake"
          style={{
            left: f.left, width: f.size, height: f.size, opacity: Number(f.opacity),
            animationDuration: f.duration, animationDelay: f.delay,
            ['--drift' as string]: f.drift,
          }}
        />
      ))}
    </div>
  );
}
