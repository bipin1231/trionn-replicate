import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function CursorFollower() {
  const cursorRef = useRef(null);
  const outerCircleRef = useRef(null);
  const innerCircleRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const outerCircle = outerCircleRef.current;
    const innerCircle = innerCircleRef.current;

    /** -------------------------
     * MAIN MOUSE MOVE
     --------------------------*/
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Always move main cursor
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power3.out',
      });

      // Inner circle follows ONLY during button hover
      if (isHovering) {
        gsap.to(innerCircle, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.15,
          ease: 'power3.out',
          backgroundColor: '#fff',
        });

        innerCircle.style.mixBlendMode = 'difference';
        innerCircle.style.filter = 'blur(2.5px)';
      }
    };

    /** -------------------------
     * NORMAL HOVER EFFECT
     --------------------------*/
    const handleMouseEnter = () => {
      gsap.to(cursor, {
        scale: 5,
        opacity: 0.9,
        duration: 0.3,
        ease: 'power2.out',
      });
      cursor.style.mixBlendMode = 'difference';
      cursor.style.filter = 'blur(2.5px)';
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
      cursor.style.filter = 'blur(0px)';
    };

    /** -------------------------
     * BUTTON HOVER  (outer circle stays fixed)
     --------------------------*/
    const handleButtonEnter = (e) => {
      setIsHovering(true);

      const button = e.currentTarget;
      const bounds = button.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;

      // Outer circle FIXED at center
      gsap.set(outerCircle, { x: centerX, y: centerY });

      gsap.to(outerCircle, {
        scale: 20,
        opacity: 1,
        duration: 0.4,
        backgroundColor: 'black',
        ease: 'power2.out',
      });

      // Inner circle follows mouse
      gsap.set(innerCircle, { x: mousePos.current.x, y: mousePos.current.y });
      gsap.to(innerCircle, {
        scale: 8,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });

      // Hide main cursor
      gsap.to(cursor, {
        scale: 0,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
      });
    };

    const handleButtonLeave = () => {
      setIsHovering(false);

      // Hide outer circle
      gsap.to(outerCircle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      });

      // Hide inner circle
      gsap.to(innerCircle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      });

      // Show cursor again
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    /** -------------------------
     * MAGNETIC EFFECT WITH OUTER CIRCLE MOVEMENT
     --------------------------*/
    const handleMagneticEnter = (e) => {
      const el = e.currentTarget;

      gsap.to(el, {
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out',
      });

      const moveHandler = (moveEvent) => {
        const bounds = el.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;

        const relX = moveEvent.clientX - centerX;
        const relY = moveEvent.clientY - centerY;

        // Move button magnetically
        gsap.to(el, {
          x: relX * 0.5,
          y: relY * 0.5,
          duration: 0.8,
          ease: 'power3.out',
        });

        // Move outer circle ONLY when not hovering button
        if (!isHovering) {
          gsap.to(outerCircle, {
            x: centerX + relX * 0.5,
            y: centerY + relY * 0.5,
            duration: 0.8,
            ease: 'power3.out',
          });
        }
      };

      el.addEventListener('mousemove', moveHandler);
      el._moveHandler = moveHandler;
    };

    const handleMagneticLeave = (e) => {
      const el = e.currentTarget;

      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.75)',
      });

      // Outer circle returns to center ONLY if not hovering
      if (!isHovering) {
        const bounds = el.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;

        gsap.to(outerCircle, {
          x: centerX,
          y: centerY,
          duration: 0.6,
          ease: 'elastic.out(1, 0.75)',
        });
      }

      el.removeEventListener('mousemove', el._moveHandler);
    };

    /** -------------------------
     * EVENT BINDING
     --------------------------*/
    window.addEventListener('mousemove', handleMouseMove);

    const hoverElements = document.querySelectorAll('.hoverable');
    const buttonElements = document.querySelectorAll('.button-circle');

    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    buttonElements.forEach((el) => {
      el.addEventListener('mouseenter', handleButtonEnter);
      el.addEventListener('mouseenter', handleMagneticEnter);
      el.addEventListener('mouseleave', handleButtonLeave);
      el.addEventListener('mouseleave', handleMagneticLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isHovering]);

  return (
    <div className="relative w-full h-screen bg-white flex items-center justify-center overflow-hidden">

      {/* MAIN CURSOR */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[150]"
        style={{
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference',
          boxShadow: '0 0 30px rgba(255,255,255,0.3)',
        }}
      />

      {/* OUTER CIRCLE */}
      <div
        ref={outerCircleRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[149]"
        style={{
          transform: 'translate(-50%, -50%) scale(0)',
          opacity: 0,
          filter: 'blur(5px)',
        }}
      />

      {/* INNER CIRCLE */}
      <div
        ref={innerCircleRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[151]"
        style={{
          transform: 'translate(-50%, -50%) scale(0)',
          opacity: 0,
          filter: 'blur(5px)',
        }}
      />

      {/* BUTTON */}
      <button className="button-circle px-14 py-6 border-2 border-gray-800 rounded-full text-sm font-medium text-black magnetic">
        Explore work
      </button>

    </div>
  );
}
