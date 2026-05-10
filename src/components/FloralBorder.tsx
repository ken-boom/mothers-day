interface Props {
  position: "top" | "bottom";
}

// SVG poppy flower matching the photo's large decorative poppies
function Poppy({ color, size = 80, stemUp = true }: { color: string; size?: number; stemUp?: boolean }) {
  const s = size;
  return (
    <svg width={s} height={s * 1.8} viewBox="0 0 80 140" style={{ display: "block" }}>
      {/* Stem */}
      {stemUp ? (
        <line x1="40" y1="140" x2="40" y2="60" stroke="#5A8C5A" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <line x1="40" y1="0" x2="40" y2="80" stroke="#5A8C5A" strokeWidth="3" strokeLinecap="round" />
      )}
      {/* Petals */}
      <g transform={stemUp ? "translate(40,55)" : "translate(40,85) scale(1,-1)"}>
        {/* 6 petals radiating */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-28}
            rx={14}
            ry={26}
            fill={color}
            opacity={0.85 + (i % 2) * 0.1}
            transform={`rotate(${angle})`}
          />
        ))}
        {/* Center */}
        <circle cx={0} cy={0} r={11} fill="#F4C94A" />
        <circle cx={0} cy={0} r={7} fill="#C8961E" />
      </g>
    </svg>
  );
}

function Rose({ color, size = 50 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 50 80" style={{ display: "block" }}>
      <line x1="25" y1="80" x2="25" y2="38" stroke="#5A8C5A" strokeWidth="2.5" strokeLinecap="round" />
      <g transform="translate(25,32)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <ellipse
            key={i}
            cx={0}
            cy={-16}
            rx={8}
            ry={14}
            fill={color}
            opacity={0.7 + (i % 3) * 0.1}
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx={0} cy={0} r={7} fill={color} opacity={0.95} />
        <circle cx={0} cy={0} r={4} fill={color} />
      </g>
    </svg>
  );
}

function Leaf({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="32" height="50" viewBox="0 0 32 50" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
      <path d="M16 45 Q2 30 5 15 Q16 2 28 12 Q34 28 16 45Z" fill="#7AB87A" opacity="0.8" />
    </svg>
  );
}

const TOP_ARRANGEMENT = [
  { type: "poppy", color: "#E8704A", size: 70, delay: 0 },
  { type: "rose", color: "#C94070", size: 40, delay: 0.1 },
  { type: "poppy", color: "#F9D5DA", size: 90, delay: 0.2 },
  { type: "leaf", delay: 0.15 },
  { type: "poppy", color: "#E8704A", size: 100, delay: 0.3 },
  { type: "leaf", flip: true, delay: 0.2 },
  { type: "poppy", color: "#F4B8C1", size: 80, delay: 0.4 },
  { type: "rose", color: "#F4956A", size: 35, delay: 0.25 },
  { type: "poppy", color: "#E8704A", size: 75, delay: 0.5 },
  { type: "rose", color: "#C94070", size: 42, delay: 0.35 },
  { type: "poppy", color: "#FFF5F0", size: 85, delay: 0.6 },
  { type: "leaf", delay: 0.4 },
  { type: "poppy", color: "#F4956A", size: 70, delay: 0.7 },
];

export default function FloralBorder({ position }: Props) {
  const isTop = position === "top";

  return (
    <div
      className={`relative z-20 w-full overflow-hidden pointer-events-none ${isTop ? "mt-0" : "mt-4"}`}
      style={{ height: isTop ? 120 : 100 }}
    >
      <div
        className="absolute flex items-end gap-1 px-4"
        style={{
          bottom: isTop ? 0 : undefined,
          top: isTop ? undefined : 0,
          left: 0,
          right: 0,
          justifyContent: "center",
          transform: isTop ? undefined : "scaleY(-1)",
        }}
      >
        {TOP_ARRANGEMENT.map((item, i) => {
          if (item.type === "leaf") {
            return (
              <div
                key={i}
                className="animate-sway"
                style={{ animationDelay: `${item.delay}s`, alignSelf: "flex-end" }}
              >
                <Leaf flip={item.flip} />
              </div>
            );
          }
          if (item.type === "rose") {
            return (
              <div
                key={i}
                className="animate-float"
                style={{ animationDelay: `${item.delay}s`, alignSelf: "flex-end" }}
              >
                <Rose color={item.color!} size={item.size} />
              </div>
            );
          }
          return (
            <div
              key={i}
              className="animate-float"
              style={{ animationDelay: `${item.delay}s`, alignSelf: "flex-end" }}
            >
              <Poppy color={item.color!} size={item.size} stemUp={true} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
