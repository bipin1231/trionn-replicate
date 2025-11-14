import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

const Hero = () => {
  const [isDark, setIsDark] = useState(false);
  const heroTextRef = useRef(null);
  const subTextRef = useRef(null);
  const buttonsRef = useRef(null);
  const buttonLeftRef = useRef(null);
  const buttonRightRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const videoContainerRef = useRef(null);
  const videoRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  useEffect(() => {
    // Lenis smooth scrolling
    const lenis = new Lenis({ duration: 1.2, smooth: true });
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    lenis.on("scroll", () => ScrollTrigger.update());
    gsap.registerPlugin(ScrollTrigger);

    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.kill();
      scrollTriggerRef.current = null;
    }

    // Animate each span individually - subtle text waking up with blur
    const spans = heroTextRef.current.querySelectorAll('span');
    
    gsap.fromTo(
      spans,
      { 
        opacity: 0,
        rotation: 5,
        filter: "blur(8px)",
        transformOrigin: "left bottom"
      },
      { 
        opacity: 1,
        rotation: 0,
        filter: "blur(0px)",
        duration: 1.4, 
        ease: "power3.out", 
        delay: 0.4,
        stagger: 0.15
      }
    );

    // Hero subtitle animation
    gsap.fromTo(
      subTextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 1.2 }
    );

    // Scroll indicator animation
    gsap.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 1.6, repeat: -1, yoyo: true }
    );

    // Buttons animation
    gsap.fromTo(
      buttonLeftRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 1.4 }
    );
    gsap.fromTo(
      buttonRightRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 1.4 }
    );

    const videoContainer = videoContainerRef.current;

    // Set initial small rounded video
    gsap.set(videoContainer, {
      width: "10%",
      height: "10vh",
      y: -50,
      borderRadius: "100rem",
    });

    // Create a scroll-triggered timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: videoContainer,
        start: "center 80%",
        scrub: 0.05,
        ease: "power3.inOut",
      },
    });

    // Smoothly expand to full screen
    tl.to(videoContainer, {
      width: "100%",
      height: "100vh",
      borderRadius: "1rem",
      ease: "power3.inOut",
      y: 200
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      lenis.destroy();
    }
  }, []);

  return (
    <main className="h-[102vh] flex w-full items-center justify-center flex-col">
      {/* Hero */}
      <div className="text-center mt-10 mb-10 flex flex-col gap-6">
        <h1 ref={heroTextRef} className="text-8xl font-black tracking-tight leading-[0.75] mb-4" style={{ perspective: "1000px" }}>
          <span style={{ display: "inline-block" }}>
            ROAR IN THE
          </span>
          <br />
          <span style={{ display: "inline-block" }}>
            DIGITAL WILDERNESS.
          </span>
        </h1>
        <p ref={subTextRef} className="text-sm max-w-md mx-auto leading-relaxed">
          WE ROAR WITH SUCCESS, DELIVERING THE TRIONN® THROUGH VERSATILE DESIGN, BRANDING AND THE LATEST TECH DEVELOPMENT TO COMPANIES.
        </p>
        
        {/* Scroll Indicator */}
        <div  className="flex  justify-center">
          <div className="hoverable magnetic w-6 h-6 rounded-full border-2 border-gray-500 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 5v14m0 0l-5-5m5 5l5-5"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div ref={buttonsRef} className="flex flex-row justify-between w-full items-center px-8">
        <button ref={buttonLeftRef} className="hoverable magnetic px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium transition-colors">
          Explore work
        </button>
        <button ref={buttonRightRef} className="hoverable magnetic px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium transition-colors">
          Get in touch
        </button>
      </div>

      {/* Video Section */}
      <section className="relative flex justify-center items-center h-auto w-full">
        <div
          ref={videoContainerRef}
          className="overflow-hidden shadow-2xl relative"
        >
          <video
            src="/intro-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </main>
  );
};

export default Hero;