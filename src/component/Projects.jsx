import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const textSectionRef1 = useRef(null);
  const projectSectionRef1 = useRef(null);
  const projectImageRef1 = useRef(null); // animate this wrapper

    const textSectionRef2 = useRef(null);
  const projectSectionRef2 = useRef(null);
  const projectImageRef2 = useRef(null); 

      const textSectionRef3 = useRef(null);
  const projectSectionRef3 = useRef(null);
  const projectImageRef3 = useRef(null); 

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: projectImageRef1.current,
        start: "top 80%",
        end:"center center",
        scrub: 1.5,
       
      },
    });

    // Image wrapper animates first (from right -> left + rotate + fade)
    tl.fromTo(
      projectImageRef1.current,
      {
        rotation: 50,
        x: 600,        // start off to the right
        opacity: 0,
        scale: 0.95,
        transformOrigin: "center center",
      },
      {
        rotation: -0,
        x: 0,
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        duration: 1.6,
      },
      0
    );

    // Then text animates (bottom -> top)
    tl.fromTo(
      textSectionRef1.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        duration: 1.2,
      },
     "-=0.5"
    );

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: projectImageRef2.current,
          start: "top 80%",
        end:"center center",
        scrub: 1.5,
      
      },
    });

      tl2.fromTo(
      projectImageRef2.current,
      {
        rotation: -50,
        x: -1000,        // start off to the right
        opacity: 0,
        scale: 0.95,
        transformOrigin: "center center",
      },
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        duration: 1.6,
      },
      0
    );

    // Then text animates (bottom -> top)
    tl2.fromTo(
      textSectionRef2.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        duration: 1.2,
      },
     "-=0.5"
    );


      const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: projectImageRef3.current,
         start: "top 80%",
        end:"center center",
        scrub: 1.5,
      },
    });

    // Image wrapper animates first (from right -> left + rotate + fade)
    tl3.fromTo(
      projectImageRef3.current,
      {
        rotation: 50,
        x: 1000,        // start off to the right
        opacity: 0,
        scale: 0.95,
        transformOrigin: "center center",
      },
      {
        rotation: 0,
        x: 0,
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        duration: 1.6,
      },
      0
    );

    // Then text animates (bottom -> top)
    tl3.fromTo(
      textSectionRef3.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        duration: 1.2,
      },
     "-=0.5"
    );
    

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="h-auto flex flex-col gap-10   overflow-visible">
      <div ref={projectSectionRef1} className="flex justify-between items-center w-full">
        {/* Text Section */}
        <div ref={textSectionRef1} className="flex flex-col gap-6 justify-center w-[40%]">
          <div>
            <p className="text-8xl  font-bold tracking-tight">LOFTLOOM</p>
            <p className="text-xl text-gray-600 mt-4">UI Design, UX, Wireframe</p>
          </div>
          <div>
             <button className="px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium hoverable magnetic ">
             View Project
          </button>
            
          </div>
        </div>

        {/* Image Wrapper - animate this */}
        <div
          ref={projectImageRef1}
          className="w-[45%] h-[420px] transform-gpu overflow-visible"
          style={{ willChange: "transform, opacity" }}
        >
          <img
            className="rounded-3xl shadow-2xl object-cover w-full h-full block"
            src="loftloom-main-landscape.webp"
            alt="Loftloom Project"
            draggable={false}
          />
        </div>
      </div>

       <div ref={projectSectionRef2} className="flex justify-between items-center w-full">
         {/* Image Wrapper - animate this */}
        <div
          ref={projectImageRef2}
          className="w-[50%] h-[420px] transform-gpu overflow-visible"
          style={{ willChange: "transform, opacity" }}
        >
          <img
            className="rounded-3xl shadow-2xl object-cover w-full h-full block"
            src="loftloom-main-landscape.webp"
            alt="Loftloom Project"
            draggable={false}
          />
        </div>

        {/* Text Section */}
        <div ref={textSectionRef2} className="flex flex-col gap-6 justify-center w-[40%]">
          <div>
            <p className="text-8xl  font-bold tracking-tight">LOFTLOOM</p>
            <p className="text-xl text-gray-600 mt-4">UI Design, UX, Wireframe</p>
          </div>
          <div>
             <button className="px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium hoverable magnetic ">
             View Project
          </button>
            
          </div>
        </div>

       
      </div>

     <div ref={projectSectionRef3} className="flex justify-between items-center w-full">
        {/* Text Section */}
        <div ref={textSectionRef3} className="flex flex-col gap-6 justify-center w-[40%]">
          <div>
            <p className="text-8xl  font-bold tracking-tight">LOFTLOOM</p>
            <p className="text-xl text-gray-600 mt-4">UI Design, UX, Wireframe</p>
          </div>
          <div>
             <button className="px-14 py-6 border-2 border-gray-600 rounded-full text-sm font-medium hoverable magnetic ">
             View Project
          </button>
            
          </div>
        </div>

        {/* Image Wrapper - animate this */}
        <div
          ref={projectImageRef3}
          className="w-[50%] h-[420px] transform-gpu overflow-visible"
          style={{ willChange: "transform, opacity" }}
        >
          <img
            className="rounded-3xl shadow-2xl object-cover w-full h-full block"
            src="loftloom-main-landscape.webp"
            alt="Loftloom Project"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}
