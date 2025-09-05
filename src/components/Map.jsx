import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import worldMap from "/images/map.png";
import p1 from "/images/testimonial1.jpg";
import p2 from "/images/testimonial2.png";
import p3 from "/images/testimonial3.jpg";
import p4 from "/images/testimonial4.jpg";
import p5 from "/images/testimonial5.png";
import p7 from "/images/testimonial7.png";

const Map = () => {
  const profilesRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const profiles = profilesRef.current.children;

    gsap.fromTo(
      profiles,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: profilesRef.current,
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section className="map-section py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Text Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join 4,000+ Businesses That Have Outsourced Their Content Creation
            To Writica
          </h2>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod enim tempor incididunt ut labore et dolore magna aliqua
          </p>
        </div>

        {/* Map Section */}
        <div className="relative h-[600px] w-full">
          {/* Background Map */}
          <div className="absolute inset-0">
            <img
              src={worldMap}
              alt="World Map"
              className="w-full h-full object-cover opacity-20"
            />
          </div>

          {/* Profile Circles - Placeholders */}
          <div ref={profilesRef} className="relative z-10 w-full h-full">
            {/* Will be replaced with actual profile images */}
            <div className="absolute top-[15%] left-[20%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p1}
                alt="Profile 1"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute top-[25%] right-[30%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p2}
                alt="Profile 2"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-[30%] left-[35%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p3}
                alt="Profile 3"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute top-[45%] right-[25%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p4}
                alt="Profile 4"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-[20%] right-[40%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p5}
                alt="Profile 5"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <div className="absolute bottom-[40%] right-[15%] w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-accent bg-white shadow-lg transform transition-transform hover:scale-110">
              <img
                src={p7}
                alt="Profile 6"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;
