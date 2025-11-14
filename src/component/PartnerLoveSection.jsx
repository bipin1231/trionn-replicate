import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

export default function PartnerLoveSection({ isDark }) {
  const carouselRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const teamMembers = [
    {
      name: "Malte Kramer",
      title: "Founder & CEO of Luxury Presence",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    },
    {
      name: "Doug Petrie",
      title: "Founder & CEO of Fast Resume",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
      name: "Zoltan Csonka",
      title: "Founder & CEO of Ventgence",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
    },
    {
      name: "Sarah Johnson",
      title: "Creative Director at Design Co",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "Michael Chen",
      title: "Head of Product at Tech Solutions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    }
  ];

  // Triple the array for infinite loop effect
  const infiniteMembers = [...teamMembers, ...teamMembers, ...teamMembers];

  useEffect(() => {
    const carousel = carouselRef.current;
    const cards = carousel.querySelectorAll('.card');
    const cardWidth = cards[0].offsetWidth + 32; // card width + gap
    const totalWidth = cardWidth * teamMembers.length;

    // Start at the middle set
    gsap.set(carousel, { x: -totalWidth });

    const draggableInstance = Draggable.create(carousel, {
      type: "x",
      inertia: true,
      onDragStart: function() {
        setIsDragging(true);
        gsap.to(cards, {
          scale: 0.95,
          duration: 0.3,
          ease: "power2.out"
        });
      },
      onDrag: function() {
        const x = this.x;
        
        // Loop forward
        if (x > 0) {
          gsap.set(carousel, { x: x - totalWidth });
        }
        // Loop backward
        else if (x < -totalWidth * 2) {
          gsap.set(carousel, { x: x + totalWidth });
        }
      },
      onDragEnd: function() {
        setIsDragging(false);
        gsap.to(cards, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out"
        });

        const x = this.x;
        const snappedX = Math.round(x / cardWidth) * cardWidth;
        
        gsap.to(carousel, {
          x: snappedX,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            // Seamless loop after snap
            if (snappedX > 0) {
              gsap.set(carousel, { x: snappedX - totalWidth });
            } else if (snappedX < -totalWidth * 2) {
              gsap.set(carousel, { x: snappedX + totalWidth });
            }
          }
        });
      },
      onThrowUpdate: function() {
        const x = this.x;
        
        // Loop during inertia
        if (x > 0) {
          gsap.set(carousel, { x: x - totalWidth });
        } else if (x < -totalWidth * 2) {
          gsap.set(carousel, { x: x + totalWidth });
        }
      }
    })[0];

    return () => {
      draggableInstance?.kill();
    };
  }, [teamMembers.length]);

  return (
    <div className="min-h-screen mt-12 w-full p-0 m-0 flex items-center justify-center overflow-visible">
      <div className="w-full max-w-7xl">
        <div className="overflow-visible">
          <div
            ref={carouselRef}
            className={`flex gap-8 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {infiniteMembers.map((member, index) => (
              <div
                key={index}
                className={`card shrink-0 w-[450px] h-[500px] rounded-[2.5rem] p-12 flex flex-col justify-center items-center border-2 transition-all duration-300 hover:shadow-xl ${
                  isDark 
                    ? 'bg-[#1f1f20] border-gray-700 hover:border-gray-600' 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-32 h-32 rounded-full overflow-hidden mb-6 border-4 ${
                  isDark ? 'border-gray-800' : 'border-gray-100'
                }`}>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    draggable="false"
                  />
                </div>
                
                <h3 className={`text-2xl font-semibold mb-2 text-center ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>
                  {member.name}
                </h3>
                
                <p className={`text-sm text-center mb-8 leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {member.title}
                </p>
                
                <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2 group">
                  Watch now!
                  <span className="group-hover:translate-x-1 transition-transform duration-300">▶</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}