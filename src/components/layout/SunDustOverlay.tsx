import { useEffect, useState } from 'react'

export function SunDustOverlay() {
  // Randomize dust particle positions slightly on mount
  const [particles] = useState(() => 
    Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      cx: Math.random() * 100,
      cy: Math.random() * 100,
      r: 0.1 + Math.random() * 0.3,
      duration: 15 + Math.random() * 20,
      delay: -Math.random() * 20,
    }))
  )

  return (
    <div className="sun-dust-overlay" aria-hidden="true">
      {/* Sun Bloom Effect */}
      <div className="sun-bloom" />
      
      {/* Dust Particles */}
      <svg className="dust-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        {particles.map((p) => (
          <circle
            key={p.id}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            className="dust-particle"
            style={{
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </svg>

      <style>{`
        .sun-dust-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 999; /* High z-index to cast over all UI elements */
          overflow: hidden;
        }

        .sun-bloom {
          position: absolute;
          top: -20%;
          right: -10%;
          width: 80vw;
          height: 80vh;
          background: radial-gradient(
            circle at center,
            rgba(255, 250, 240, 0.8) 0%,
            rgba(255, 255, 255, 0.4) 30%,
            rgba(255, 255, 255, 0) 70%
          );
          filter: blur(60px);
          opacity: 0.6;
          mix-blend-mode: screen;
          pointer-events: none;
        }

        .dust-svg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.6;
        }

        .dust-particle {
          fill: #fff8e7; /* Warm white dust */
          animation: dust-float linear infinite;
        }

        @keyframes dust-float {
          0% {
            transform: translate(10%, -10%) rotate(0deg);
            opacity: 0;
          }
          20% {
            opacity: 0.8;
          }
          80% {
            opacity: 0.8;
          }
          100% {
            transform: translate(-20%, 20%) rotate(45deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

