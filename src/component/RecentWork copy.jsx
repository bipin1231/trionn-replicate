import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function RecentWorkFill() {
  const sectionRef = useRef(null);
  const recentOverlayRef = useRef(null);
  const recentSectionRef=useRef(null);

  useEffect(() => {
    // Lenis smooth scrolling
    const lenis = new Lenis({
      // optional Lenis config
      duration: 1.2,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // keep ScrollTrigger updated when Lenis scrolls
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // timeline + ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center 50%",    // adjust to taste
        //end: " 30%",      // optional; scrub ties progress to scroll
        scrub: 1.2,
       
      },
    });
    tl.fromTo(
      recentSectionRef.current,
      {x:200},
      {x:0}
    )

    // animate overlay background-size from 0% -> 100%
    tl.fromTo(
      recentOverlayRef.current,
      { backgroundSize: "0% 100%",
        
       },
      {
        backgroundSize: "100% 100%",
        ease: "power2.inOut",
      
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis.destroy();
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-32 bg-white overflow-hidden min-h-screen">
      <div className="relative text-[10.5rem] md:text-[8.5rem] lg:text-[15rem] font-extrabold leading-none tracking-tight text-center select-none">
        {/* Bottom layer: static gray text */}
        <div ref={recentSectionRef} className="relative inline-block">
        <h1 className="block text-[#dce1e1] pointer-events-none">RECENT</h1>

        {/* Top layer: overlay that will clip background into text */}
       <h1
  ref={recentOverlayRef}
  className="
    absolute inset-0 block pointer-events-none
    text-transparent 
    bg-linear-to-r from-black to-black
    bg-no-repeat bg-left
    bg-size-[0%_100%]
    bg-clip-text 
    [-webkit-background-clip:text] 
    [-webkit-text-fill-color:transparent]
  "
>

          RECENT
        </h1>
</div>
        {/* Next line */}
        <h1 className="block text-[#dce1e1]">WORK</h1>
      </div>

      <div className="max-w-5xl mx-auto mt-10 flex flex-col md:flex-row justify-between items-center text-gray-600 px-6 md:px-12">
        <p className="max-w-md text-center md:text-left mb-6 md:mb-0 text-lg leading-relaxed">
          In the creative wilderness, clients find our work truly beloved.
        </p>
        <button className="border border-gray-800 px-6 py-3 text-sm font-semibold hover:bg-black hover:text-white transition-all duration-300">
          Explore Work
        </button>
      </div>
    </section>
  );
}
