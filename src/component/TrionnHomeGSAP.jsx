import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Trionn-style homepage with GSAP + ScrollTrigger animations
 * Replace text/images freely.
 */

export default function TrionnHomeGSAP() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const workRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    // HERO animations
    const hero = heroRef.current;
    gsap.fromTo(
      hero.querySelectorAll(".fade-up"),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      }
    );

    // SECTION fade-ins
    const sections = [aboutRef, workRef, contactRef];
    sections.forEach((ref) => {
      const el = ref.current;
      gsap.fromTo(
        el.querySelectorAll(".section-anim"),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="bg-[#0b0b0d] text-gray-100 font-sans">
      {/* NAV */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#0b0b0d]/70 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-md flex justify-center items-center font-bold text-black">
              TR
            </div>
            <span className="font-semibold tracking-wide">TRIONN Replica</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-yellow-400 transition">
              About
            </a>
            <a href="#work" className="hover:text-yellow-400 transition">
              Work
            </a>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h1 className="fade-up text-5xl md:text-7xl font-bold leading-tight">
          We design <span className="text-yellow-400">impactful</span> digital
          experiences
        </h1>
        <p className="fade-up mt-6 max-w-2xl text-gray-400 text-lg">
          A creative studio crafting standout websites, brand systems, and
          immersive digital experiences.
        </p>
        <div className="fade-up mt-10 flex gap-4">
          <a
            href="#work"
            className="px-6 py-3 rounded-md bg-yellow-400 text-black font-semibold hover:scale-105 transition"
          >
            Explore work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-md border border-white/10 hover:bg-white/5 transition"
          >
            Contact us
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        ref={aboutRef}
        className="py-28 max-w-6xl mx-auto px-6 border-t border-white/5"
      >
        <h2 className="section-anim text-4xl font-bold mb-6">Who We Are</h2>
        <p className="section-anim text-gray-400 max-w-3xl leading-relaxed">
          We are a small team of multidisciplinary designers, developers, and
          strategists who believe in bold, functional, and aesthetic design.
          Every project we take is built around storytelling and purpose.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["10+", "Years Experience"],
            ["150+", "Projects Done"],
            ["90+", "Happy Clients"],
            ["15", "Awards"],
          ].map(([num, txt]) => (
            <div
              key={txt}
              className="section-anim bg-[#0e0e11] p-6 rounded-lg text-center border border-white/10"
            >
              <h3 className="text-3xl font-extrabold text-yellow-400">{num}</h3>
              <p className="text-sm text-gray-400 mt-2">{txt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section
        id="work"
        ref={workRef}
        className="py-28 max-w-7xl mx-auto px-6 border-t border-white/5"
      >
        <h2 className="section-anim text-4xl font-bold mb-6">Recent Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&w=1400&q=60",
            "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&w=1400&q=60",
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&w=1400&q=60",
          ].map((img, i) => (
            <div
              key={i}
              className="section-anim overflow-hidden rounded-lg border border-white/10"
            >
              <img
                src={img}
                alt="project"
                className="w-full h-64 object-cover hover:scale-105 transition duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        ref={contactRef}
        className="py-28 max-w-6xl mx-auto px-6 border-t border-white/5"
      >
        <h2 className="section-anim text-4xl font-bold mb-6">
          Let’s build something amazing
        </h2>
        <p className="section-anim text-gray-400 mb-10 max-w-2xl">
          Tell us about your project and we’ll get in touch soon.
        </p>

        <form className="section-anim grid gap-4 max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-white/10 text-gray-200"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-white/10 text-gray-200"
          />
          <textarea
            placeholder="Project details..."
            className="w-full px-4 py-3 rounded-md bg-transparent border border-white/10 text-gray-200 h-32"
          />
          <button
            type="submit"
            className="mt-2 px-6 py-3 rounded-md bg-yellow-400 text-black font-semibold hover:scale-105 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-500 border-t border-white/5">
        © {new Date().getFullYear()} TRIONN Replica. All rights reserved.
      </footer>
    </div>
  );
}
