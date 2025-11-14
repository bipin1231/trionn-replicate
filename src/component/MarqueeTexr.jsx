import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const SimpleMarqueeText = () => {
  const firstLineRef = useRef(null);
  const secondLineRef = useRef(null);
  const [scrollDirection, setScrollDirection] = useState('down');

  useEffect(() => {
    let lastScrollY = window.pageYOffset;

    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      const direction = scrollY > lastScrollY ? 'down' : 'up';
      
      if (direction !== scrollDirection) {
        setScrollDirection(direction);
      }
      
      lastScrollY = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollDirection]);

  useEffect(() => {
    // Clear any existing animations
    gsap.killTweensOf([firstLineRef.current, secondLineRef.current]);

    // Set up animations based on scroll direction
    if (scrollDirection === 'down') {
      // Scroll down: first line left to right, second line right to left
      gsap.to(firstLineRef.current, {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: 1000
      });
      gsap.to(secondLineRef.current, {
        x: '50%',
        duration: 20,
        ease: 'none',
        repeat: 1000
      });
    } else {
      // Scroll up: first line right to left, second line left to right
      gsap.to(firstLineRef.current, {
        x: '50%',
        duration: 20,
        ease: 'none',
        repeat: -1
      });
      gsap.to(secondLineRef.current, {
        x: '-50%',
        duration: 20,
        ease: 'none',
        repeat: -1
      });
    }
  }, [scrollDirection]);

  return (
    <div className="min-h-screen hoverable  flex flex-col justify-center items-center overflow-visible">
    
      
      {/* First Line */}
      <div className="w-full overflow-visible mb-8">
        <div ref={firstLineRef} className="text-4xl md:text-9xl font-bold whitespace-nowrap inline-flex">
         <h3>WILD IDEAS!</h3> <h3>-</h3>
         <h3>WILD IDEAS!</h3> <h3>-</h3>
          <h3>WILD IDEAS!</h3> <h3>-</h3>
        </div>
      </div>
      
      {/* Second Line */}
      <div className="w-full overflow-visible">
        <div ref={secondLineRef} className="text-4xl md:text-9xl font-bold whitespace-nowrap inline-flex">
        <h3>LET'S DIVE IN!</h3> <h3>-</h3>
        <h3>LET'S DIVE IN!</h3> <h3>-</h3>
         <h3>LET'S DIVE IN!</h3> <h3>-</h3>
          <h3>LET'S DIVE IN!</h3> <h3>-</h3>
        </div>
      </div>
    </div>
  );
};

export default SimpleMarqueeText;