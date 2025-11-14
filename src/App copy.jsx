import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const App = () => {
  const headerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonLeftRef = useRef(null);
  const buttonRightRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    // Animate header elements
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: "power2.out",
        delay: 0.2 
      }
    );

    // Animate main title with stagger effect
    gsap.fromTo(
      titleRef.current,
      { 
        opacity: 0, 
        y: 50,
        scale: 0.95
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 1.2, 
        ease: "power3.out",
        delay: 0.4
      }
    );

    // Animate subtitle
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: "power2.out",
        delay: 0.8 
      }
    );

    // Animate scroll indicator
    gsap.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0, y: -10 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.6, 
        ease: "power2.out",
        delay: 1.2,
        repeat: -1,
        yoyo: true
      }
    );

    // Animate buttons
    gsap.fromTo(
      buttonLeftRef.current,
      { opacity: 0, x: -50 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        ease: "power2.out",
        delay: 1.0
      }
    );

    gsap.fromTo(
      buttonRightRef.current,
      { opacity: 0, x: 50 },
      { 
        opacity: 1, 
        x: 0, 
        duration: 0.8, 
        ease: "power2.out",
        delay: 1.0
      }
    );
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6" ref={headerRef}>
        <div className="text-xl font-bold">TRIONN®</div>
        
        <div className="flex items-center space-x-4">
          <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          </button>
          <button className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1v-8z" />
              <path d="M6 11a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1H7a1 1 0 01-1-1v-8z" />
              <path d="M10 11a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1h-2a1 1 0 01-1-1v-8z" />
              <path d="M14 11a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1h-2a1 1 0 01-1-1v-8z" />
            </svg>
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">MENU</span>
          <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-12">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 
            ref={titleRef}
            className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-8"
          >
            ROAR IN THE<br />DIGITAL WILDERNESS.
          </h1>
          
          <p 
            ref={subtitleRef}
            className="text-sm max-w-md mx-auto mb-8 leading-relaxed"
          >
            WE ROAR WITH SUCCESS, DELIVERING THE TRIONN® THROUGH VERSATILE DESIGN, BRANDING AND THE LATEST TECH DEVELOPMENT TO COMPANIES.
          </p>
          
          {/* Scroll Indicator */}
          <div 
            ref={scrollIndicatorRef}
            className="flex justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <button 
            ref={buttonLeftRef}
            className="px-8 py-3 border-2 border-gray-600 rounded-full text-sm font-medium hover:bg-gray-600 hover:text-white transition-colors duration-300"
          >
            Explore work
          </button>
          
          <button 
            ref={buttonRightRef}
            className="px-8 py-3 border-2 border-gray-600 rounded-full text-sm font-medium hover:bg-gray-600 hover:text-white transition-colors duration-300"
          >
            Get in touch
          </button>
        </div>
      </main>

      {/* Decorative Element */}
      <div className="absolute top-1/4 right-8 w-2 h-2 bg-black rounded-full"></div>
      
      {/* Bottom Image Placeholder */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-8">
        <div className="w-48 h-48 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center">
          <div className="w-32 h-32 bg-white rounded-lg shadow-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;


    // if (!section || !recent || !work) return;

    // // Apply initial gradient + hide text color (works on modern browsers)
    // [recent, work].forEach((el) => {
    //   // Inline style fallback: ensures background-clip works
    //   el.style.backgroundImage = "linear-gradient(90deg, #000 0%, #000 0%, #dce1e1 0%, #dce1e1 100%)";
    //   el.style.backgroundSize = "200% 100%";            // make gradient wider so moving position reveals color
    //   el.style.backgroundPosition = "100% 0%";          // start with fill off-screen (right)
    //   el.style.webkitBackgroundClip = "text";
    //   el.style.backgroundClip = "text";
    //   el.style.webkitTextFillColor = "transparent";     // ensures text is transparent and shows background
    //   el.style.color = "transparent";
    //   el.style.display = "block";
    //   el.style.willChange = "background-position, transform";
    // });

    // // Debugging: uncomment markers:true to see start/end on screen
    // const st = {
    //   trigger: section,
    //   start: "top 85%",    // adjust to where you want the animation to begin
    //   end: "bottom 25%",   // adjust to where you want the animation to end
    //   scrub: true,
    //   // markers: true,
    // };

    // // Animate backgroundPosition from 100% -> 0% so black fills left->right
    // gsap.to([recent, work], {
    //   backgroundPosition: "0% 0%",
    //   ease: "none",
    //   scrollTrigger: st,
    //   stagger: 0.06,
    // });

    // // Optionally add a subtle x translation (right->left) synced to same trigger
    // gsap.fromTo(
    //   [recent, work],
    //   { x: 60, opacity: 0.8 },
    //   {
    //     x: 0,
    //     opacity: 1,
    //     ease: "power2.out",
    //     scrollTrigger: st,
    //     stagger: 0.06,
    //   }
    // );