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

    // Move cursor
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power3.out'
      });

      if (isHovering) {
        gsap.to(innerCircle, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.15,
          backgroundColor: '#fff',
          ease: 'power3.out'
        });
        innerCircle.style.mixBlendMode = 'difference';
        innerCircle.style.filter = 'blur(2.5px)';
      }
    };

    // Cursor hover enter/leave
    const handleMouseEnter = () => {
      gsap.to(cursor, {
        scale: 5,
        opacity: 0.9,
        duration: 0.3,
        ease: 'power2.out'
      });
      cursor.style.mixBlendMode = 'difference';
      cursor.style.filter = 'blur(2.5px)';
    };
    const handleMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: '#fff',
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      cursor.style.mixBlendMode = 'difference';
      cursor.style.filter = 'blur(0px)';
    };

    // Button hover
    const handleButtonEnter = (e) => {
      setIsHovering(true);
      const bounds = e.currentTarget.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;

      gsap.set(outerCircle, { x: centerX, y: centerY });
      gsap.to(outerCircle, { scale: 20, opacity: 1, backgroundColor: 'black', duration: 0.4 });
      gsap.set(innerCircle, { x: mousePos.current.x, y: mousePos.current.y });
      gsap.to(innerCircle, { scale: 8, opacity: 1, duration: 0.3 });
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.2 });
    };

    const handleButtonLeave = () => {
      setIsHovering(false);
      gsap.to(outerCircle, { scale: 0, opacity: 0, duration: 0.3 });
      gsap.to(innerCircle, { scale: 0, opacity: 0, duration: 0.3 });
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
    };

    // Magnetic effect with proper cleanup
    const handleMagneticEnter = (e) => {
      const el = e.currentTarget;
      gsap.to(el, { scale: 1.05, duration: 0.3 });

      const moveHandler = (moveEvent) => {
        const bounds = el.getBoundingClientRect();
        const relX = moveEvent.clientX - bounds.left - bounds.width / 2;
        const relY = moveEvent.clientY - bounds.top - bounds.height / 2;
        gsap.to(el, { x: relX * 2, y: relY * 2, duration: 0.5, ease: 'power3.out' });
      };

      el.addEventListener('mousemove', moveHandler);
      el._magneticMoveHandler = moveHandler;
    };

    const handleMagneticLeave = (e) => {
      const el = e.currentTarget;
      if (el._magneticMoveHandler) {
        el.removeEventListener('mousemove', el._magneticMoveHandler);
        delete el._magneticMoveHandler;
      }
      gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.75)' });
    };

    // Button magnetic with outer circle
    const handleButtonMagneticEnter = (e) => {
      const el = e.currentTarget;
      gsap.to(el, { scale: 1.05, duration: 0.3 });

      const moveHandler = (moveEvent) => {
        const bounds = el.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        const relX = moveEvent.clientX - centerX;
        const relY = moveEvent.clientY - centerY;

        gsap.to(el, { x: relX * 0.5, y: relY * 0.5, duration: 0.8, ease: 'power3.out' });
        if (!isHovering) {
          gsap.to(outerCircle, { x: centerX + relX * 0.5, y: centerY + relY * 0.5, duration: 0.8, ease: 'power3.out' });
        }
      };

      el.addEventListener('mousemove', moveHandler);
      el._buttonMoveHandler = moveHandler;
    };

    const handleButtonMagneticLeave = (e) => {
      const el = e.currentTarget;
      if (el._buttonMoveHandler) {
        el.removeEventListener('mousemove', el._buttonMoveHandler);
        delete el._buttonMoveHandler;
      }
      gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.6, ease: 'elastic.out(1,0.75)' });
      if (!isHovering) {
        const bounds = el.getBoundingClientRect();
        const centerX = bounds.left + bounds.width / 2;
        const centerY = bounds.top + bounds.height / 2;
        gsap.to(outerCircle, { x: centerX, y: centerY, duration: 0.6, ease: 'elastic.out(1,0.75)' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const hoverElements = document.querySelectorAll('.hoverable');
    const magneticElements = document.querySelectorAll('.magnetic');
    const buttonElements = document.querySelectorAll('.button-circle');

    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', () => {
        handleMouseLeave();
        gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1,0.75)' });
      });
    });

    magneticElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMagneticEnter);
      el.addEventListener('mouseleave', handleMagneticLeave);
    });

    buttonElements.forEach((el) => {
      el.addEventListener('mouseenter', handleButtonEnter);
      el.addEventListener('mouseenter', handleButtonMagneticEnter);
      el.addEventListener('mouseleave', handleButtonLeave);
      el.addEventListener('mouseleave', handleButtonMagneticLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      magneticElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMagneticEnter);
        el.removeEventListener('mouseleave', handleMagneticLeave);
      });
      buttonElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleButtonEnter);
        el.removeEventListener('mouseenter', handleButtonMagneticEnter);
        el.removeEventListener('mouseleave', handleButtonLeave);
        el.removeEventListener('mouseleave', handleButtonMagneticLeave);
      });
    };
  }, [isHovering]);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[150] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)', boxShadow: '0 0 30px rgba(255,255,255,0.3)' }}
      />
      <div
        ref={outerCircleRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[149]"
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0, filter: 'blur(5px)' }}
      />
      <div
        ref={innerCircleRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[151]"
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0, filter: 'blur(5px)' }}
      />
    </>
  );
}
