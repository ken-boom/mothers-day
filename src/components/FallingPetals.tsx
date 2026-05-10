import { useMemo } from "react";

const PETAL_COLORS = ["#E8704A", "#F4956A", "#F4B8C1", "#F9D5DA", "#C94070", "#F4C94A"];

const PETAL_SHAPES = [
  // Rounded petal
  (color: string) => (
    <ellipse cx="10" cy="15" rx="8" ry="13" fill={color} opacity="0.8" />
  ),
  // Wide petal
  (color: string) => (
    <ellipse cx="12" cy="10" rx="11" ry="8" fill={color} opacity="0.8" />
  ),
  // Teardrop
  (color: string) => (
    <>
      <path d="M10 2 Q18 8 16 18 Q10 24 4 18 Q2 8 10 2Z" fill={color} opacity="0.8" />
    </>
  ),
];

interface Petal {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shapeIdx: number;
}

export default function FallingPetals() {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        size: 14 + Math.random() * 16,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 12,
        shapeIdx: Math.floor(Math.random() * PETAL_SHAPES.length),
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((p) => (
        <svg
          key={p.id}
          width={p.size}
          height={p.size}
          viewBox="0 0 20 24"
          className="absolute animate-petal-drift"
          style={{
            left: `${p.x}%`,
            top: `-${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {PETAL_SHAPES[p.shapeIdx](p.color)}
        </svg>
      ))}
    </div>
  );
}
