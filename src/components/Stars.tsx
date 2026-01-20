import { useEffect, useState } from 'react';

interface ShootingStar {
  id: number;
  startX: number;
  startY: number;
  delay: number;
  duration: number;
}

export default function Stars() {
  const [stars, setStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    // Create shooting stars that appear from top-right and move to bottom-left
    const starCount = 8;
    const newStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      startX: Math.random() * 50 + 50, // Start from right side (50-100%)
      startY: Math.random() * 30, // Start from top (0-30%)
      delay: Math.random() * 10, // Stagger over 10 seconds
      duration: Math.random() * 1.5 + 1, // 1-2.5s duration
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="stars-container fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="shooting-star"
          style={{
            left: `${star.startX}%`,
            top: `${star.startY}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          } as React.CSSProperties}
        >
          {/* Bright head of shooting star */}
          <div className="star-head"></div>
          {/* Long fading tail */}
          <div className="star-tail"></div>
        </div>
      ))}
      
      {/* Static stars in background for depth */}
      {Array.from({ length: 150 }).map((_, i) => (
        <div
          key={`static-${i}`}
          className="static-star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            opacity: Math.random() * 0.7 + 0.3,
          }}
        />
      ))}
    </div>
  );
}
