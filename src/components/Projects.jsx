import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import c1 from "/images/c1.jpg";
import c2 from "/images/c2.jpg";
import c3 from "/images/c3.jpg";
import c4 from "/images/c4.jpg";

const Projects = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate the heading section
    gsap.fromTo(
      headingRef.current.children,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Animate the project cards
    gsap.fromTo(
      cardsRef.current.children,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="projects-section py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div ref={headingRef} className="text-center mb-16">
          <p className="text-accent font-medium mb-4">Our Projects</p>
          <h2 className="text-4xl md:text-4xl font-medium mb-6">
            Content Writing Projects
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
        </div>
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div className="project-card group relative overflow-hidden">
            <div className="h-[250px] w-full bg-gray-200 transition-transform duration-500 group-hover:scale-110">
              <img
                src={c1}
                alt="Project 1"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-accent/90 p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">SEO</h3>
              <p className="text-sm text-white/90">
                Lorem ipsum dolor sit amet, consec adipiscing elit, sed do
                eiusmod tempor incididunt ut labore
              </p>
            </div>
          </div>

          <div className="project-card group relative overflow-hidden">
            <div className="h-[250px] w-full bg-gray-200 transition-transform duration-500 group-hover:scale-110">
              <img
                src={c2}
                alt="Project 2"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-accent/90 p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">
                Social Media Content
              </h3>
              <p className="text-sm text-white/90">
                Lorem ipsum dolor sit amet, consec adipiscing elit, sed do
                eiusmod tempor incididunt ut labore
              </p>
            </div>
          </div>

          <div className="project-card group relative overflow-hidden">
            <div className="h-[250px] w-full bg-gray-200 transition-transform duration-500 group-hover:scale-110">
              <img
                src={c3}
                alt="Project 3"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-accent/90 p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">Content Marketing</h3>
              <p className="text-sm text-white/90">
                Lorem ipsum dolor sit amet, consec adipiscing elit, sed do
                eiusmod tempor incididunt ut labore
              </p>
            </div>
          </div>

          <div className="project-card group relative overflow-hidden">
            <div className="h-[250px] w-full bg-gray-200 transition-transform duration-500 group-hover:scale-110">
              <img
                src={c4}
                alt="Project 4"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-accent/90 p-6 text-white">
              <h3 className="text-xl font-semibold mb-3">Technical Writing</h3>
              <p className="text-sm text-white/90">
                Lorem ipsum dolor sit amet, consec adipiscing elit, sed do
                eiusmod tempor incididunt ut labore
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
