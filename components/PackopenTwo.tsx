"use client";

import React, { useState } from "react";

type AnimationStage = "idle" | "tearing" | "revealing" | "done";

interface PackOpeningAnimationProps {
  packTopImage?: string;
  packBottomImage?: string;
  cardImage?: string;
  onAnimationComplete?: () => void;
}

export default function PackOpenTwo({
  packTopImage = "/images/pack-top.png",
  packBottomImage = "/images/pack-bottom.png",
  cardImage = "/images/charizard.png",
  onAnimationComplete,
}: PackOpeningAnimationProps) {
  const [stage, setStage] = useState<AnimationStage>("idle");

  const startAnimation = (): void => {
    if (stage !== "idle") return;

    setStage("tearing");

    setTimeout(() => {
      setStage("revealing");
    }, 500);

    setTimeout(() => {
      setStage("done");
      onAnimationComplete?.();
    }, 2000);
  };

  const resetAnimation = (): void => {
    setStage("idle");
  };

  const getCardStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: "absolute",
      left: "50%",
      width: "260px",
      zIndex: 15,
      filter: "drop-shadow(0 25px 50px rgba(249, 115, 22, 0.3))",
      willChange: "transform",
    };

    if (stage === "idle" || stage === "tearing") {
      return {
        ...baseStyles,
        top: "50%",
        transform: "translateX(-50%) translateY(-50%)",
        opacity: 1,
      };
    }

    return {
      ...baseStyles,
      top: "50%",
      transform: "translateX(-50%) translateY(-50%)",
      opacity: 1,
      animation: "cardReveal 1.5s ease-in-out forwards",
    };
  };

  const getPackTopStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 30,
      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      willChange: "transform, opacity",
    };

    if (stage === "idle") {
      return {
        ...baseStyles,
        transform: "translateY(0) rotate(0deg)",
        opacity: 1,
      };
    }

    return {
      ...baseStyles,
      transform: "translateY(-150px) rotate(-5deg) scale(1.1)",
      opacity: 0,
    };
  };

  const getPackBottomStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      position: "absolute",
      inset: 0,
      zIndex: 20,
      borderRadius: "8px",
      overflow: "hidden",
      transition: "all 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
      willChange: "transform, opacity",
    };

    if (stage === "idle" || stage === "tearing") {
      return {
        ...baseStyles,
        transform: "translateY(0)",
        opacity: 1,
      };
    }

    return {
      ...baseStyles,
      transform: "translateY(120%)",
      opacity: 0,
    };
  };

  const getGlowStyles = (): React.CSSProperties => {
    const showGlow = stage === "revealing" || stage === "done";

    return {
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: "translate(-50%, -50%)",
      width: "200px",
      height: "300px",
      background:
        "radial-gradient(ellipse, rgba(249, 115, 22, 0.4) 0%, transparent 70%)",
      zIndex: 5,
      filter: "blur(30px)",
      transition: "opacity 0.5s",
      opacity: showGlow ? 1 : 0,
    };
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 flex flex-col items-center justify-center overflow-hidden">
      <style>{`
        @keyframes cardReveal {
          0% {
            transform: translateX(-50%) translateY(-50%);
          }
          50% {
            transform: translateX(-50%) translateY(-85%);
          }
          100% {
            transform: translateX(-50%) translateY(-50%);
          }
        }
      `}</style>

      <div
        className="relative w-[300px] h-[450px] cursor-pointer"
        onClick={startAnimation}
      >
        <div style={getGlowStyles()} />

        <div style={getCardStyles()}>
          <img
            src={cardImage}
            alt="Card"
            className="w-full h-auto rounded-xl"
          />
        </div>

        <div style={getPackBottomStyles()}>
          <img
            src={packBottomImage}
            alt="Pack"
            className="w-full h-full object-cover"
          />
        </div>

        <div style={getPackTopStyles()}>
          <img src={packTopImage} alt="Pack Top" className="w-full h-auto" />
        </div>

        {stage === "tearing" && <Particles />}

        {stage === "idle" && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/20 rounded-lg backdrop-blur-[1px]">
            <span className="text-white text-lg font-semibold drop-shadow-lg animate-pulse">
              Click to Open
            </span>
          </div>
        )}
      </div>

      {stage === "done" && (
        <button
          onClick={resetAnimation}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-full shadow-lg hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300"
        >
          Open Another Pack
        </button>
      )}

      <div className="absolute bottom-4 left-4 text-zinc-500 text-sm font-mono">
        Stage: {stage}
      </div>
    </div>
  );
}

function Particles() {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 0.2,
    color: Math.random() > 0.5 ? "#f97316" : "#fbbf24",
  }));

  return (
    <>
      <style>{`
        @keyframes particleFly {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(0);
            opacity: 0;
          }
        }
      `}</style>
      <div className="absolute top-0 left-0 right-0 h-24 z-[35] pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: particle.left,
              animationName: "particleFly",
              animationDuration: "0.8s",
              animationTimingFunction: "ease-out",
              animationFillMode: "forwards",
              animationDelay: `${particle.delay}s`,
              backgroundColor: particle.color,
            }}
          />
        ))}
      </div>
    </>
  );
}
