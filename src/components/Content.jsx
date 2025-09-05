import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import womanWorking from "/images/fem.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Content = () => {
  const welcomeRef = useRef(null);
  const englishBarRef = useRef(null);
  const indonesianBarRef = useRef(null);
  const clientCountRef = useRef(null);

  useEffect(() => {
    // Welcome Text Animation
    gsap.fromTo(
      welcomeRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: ".content-section",
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Language Bars Animation
    gsap.fromTo(
      englishBarRef.current,
      { width: "0%" },
      {
        width: "90%",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".content-section",
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      indonesianBarRef.current,
      { width: "0%" },
      {
        width: "87%",
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".content-section",
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Client Count Animation
    const clientNum = { value: 0 };
    gsap.to(clientNum, {
      value: 1485,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (clientCountRef.current) {
          clientCountRef.current.textContent = Math.round(clientNum.value);
        }
      },
      scrollTrigger: {
        trigger: ".content-section",
        start: "top center",
        toggleActions: "play none none reverse",
      },
    });
  }, []);
  return (
    <section className="content-section py-16 bg-white">
      <div className="container mx-auto px-4 flex flex-row-reverse items-center">
        {/* Right side - Image */}
        <div className="w-1/2 pl-2 pr-6 relative">
          <div className="relative w-[90%] ml-auto">
            {/* Image */}
            <img
              src={womanWorking}
              alt="Professional Content Writer"
              className="w-full h-[600px] object-cover shadow-lg"
            />

            {/* Play Button Overlay */}
            <div className="absolute top-4 right-4">
              <div className="relative">
                <div className="absolute inset-0 bg-[var(--color-accent)] rounded-full animate-ping opacity-25"></div>
                <div className="relative w-14 h-14 bg-[var(--color-accent)] rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-90 transition-colors">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Trusted Clients Overlay */}
            <div className="absolute -bottom-1 -right-4 bg-white p-6 shadow-xl mr-10 mb-5">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-opacity-10 flex items-center justify-center mr-4">
                  <Globe className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold flex items-center">
                    <span ref={clientCountRef}>0</span>
                    <span className="text-[var(--color-accent)] text-xl ml-1">
                      +
                    </span>
                  </h3>
                  <p className="text-gray-600 text-sm">Trusted Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Left side - Content */}
        <div className="w-1/2 pr-16 pl-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <span
              ref={welcomeRef}
              className="text-[var(--color-accent)] font-medium"
            >
              Welcome To WordCraftier
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl font-bold mb-6 text-[#1a1a1a]">
            We Are Professional Content Writing Services
          </h1>

          {/* Description */}
          <p className="text-gray-600 mb-12">
            Trusted by students worldwide, we provide assignment and
            dissertation services that blend academic rigor with real-world
            expertise. Our professional writers simplify even the toughest
            deadlines
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="flex items-start">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="absolute -inset-1 rounded-full bg-[var(--color-accent)] opacity-10 -z-10"></div>
              </div>
              <div className="ml-4">
                <h3 className="font-semibold mb-2">Tailored for You </h3>
                <p className="text-gray-600 text-sm mt-2">
                  Every project is custom-written to match your guidelines.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="absolute -inset-1 rounded-full bg-[var(--color-accent)] opacity-10 -z-10"></div>
              </div>
              <div className="ml-4">
                <h3 className="font-semibold mb-2">Deadline-Focused</h3>
                <p className="text-gray-600 text-sm mt-2">
                  On-time delivery, no matter how urgent.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="absolute -inset-1 rounded-full bg-[var(--color-accent)] opacity-10 -z-10"></div>
              </div>
              <div className="ml-4">
                <h3 className="font-semibold mb-2">Expert Writers</h3>
                <p className="text-gray-600 text-sm mt-2">
                  Specialists across Business, Finance, IT, Law, and more.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="absolute -inset-1 rounded-full bg-[var(--color-accent)] opacity-10 -z-10"></div>
              </div>
              <div className="ml-4">
                <h3 className="font-semibold mb-2">Confidential</h3>
                <p className="text-gray-600 text-sm mt-2">
                  100% privacy and data security guaranteed.
                </p>
              </div>
            </div>
          </div>

          {/* Language Proficiency */}
          {/* <div className="mb-12">
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">English</span>
                <span className="text-sm font-medium">90%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  ref={englishBarRef}
                  className="h-2 bg-[var(--color-accent)] rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Indonesian</span>
                <span className="text-sm font-medium">87%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  ref={indonesianBarRef}
                  className="h-2 bg-[var(--color-accent)] rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>
          </div> */}

          {/* CTA Button
          <Link
            to="/about"
            className="inline-block bg-[var(--color-accent)] text-white px-8 py-3 hover:bg-opacity-90 transition-colors"
          >
            Learn More About Us
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default Content;
