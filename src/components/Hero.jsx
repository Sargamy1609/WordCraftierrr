import React, { useEffect, useRef } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import Writer from "/images/writer.png";
import gsap from "gsap";

const Hero = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const projectsLinkRef = useRef(null);
  const projectsIconRef = useRef(null);

  useEffect(() => {
    // Set initial positions
    gsap.set(
      [
        headingRef.current,
        paragraphRef.current,
        projectsLinkRef.current,
        projectsIconRef.current,
      ],
      { opacity: 0 }
    );

    // Set initial x positions
    gsap.set(headingRef.current, { x: -200 });
    gsap.set(paragraphRef.current, { x: 200 });
    gsap.set(projectsLinkRef.current, { x: -50 });
    gsap.set(projectsIconRef.current, { x: -20 });

    // Animate all elements simultaneously
    gsap.to(
      [
        headingRef.current,
        paragraphRef.current,
        projectsLinkRef.current,
        projectsIconRef.current,
      ],
      {
        x: 0,
        opacity: 1,
        duration: 2,
        ease: "power3.out",
        stagger: 0, // ensures they all start at the same time
      }
    );
  }, []);

  return (
    <div className="relative min-h-screenwhe bg-[var(--color-background)] z-0">
      {/* Background Pattern */}
      <div className="absolute right-0 top-0 w-1/3 h-full">
        <div className="grid grid-cols-8 gap-3 opacity-10">
          {Array(80)
            .fill()
            .map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 bg-[var(--color-accent)] rounded-full"
              ></div>
            ))}
        </div>
      </div>

      {/* Curved Line */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          className="w-full"
          viewBox="0 0 1440 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 200C360 80 720 80 1440 200"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative">
        <Navbar />

        <div className="container mx-auto px-4 pt-8 pb-24">
          <div className="flex flex-col lg:flex-row items-center">
            {/* Left Image */}
            <div className="w-full lg:w-1/2 relative mb-12 lg:mb-0 overflow-visible">
              <div className="relative transform translate-y-12">
                <img
                  src={Writer}
                  alt="Content Writer"
                  className="w-full h-auto max-w-[120%] lg:max-w-[140%] scale-110 origin-bottom"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-1/2 lg:pl-24">
              <h1
                ref={headingRef}
                className="text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] font-semibold text-[var(--color-black)] leading-[1.2] mb-6 opacity-0"
              >
                Word that work for you!
              </h1>
              <p
                ref={paragraphRef}
                className="text-gray-500 text-base mb-8 max-w-xl opacity-0"
              >
                Stress-free academic success starts here. We deliver
                plagiarism-free, high-quality assignments and dissertations —
                always on time.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link
                  to="/contact"
                  className="bg-[var(--color-accent)] text-white px-8 py-3 hover:bg-opacity-90 transition-colors font-medium text-base"
                >
                  Get Help Now
                </Link>
                <Link
                  ref={projectsLinkRef}
                  to="/contact"
                  className="text-[var(--color-black)] hover:text-[var(--color-accent)] px-0 py-3 flex items-center transition-colors font-medium text-base group opacity-0"
                >
                  Free Quote
                  <svg
                    ref={projectsIconRef}
                    className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform opacity-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plus Icon */}
      <div className="absolute top-1/4 right-8">
        <svg
          className="w-8 h-8 text-[var(--color-accent)]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            d="M12 4v16m-8-8h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Arrow Pattern */}
      <div className="absolute right-12 bottom-24">
        <div className="grid grid-cols-3 gap-1">
          {Array(9)
            .fill()
            .map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 border-t-2 border-r-2 border-[var(--color-accent)] rotate-45"
              ></div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
