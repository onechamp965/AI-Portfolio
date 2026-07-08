import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
// @ts-ignore
import milkyWayBg from "../assets/images/milky_way_bg_1783490071721.jpg";

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

export default function GalaxyBackground() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate dynamic stars with variety of colors & twinkling rhythms
    const colors = [
      "rgba(255, 255, 255, 0.95)", // Bright Pure White
      "rgba(0, 217, 255, 1.0)",    // Vivid AI Cyan
      "rgba(56, 189, 248, 0.95)",  // Sky Blue
      "rgba(253, 224, 71, 0.9)",   // Warm Amber Yellow
    ];
    
    const generatedStars = Array.from({ length: 180 }).map((_, i) => {
      const size = Math.random() * 3.0 + 1.2; // Brighter and larger star diameters
      // Weighted color selection: mostly white, some blue/cyan, few yellow
      const colorRand = Math.random();
      const color = colorRand < 0.6 
        ? colors[0] 
        : colorRand < 0.8 
        ? colors[1] 
        : colorRand < 0.92 
        ? colors[2] 
        : colors[3];

      return {
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size,
        delay: Math.random() * 8,
        duration: Math.random() * 5 + 3, // 3s to 8s duration for twinkle
        color,
      };
    });
    setStars(generatedStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep Space Background Layer with Milky Way Image */}
      <div 
        className="absolute inset-0 bg-[#020617] bg-cover bg-center bg-no-repeat opacity-30 mix-blend-screen transition-opacity duration-1000"
        style={{ 
          backgroundImage: `url(${milkyWayBg})`,
          backgroundAttachment: "fixed" // Parallax-like floating background effect
        }}
      />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 mix-blend-overlay" />
      
      {/* Radial Nebula Glows for added multi-dimensional depth */}
      <div className="absolute top-[10%] left-[5%] w-[50vw] h-[50vw] rounded-full bg-[#062A3A] opacity-35 blur-[120px]" />
      <div className="absolute bottom-[15%] right-[5%] w-[60vw] h-[60vw] rounded-full bg-[#00D9FF] opacity-10 blur-[180px]" />
      <div className="absolute top-[45%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full bg-[#38BDF8] opacity-8 blur-[140px]" />

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            boxShadow: star.size > 1.8 ? `0 0 10px 1px ${star.color}` : "none",
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}

      {/* Vignette & Gradient overlay lines to ensure perfect text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-[#020617] opacity-90" />
    </div>
  );
}
