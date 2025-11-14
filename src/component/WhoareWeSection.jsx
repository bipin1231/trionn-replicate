import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WhoAreWeSection({ isDark }) {
  const sectionRef = useRef(null);

  // REFS for WHO
  const recentOverlayRef = useRef(null);
  const recentContainerRef = useRef(null);

  const textRef2 = useRef(null);
  const buttonRef2 = useRef(null);

  // REFS for ARE WE
  const workOverlayRef = useRef(null);
  const workContainerRef = useRef(null);

  useEffect(() => {
    // TIMELINE for WHO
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

    // TIMELINE for ARE WE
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

    gsap.fromTo(
      textRef2.current,
      { y: 300, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textRef2.current,
          start: "top 80%",
          end: "bottom 50%",
          scrub: 1.2,
        },
      }
    );

    gsap.fromTo(
      buttonRef2.current,
      { y: 300, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: buttonRef2.current,
          start: "top 80%",
          end: "bottom 50%",
          scrub: 1.2,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen mt-20 mb-30"
    >
      <div className="relative text-[10.5rem] md:text-[8.5rem] lg:text-[13rem] font-bold leading-[0.05] select-none">
        <div className="relative">
          {/* WHO */}
          <div ref={recentContainerRef} className="relative block leading-none">
            <span className={`block pointer-events-none ${isDark ? 'text-[#2a2a2b]' : 'text-[#dce1e1]'}`}>
              WHO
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
              WHO
            </span>
          </div>

          {/* ARE WE */}
          <div ref={workContainerRef} className="relative inline-block leading-none ml-0 align-bottom -mt-[0.3em]">
            <p className={`block pointer-events-none ${isDark ? 'text-[#2a2a2b]' : 'text-[#dce1e1]'}`}>
              ARE WE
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
              ARE WE
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 grid-rows-2">
        <p ref={textRef2} className="col-span-2 h-auto text-3xl w-[50%] overflow-visible leading-snug">
          As an award-winning agency
          within the digital jungle, TRIONN
          ® transcends aesthetics, crafting
          your vision into a legacy that
          endures.
        </p>

        <div ref={buttonRef2} className={`w-full ml-auto col-start-2 row-start-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          <p className="text-3xl">
            In the creative wilderness, clients find our work truly beloved.
          </p>

          <button className={`hoverable magnetic mt-10  px-14 py-6 border-2 rounded-full text-sm font-medium transition-colors duration-300 ${
          isDark 
            ? 'border-gray-500 text-gray-30' 
            : 'border-gray-600 text-gray-600 '
        }`}>
            Explore Work
          </button>
        </div>
      </div>
    </section>
  );
}