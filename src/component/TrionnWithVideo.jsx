import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger, useGSAP);

const TrionnWithVideo = () => {
  const containerRef = useRef();
  const videoContainerRef = useRef();
  const videoRef = useRef();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useGSAP(() => {
    // Initial animations for the header content
    const tl = gsap.timeline();
    
    tl.fromTo(".main-title", 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(".subtitle",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(".cta-buttons",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    );

    // Video scroll animation
    if (isVideoLoaded) {
      gsap.to(videoContainerRef.current, {
        scrollTrigger: {
          trigger: videoContainerRef.current,
          start: "top bottom", // When top of video hits bottom of viewport
          end: "bottom top", // When bottom of video hits top of viewport
          scrub: 1, // Smooth scrubbing
          pin: true, // Pin the video container
          pinSpacing: false, // No extra spacing
          anticipatePin: 1,
        },
        scale: 1.1, // Slight zoom effect
        duration: 1
      });

      // Fullscreen expansion animation
      gsap.to(videoContainerRef.current, {
        scrollTrigger: {
          trigger: videoContainerRef.current,
          start: "top top", // Start when top hits top of viewport
          end: "+=1000", // Scroll distance of 1000px
          scrub: 1,
          pin: true,
          pinSpacing: false,
          markers: false, // Set to true for debugging
        },
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        scale: 1,
        duration: 2,
        ease: "power2.inOut"
      });

      // Video content animation during expansion
      gsap.to(".video-content", {
        scrollTrigger: {
          trigger: videoContainerRef.current,
          start: "top top",
          end: "+=500",
          scrub: 1,
        },
        opacity: 0,
        y: -50,
        duration: 1
      });
    }

  }, { scope: containerRef, dependencies: [isVideoLoaded] });

  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Header Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black opacity-60"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

        <div className="text-center relative z-10 max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="main-title text-7xl md:text-9xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
            TRIONN
          </h1>

          {/* Subtitle */}
          <div className="subtitle mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 tracking-wide">
              ROAR IN THE<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                DIGITAL WILDERNESS.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              WE ROAR WITH SUCCESS. DELIVERING THE TRIONN<br />
              THROUGH VERSATILE DESIGN, BRANDING AND THE LATEST<br />
              TECH DEVELOPMENT TO COMPANIES.
            </p>
          </div>

          {/* Buttons */}
          <div className="cta-buttons flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
            <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Explore work
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
              Get in touch
            </button>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section 
        ref={videoContainerRef}
        className="relative mx-auto my-40 w-4/5 h-96 rounded-2xl overflow-hidden shadow-2xl bg-black"
      >
        {/* Video Player */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={handleVideoLoad}
          preload="metadata"
        >
          {/* You can replace this with your actual video source */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-flowers-1173-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video Overlay Content */}
        <div className="video-content absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
          <div className="text-center text-white">
            <h3 className="text-3xl md:text-5xl font-bold mb-4">
              Our Creative Process
            </h3>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Watch how we bring ideas to life through innovative design and technology
            </p>
            <button className="mt-6 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
              Play Reel
            </button>
          </div>
        </div>

        {/* Loading State */}
        {!isVideoLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
            <div className="text-white text-center">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p>Loading video...</p>
            </div>
          </div>
        )}
      </section>

      {/* Content after video */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            What Comes Next
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Continue exploring our journey through digital innovation and creative excellence.
          </p>
          {/* Add more content as needed */}
        </div>
      </section>
    </div>
  );
};

export default TrionnWithVideo;