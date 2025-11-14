import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StatsCards({ isDark }) {
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      const isLeft = i % 2 === 0;
      const yOffset = isLeft ? 0 : 120;
      
      gsap.fromTo(
        card,
        {
          rotation: isLeft ? -50 : 50,
          x: isLeft ? -1200 : 1200,
          y: yOffset,
          opacity: 0.8,
          scale: 0.8,
          transformOrigin: "center center",
        },
        {
          rotation: 0,
          x: 0,
          y: yOffset,
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "center center",
            scrub: 1,
          },
        }
      );
    });
  }, []);

  const cardData = [
    { 
      number: 50, 
      label: "AWARDS & RECOGNITION",
      hoverColor: "#e8744f"
    },
    { 
      number: 75, 
      label: "PROJECTS COMPLETED",
      hoverColor: "#4a90e2"
    },
    { 
      number: 100, 
      label: "HAPPY CLIENTS",
      hoverColor: "#50c878"
    },
    { 
      number: 125, 
      label: "TEAM MEMBERS",
      hoverColor: "#9b59b6"
    }
  ];

  return (
    <div className="h-auto flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {cardData.map((card, idx) => (
            <StatsCard
              key={idx}
              cardRef={addToRefs}
              number={card.number}
              label={card.label}
              hoverColor={card.hoverColor}
              isDark={isDark}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StatsCard({ cardRef, number, label, hoverColor, isDark }) {
  const [isHovered, setIsHovered] = useState(false);
  const numberContainerRef = useRef(null);

  useEffect(() => {
    if (isHovered && numberContainerRef.current) {
      const spans = numberContainerRef.current.querySelectorAll('.digit');
      spans.forEach((span, i) => {
        gsap.fromTo(
          span,
          { y: 80, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.5, 
            ease: "power2.out",
            delay: i * 0.08
          }
        );
      });
    } else if (!isHovered && numberContainerRef.current) {
      const spans = numberContainerRef.current.querySelectorAll('.digit');
      spans.forEach((span) => {
        gsap.set(span, { y: 0, opacity: 1 });
      });
    }
  }, [isHovered]);

  const digits = number.toString().split('');

  // Define default background colors based on theme
  const defaultBgColor = isDark ? '#1f1f20' : '#e1e8e8';
  const numberColor = isDark ? '#e0eeee' : '#3e4145';
  const labelColor = isHovered ? 'rgba(255,255,255,0.9)' : (isDark ? '#a8b2b2' : '#a0a0a0');

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-3xl p-8 md:p-12 flex flex-col justify-between cursor-pointer min-h-[200px] md:min-h-[400px] transition-all duration-500 ease-out overflow-hidden relative"
      style={{
        backgroundColor: isHovered ? hoverColor : defaultBgColor,
      }}
    >
      <div className="flex-1 flex overflow-hidden">
        <h2 
          ref={numberContainerRef} 
          className="text-9xl p-4 font-bold flex"
          style={{ color: numberColor }}
        >
          {digits.map((digit, i) => (
            <span
              key={i}
              className="inline-block digit"
            >
              {digit}
            </span>
          ))}
          <span className="text-[0.6em]">+</span>
        </h2>
      </div>
      <p
        className="font-semibold text-3xl transition-colors duration-500 text-right"
        style={{ color: labelColor }}
      >
        {label.split(" ").slice(0, Math.ceil(label.split(" ").length / 2)).join(" ")}
        <br />
        {label.split(" ").slice(Math.ceil(label.split(" ").length / 2)).join(" ")}
      </p>
    </div>
  );
}