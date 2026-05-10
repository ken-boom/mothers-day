export default function MessageCard() {
  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-xl"
      style={{
        background: "linear-gradient(135deg, rgba(255,245,240,0.95), rgba(255,238,232,0.98))",
        border: "1.5px solid rgba(232,112,74,0.25)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Top petal strip */}
      <div
        className="h-2 w-full"
        style={{
          background: "linear-gradient(90deg, #E8704A, #F4B8C1, #C94070, #F4956A, #F9D5DA, #E8704A)",
        }}
      />

      <div className="px-8 py-8 text-center">
        {/* Quote flourish */}
        <div
          className="text-6xl leading-none mb-2"
          style={{ color: "rgba(232,112,74,0.2)", fontFamily: "Georgia, serif" }}
        >
          "
        </div>

        <p
          className="text-lg sm:text-xl leading-relaxed mb-6"
          style={{ color: "#7A3040", fontFamily: "Georgia, serif", fontStyle: "italic" }}
        >
          A mother's love is the most beautiful flower in life's garden —
          timeless, radiant, and always in bloom.
          Thank you for filling our days with warmth, laughter, and endless love.
        </p>

        <p
          className="text-lg sm:text-xl leading-relaxed mt-5"
          style={{ color: "#7A3040", fontFamily: "Georgia, serif", fontStyle: "italic" }}
        >
          Thank you for all the work you put into raising our kids.
          Thank you for going above and beyond. I know it's hard —
          and you have a full-time job on top of it all. Thank you.
        </p>

        <div
          className="text-6xl leading-none mb-6 rotate-180 inline-block"
          style={{ color: "rgba(232,112,74,0.2)", fontFamily: "Georgia, serif" }}
        >
          "
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, #F4B8C1)" }} />
          <span style={{ color: "#E8704A", fontSize: "1.1rem" }}>✿</span>
          <span style={{ color: "#C94070", fontSize: "0.9rem" }}>✿</span>
          <span style={{ color: "#E8704A", fontSize: "1.1rem" }}>✿</span>
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, #F4B8C1)" }} />
        </div>

        {/* Wishes */}
        <div className="space-y-2">
          <p
            className="text-base font-medium tracking-wide"
            style={{ color: "#C94070" }}
          >
            Wishing you a day as beautiful as you are
          </p>
          <p
            className="text-sm tracking-widest uppercase"
            style={{ color: "#E8704A", letterSpacing: "0.2em" }}
          >
            Happy Mother's Day 2026
          </p>
        </div>

        {/* Signature area */}
        <div className="mt-8 pt-6" style={{ borderTop: "1px dashed rgba(244,184,193,0.5)" }}>
          <p className="text-sm leading-relaxed" style={{ color: "#9A5060" }}>
            With so much love, from: Hubby 🤵, Ren 👶🏻‍♀️, and Zen 👦🏻
          </p>
        </div>
      </div>

      {/* Bottom petal strip */}
      <div
        className="h-2 w-full"
        style={{
          background: "linear-gradient(90deg, #F9D5DA, #E8704A, #F4B8C1, #C94070, #F4956A, #F9D5DA)",
        }}
      />
    </div>
  );
}
