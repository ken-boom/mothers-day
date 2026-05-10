import { useEffect, useState } from "react";
import FallingPetals from "./components/FallingPetals";
import FloralBorder from "./components/FloralBorder";
import PhotoFrame from "./components/PhotoFrame";
import MessageCard from "./components/MessageCard";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: "linear-gradient(160deg, #FFF5F0 0%, #FFEEE8 40%, #FFF0F5 70%, #FFF5F0 100%)" }}
    >
      <FallingPetals />

      {/* Top floral border */}
      <FloralBorder position="top" />

      <main className="relative z-10 flex flex-col items-center px-4 pt-12 pb-16">
        {/* Header */}
        <header
          className={`text-center mb-10 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p
            className="text-sm tracking-[0.35em] uppercase mb-3 font-medium"
            style={{ color: "#C94070" }}
          >
            With all my love
          </p>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl leading-tight"
            style={{
              fontFamily: "'Georgia', serif",
              color: "#E8704A",
              textShadow: "0 2px 20px rgba(232,112,74,0.2)",
            }}
          >
            Happy
          </h1>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl leading-tight"
            style={{
              fontFamily: "'Georgia', serif",
              color: "#C94070",
              textShadow: "0 2px 20px rgba(201,64,112,0.2)",
            }}
          >
            Mother's Day
          </h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span style={{ color: "#E8704A", fontSize: "1.4rem" }}>✿</span>
            <span style={{ color: "#F4B8C1", fontSize: "1rem" }}>✿</span>
            <span style={{ color: "#C94070", fontSize: "1.2rem" }}>✿</span>
            <span style={{ color: "#F4B8C1", fontSize: "1rem" }}>✿</span>
            <span style={{ color: "#E8704A", fontSize: "1.4rem" }}>✿</span>
          </div>
        </header>

        {/* Photo */}
        <div
          className={`transition-all duration-1000 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.3s" }}
        >
          <PhotoFrame />
        </div>

        {/* Message */}
        <div
          className={`w-full max-w-2xl mt-10 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "0.6s" }}
        >
          <MessageCard />
        </div>

        {/* Floral footer divider */}
        <div className="mt-12 flex items-center gap-2 text-2xl" style={{ transitionDelay: "0.9s" }}>
          <span style={{ color: "#F4B8C1" }}>🌸</span>
          <span style={{ color: "#E8704A" }}>🌺</span>
          <span style={{ color: "#F9D5DA" }}>🌸</span>
          <span style={{ color: "#C94070" }}>🌹</span>
          <span style={{ color: "#F9D5DA" }}>🌸</span>
          <span style={{ color: "#E8704A" }}>🌺</span>
          <span style={{ color: "#F4B8C1" }}>🌸</span>
        </div>
      </main>

      {/* Bottom floral border */}
      <FloralBorder position="bottom" />
    </div>
  );
}
