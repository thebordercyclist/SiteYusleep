// Signature ambient element: a quiet night sky used behind the hero and the
// VSL section. Stars twinkle slowly and the moon has a soft breathing glow —
// restrained motion that echoes the page's subject (a calmer night) instead
// of a decorative, generic gradient blob.

const STAR_POSITIONS = [
  { x: "8%", y: "18%", size: 2, delay: "0s" },
  { x: "18%", y: "62%", size: 1.5, delay: "0.6s" },
  { x: "27%", y: "30%", size: 2.5, delay: "1.2s" },
  { x: "41%", y: "12%", size: 1.5, delay: "0.3s" },
  { x: "52%", y: "70%", size: 2, delay: "1.8s" },
  { x: "63%", y: "22%", size: 1.5, delay: "0.9s" },
  { x: "74%", y: "48%", size: 2.5, delay: "0.2s" },
  { x: "85%", y: "16%", size: 1.5, delay: "1.5s" },
  { x: "91%", y: "58%", size: 2, delay: "0.7s" },
  { x: "36%", y: "82%", size: 1.5, delay: "2.1s" },
  { x: "58%", y: "88%", size: 1.5, delay: "1.1s" },
  { x: "12%", y: "45%", size: 1.5, delay: "1.6s" },
];

export default function NightSky({ withMoon = true }: { withMoon?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {STAR_POSITIONS.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        />
      ))}

      {withMoon && (
        <div className="absolute -right-10 top-10 md:right-10 md:top-16">
          <div className="relative h-24 w-24 md:h-32 md:w-32 animate-drift">
            <div className="absolute inset-0 rounded-full bg-lavender-light/30 blur-2xl animate-breathe" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-lavender-light to-gold-soft/70 shadow-glow" />
            <div className="absolute left-4 top-3 h-8 w-8 rounded-full bg-navy-night/25" />
          </div>
        </div>
      )}
    </div>
  );
}
