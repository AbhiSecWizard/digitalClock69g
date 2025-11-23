import { useEffect, useState } from "react";

export const DigitalClock = () => {
  const [ctime, setCtime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const t = setInterval(() => {
      setCtime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">

      {/* 🟢 MATRIX Vertical Code Rain */}
      <div className="absolute inset-0 opacity-40 overflow-hidden">
        {[...Array(70)].map((_, i) => (
          <span
            key={i}
            className="absolute text-green-400 text-xs font-mono animate-[coderain_4s_linear_infinite]"
            style={{
              left: Math.random() * 100 + "%",
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random(),
            }}
          >
            {String.fromCharCode(0x30A0 + Math.random() * 96)}
          </span>
        ))}
      </div>

      {/* 🟢 Cyber Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#0f0_1px,transparent_1px),linear-gradient(90deg,#0f0_1px,transparent_1px)] bg-[length:40px_40px]"></div>

      {/* 🟢 Hacker Glow Center Ring */}
      <div className="absolute w-[900px] h-[900px] border border-green-500/20 rounded-full blur-[2px] animate-[spin_30s_linear_infinite]"></div>
      <div className="absolute w-[600px] h-[600px] border border-green-400/15 rounded-full animate-[spin_18s_linear_infinite_reverse]"></div>

      {/* 🔥 MAIN CLOCK PANEL */}
      <div className="relative px-12 py-10 rounded-[20px]
        bg-black/40 border border-green-500/40 
        shadow-[0_0_45px_#00ff00aa] backdrop-blur-[14px]">

        {/* Inner glow */}
        <div className="absolute inset-0 rounded-[20px] blur-[60px] bg-green-400/15 -z-10"></div>

        {/* CLOCK TEXT — Smaller + Hacker look */}
        <h1 className="text-5xl md:text-7xl font-mono text-green-300 tracking-wider
          drop-shadow-[0_0_25px_#00ff00]
          animate-[hackerglitch_2.5s_infinite]">
          {ctime}
        </h1>

        {/* Subtext */}
        <p className="mt-4 text-green-400 text-xs tracking-[0.35em] font-mono opacity-80">
          SYSTEM // CYBER-TIME MODULE — V3.9
        </p>

        {/* Hacker Symbols */}
        <div className="flex justify-center mt-6 gap-8 text-green-300 opacity-90 text-xl animate-[float_3s_infinite]">
          <span>⟐</span>
          <span>⟊</span>
          <span>◉</span>
          <span>✦</span>
          <span>⟟</span>
        </div>
      </div>

      {/* KEYFRAMES */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes coderain {
          0% { transform: translateY(-120%); opacity: 0.2; }
          100% { transform: translateY(120%); opacity: 1; }
        }

        @keyframes hackerglitch {
          0% { text-shadow: 3px 0 #00ff00; }
          20% { text-shadow: -3px 0 #00ff00; }
          40% { text-shadow: 2px -2px #00ff00; }
          60% { text-shadow: -2px 2px #00ff00; }
          80% { text-shadow: 1px -1px #00ff00; }
          100% { text-shadow: -1px 1px #00ff00; }
        }

        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};
