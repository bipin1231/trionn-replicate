import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RecentWorkFill({ isDark }) {
  const sectionRef = useRef(null);

  // REFS for RECENT
  const recentOverlayRef = useRef(null);
  const recentContainerRef = useRef(null);

  // REFS for WORK
  const workOverlayRef = useRef(null);
  const workContainerRef = useRef(null);

  useEffect(() => {
    // TIMELINE for RECENT
    const tlRecent = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        end: "center center",
        scrub: 2.5,
      },
    });

    tlRecent.fromTo(
      recentContainerRef.current,
      { x: -100 },
      { x: 0, ease: "power2.inOut" }
    );
    tlRecent.fromTo(
      recentOverlayRef.current,
      { backgroundSize: "0% 100%" },
      { backgroundSize: "100% 100%", ease: "power2.inOut" },
      0
    );

    // TIMELINE for WORK
    const tlWork = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        end: "center center",
        scrub: 2.5,
      },
    });

    tlWork.fromTo(
      workContainerRef.current,
      { x: 200 },
      { x: 0, ease: "power2.inOut" }
    );
    tlWork.fromTo(
      workOverlayRef.current,
      { backgroundSize: "0% 100%" },
      { backgroundSize: "100% 100%", ease: "power2.inOut" },
      0
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className=" h-screen"
    >
      <div className="relative text-[10.5rem] md:text-[8.5rem] lg:text-[13rem] font-bold leading-[0.05] select-none">
        <div className="relative">
          {/* RECENT */}
          <div ref={recentContainerRef} className="relative block leading-none">
            <span className={`block pointer-events-none ${isDark ? 'text-[#2a2a2b]' : 'text-[#dce1e1]'}`}>
              RECENT
            </span>
            <span
              ref={recentOverlayRef}
              className={`
                absolute inset-0 block pointer-events-none text-transparent
                ${isDark ? 'bg-gradient-to-r from-[#e0eeee] to-[#e0eeee]' : 'bg-gradient-to-r from-black to-black'}
                bg-no-repeat bg-left
                bg-[length:0%_100%]
                bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]
              `}
            >
              RECENT
            </span>
          </div>

          {/* WORK */}
          <div ref={workContainerRef} className="relative inline-block leading-none ml-0 align-bottom -mt-[0.3em]">
            <p className={`block pointer-events-none ${isDark ? 'text-[#2a2a2b]' : 'text-[#dce1e1]'}`}>
              WORK
            </p>
            <p
              ref={workOverlayRef}
              className={`
                absolute inset-0 block pointer-events-none text-transparent
                ${isDark ? 'bg-gradient-to-r from-[#e0eeee] to-[#e0eeee]' : 'bg-gradient-to-r from-black to-black'}
                bg-no-repeat bg-left
                bg-[length:0%_100%]
                bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent]
              `}
            >
              WORK
            </p>
          </div>
        </div>
      </div>

      {/* Paragraph & Button */}
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12">
        <p className={`max-w-md text-center md:text-left mb-6 md:mb-0 text-3xl leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          In the creative wilderness, clients find our work truly beloved.
        </p>

        
        <button className={`hoverable magnetic  px-14 py-6 border-2 rounded-full text-sm font-medium transition-colors duration-300 ${
          isDark 
            ? 'border-gray-500 text-gray-300' 
            : 'border-gray-600 text-gray-60'
        }`}>
          Explore work
        </button>
      </div>
    </section>
  );
}