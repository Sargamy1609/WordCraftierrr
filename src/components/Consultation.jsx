import React, { useEffect, useRef } from "react";
import { PenLine, Users, UserCheck, Globe } from "lucide-react";
import teamImg from "/images/team.jpg";
import bgimg from "/images/background.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Consultation = () => {
  const headingRef = useRef(null);
  const counterRefs = {
    projects: useRef(null),
    clients: useRef(null),
    writers: useRef(null),
    countries: useRef(null),
  };

  useEffect(() => {
    // Heading animation
    gsap.fromTo(
      headingRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: ".consultation-section",
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Counter animations
    const animateCounter = (ref, end) => {
      const obj = { value: 0 };
      gsap.to(obj, {
        value: end,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.round(obj.value);
          }
        },
        scrollTrigger: {
          trigger: ".consultation-section",
          start: "top center",
          toggleActions: "play none none reverse",
        },
      });
    };

    // Animate each counter
    animateCounter(counterRefs.projects, 4452);
    animateCounter(counterRefs.clients, 2241);
    animateCounter(counterRefs.writers, 52);
    animateCounter(counterRefs.countries, 20);
  }, []);
  return (
    <section className="consultation-section relative min-h-[600px] py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img src={teamImg} alt="Team" className="w-full h-1/2 object-cover" />
        <div className="absolute inset-0 bg-black opacity-70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-start mb-16 max-w-6xl mx-auto">
          {/* Left side - Text content */}
          <div className="max-w-2xl text-white">
            <h2 ref={headingRef} className="text-4xl font-semibold mb-6">
              Get a Free Consultation!
            </h2>
            <p className="text-md text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Right side - CTA Buttons */}
          <div className="flex flex-col gap-4">
            <button className="px-8 py-3 bg-accent text-white hover:bg-opacity-90 transition-all text-lg">
              Request Consultation
            </button>
            <button className="ml-26 pl-6 py-2.5 text-white hover:bg-white hover:text-black transition-all flex items-center gap-2 text-base">
              Get A Demo <span className="mt-0.5">→</span>
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="relative py-4 mt-2 w-5xl mx-auto">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 -z-10">
            <img
              src={bgimg}
              alt="Team"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/90"></div>
          </div>

          <div className="grid grid-cols-4 gap-8 max-w-6xl mx-auto text-center">
            <div className="flex flex-col items-center justify-center py-4">
              <div className="mb-2">
                <div className="inline-block p-3 py-1">
                  <PenLine className="w-8 h-10 text-accent" />
                </div>
              </div>
              <h3 ref={counterRefs.projects} className="text-3xl mb-2">
                0
              </h3>
              <p className="text-gray-500">Successful Project</p>
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <div className="mb-2">
                <div className="inline-block p-3 py-1">
                  <Users className="w-8 h-10 text-accent" />
                </div>
              </div>
              <h3 ref={counterRefs.clients} className="text-3xl mb-2">
                0
              </h3>
              <p className="text-gray-500">Happy Clients</p>
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <div className="mb-3">
                <div className="inline-block p-3 py-1">
                  <UserCheck className="w-8 h-10 text-accent" />
                </div>
              </div>
              <h3 ref={counterRefs.writers} className="text-3xl mb-2">
                0
              </h3>
              <p className="text-gray-500">Professional Writer</p>
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <div className="mb-3">
                <div className="inline-block p-3 py-1">
                  <Globe className="w-8 h-10 text-accent" />
                </div>
              </div>
              <h3 ref={counterRefs.countries} className="text-3xl mb-2">
                0
              </h3>
              <p className="text-gray-500">Country</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
