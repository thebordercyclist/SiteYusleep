// Recurring signature motif: a wave that starts erratic (left) and settles
// into a slow, even rhythm (right) — standing in for "restless night" →
// "calmer routine" instead of generic numbered section markers.

export default function BreathDivider({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const stroke = tone === "dark" ? "#8275C7" : "#42A6A1";
  return (
    <div className={`flex justify-center py-2 ${className}`} aria-hidden="true">
      <svg
        width="220"
        height="24"
        viewBox="0 0 220 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 12 C 8 2, 14 22, 20 12 C 26 2, 32 22, 38 12 C 46 -2, 54 26, 62 12 C 70 4, 78 20, 86 12 C 96 4, 104 18, 114 12 C 128 8, 142 16, 156 12 C 170 9.5, 184 14.5, 198 12 C 206 10.5, 213 13.5, 218 12"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
