export default function PhotoFrame() {
  return (
    <div className="relative">
      {/* Outer decorative ring */}
      <div
        className="relative rounded-3xl p-1.5"
        style={{
          background: "linear-gradient(135deg, #E8704A, #F4B8C1, #C94070, #F4956A, #F9D5DA)",
        }}
      >
        {/* Inner cream mat */}
        <div
          className="rounded-2xl p-3"
          style={{ background: "linear-gradient(135deg, #FFF5F0, #FFEEE8)" }}
        >
          {/* Photo */}
          <div className="relative overflow-hidden rounded-xl shadow-2xl" style={{ maxWidth: 480 }}>
            <img
              src="/family-photo.jpg"
              alt="Family photo"
              className="w-full h-auto block"
              style={{ maxHeight: 580, objectFit: "cover", objectPosition: "center top" }}
            />
            {/* Subtle vignette overlay */}
            <div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 60%, rgba(201,64,112,0.08) 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Corner flower accents */}
      <div className="absolute -top-4 -left-4 text-3xl animate-bloom" style={{ animationDelay: "0.8s", opacity: 0 }}>
        🌸
      </div>
      <div className="absolute -top-4 -right-4 text-3xl animate-bloom" style={{ animationDelay: "1s", opacity: 0 }}>
        🌺
      </div>
      <div className="absolute -bottom-4 -left-4 text-3xl animate-bloom" style={{ animationDelay: "1.2s", opacity: 0 }}>
        🌹
      </div>
      <div className="absolute -bottom-4 -right-4 text-3xl animate-bloom" style={{ animationDelay: "1.4s", opacity: 0 }}>
        🌸
      </div>
    </div>
  );
}
