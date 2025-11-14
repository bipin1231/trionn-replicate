import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DribbleSection() {
  const projectImageRef1_1 = useRef(null);
  const projectImageRef1_2 = useRef(null);
  const projectSectionRef1 = useRef(null);

  const projectSectionRef2 = useRef(null);
  const projectImageRef2_1 = useRef(null);
  const projectImageRef2_2 = useRef(null);

  const projectSectionRef3 = useRef(null);
  const projectImageRef3_1 = useRef(null);
  const projectImageRef3_2 = useRef(null);
  const centeredTextRef = useRef(null);

  useEffect(() => {
    // First section animation - starts first but ends last
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: projectSectionRef1.current,
        start: "center 80%",
        end: "bottom -100%", // Animation continues much longer
        scrub: 0.5,
      },
    });

    tl.fromTo(
      projectImageRef1_1.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: -30,
        x: -400,
        opacity: 0.8,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    tl.fromTo(
      projectImageRef1_2.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: 30,
        x: 400,
        opacity: 0.8,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    // Second section animation - starts before entering viewport, ends sooner
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: projectSectionRef2.current,
        start: "top 90%", // Starts before it enters viewport (below screen)
        end: "bottom -20%%", // Ends relatively quickly
        scrub: 1.5,
      },
    });

    tl2.fromTo(
      projectImageRef2_1.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: -30,
        x: -500,
        // y: -200,
        opacity: 0.6,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    tl2.fromTo(
      projectImageRef2_2.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: 30,
        x: 500,
        //  y: -200,
        opacity: 0.6,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    // Third section animation - starts even later, ends before first
    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: projectSectionRef3.current,
        start: "top 120%",
        end: "center center", // Ends quickly
        scrub: 1.5,
      },
    });

    tl3.fromTo(
      projectImageRef3_1.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: -40,
        x: -150,
        y:-50,
        opacity: 0.8,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    tl3.fromTo(
      projectImageRef3_2.current,
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        transformOrigin: "center center",
      },
      {
        rotation: 40,
        x: 150,
        y:-50,
        opacity: 0.8,
        scale: 0.8,
        ease: "power2.out",
        duration: 1.5,
      },
      0
    );

    // Animation for the centered text
    const textTl = gsap.timeline({
      scrollTrigger: {
        trigger: centeredTextRef.current,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1,
      },
    });

    textTl.fromTo(
      centeredTextRef.current,
      {
        opacity: 0,
        scale: 0.8,
        y: -50,
      
      },
      {
        opacity: 1,
        scale: 1,
        y: -150,
        duration: 3,
   
         
        ease: "power2.out",
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center gap-x-2.5 py-20 overflow-visible relative">
      {/* Centered Text Element */}
<div 
  ref={centeredTextRef}
  className="absolute inset-0 flex flex-col items-center gap-8 justify-center"
>
    <div>
  <img src="dribbble.webp" alt="" className="pointer-events-none" />
    </div>


  <h2 className="text-3xl font-bold text-gray-800 mb-4 w-[40%] text-center pointer-events-none">
    Like a lion's roar echoing through
    the jungle, a hint of our creative
    minds emerges.
  </h2>

  <button className="button-circle pointer-events-auto px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium">
    Explore work
  </button>
</div>


      {/* Project Sections - these will overlap the text */}
      <div className="relative z-10 w-full">
        <div ref={projectSectionRef1} className="flex justify-between items-center w-full relative z-10">
          <div
            ref={projectImageRef1_1}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop"
              alt="Project 1"
              draggable={false}
            />
          </div>
          <div
            ref={projectImageRef1_2}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618221710640-c0eaaa2adb49?w=800&h=600&fit=crop"
              alt="Project 1"
              draggable={false}
            />
          </div>
        </div>

        <div ref={projectSectionRef2} className="flex justify-between items-center w-full relative z-20 -mt-32">
          <div
            ref={projectImageRef2_1}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?w=800&h=600&fit=crop"
              alt="Project 2"
              draggable={false}
            />
          </div>

          <div
            ref={projectImageRef2_2}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=800&h=600&fit=crop"
              alt="Project 2"
              draggable={false}
            />
          </div>
        </div>

        <div ref={projectSectionRef3} className="flex justify-between items-center w-full relative z-30 -mt-32">
          <div
            ref={projectImageRef3_1}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop"
              alt="Project 3"
              draggable={false}
            />
          </div>
          <div
            ref={projectImageRef3_2}
            className="w-[45%] h-[420px] transform-gpu overflow-visible"
            style={{ willChange: "transform, opacity" }}
          >
            <img
              className="rounded-3xl shadow-2xl object-cover w-full h-full block"
              src="https://images.unsplash.com/photo-1618221710640-c0eaaa2adb49?w=800&h=600&fit=crop"
              alt="Project 3"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}