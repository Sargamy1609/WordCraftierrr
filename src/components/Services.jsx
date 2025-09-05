import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const headingRef = useRef(null);
  const firstRowRef = useRef(null);
  const secondRowRef = useRef(null);

  useEffect(() => {
    // Create separate timelines for each row
    const headerTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top center+=100",
        toggleActions: "play none none reverse",
      },
    });

    const firstRowTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: firstRowRef.current,
        start: "top center+=100",
        toggleActions: "play none none reverse",
      },
    });

    const secondRowTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: secondRowRef.current,
        start: "top center+=100",
        toggleActions: "play none none reverse",
      },
    });

    // Header animation
    headerTimeline.fromTo(
      headingRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // First row animation as a single unit
    firstRowTimeline.fromTo(
      firstRowRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Second row animation as a single unit
    secondRowTimeline.fromTo(
      secondRowRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Cleanup function
    return () => {
      if (headerTimeline.scrollTrigger) headerTimeline.scrollTrigger.kill();
      if (firstRowTimeline.scrollTrigger) firstRowTimeline.scrollTrigger.kill();
      if (secondRowTimeline.scrollTrigger)
        secondRowTimeline.scrollTrigger.kill();
    };
  }, []);

  return (
    <section className="services-section py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-10 bg-white">
      <div className="container mx-auto px-2 sm:px-4">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <h2
            ref={headingRef}
            className="text-[var(--color-accent)] text-l font-medium mb-2 sm:mb-0"
          >
            Our Services
          </h2>
        </div>

        {/* Main Title */}
        <div className="flex flex-col justify-center items-center text-center gap-4 mb-8 sm:mb-12 lg:mb-16">
          <h3 className="text-3xl sm:text-4xl font-semibold text-[var(--color-black)] max-w-xl">
            What Service We Offer
          </h3>
          <p className="text-gray-500 max-w-xl text-sm sm:text-base">
            Tailored Academic Writing Services for Every Need
          </p>
          <Link
            to="/services"
            className="bg-[var(--color-accent)] text-white px-4 sm:px-6 py-2 hover:bg-opacity-90 transition-colors text-sm sm:text-base whitespace-nowrap"
          >
            All Services
          </Link>
        </div>


        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-y-8">
          {/* First Row */}
          <div
            ref={firstRowRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
          >
            {/* Website Content */}
            <div className="service-card bg-white p-6 relative group overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-accent)] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="text-[var(--color-accent)] mb-4 transform transition-transform duration-500 group-hover:-translate-y-16 group-hover:opacity-0">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="2"
                    strokeWidth="2"
                  />
                  <line x1="7" y1="8" x2="17" y2="8" strokeWidth="2" />
                  <line x1="7" y1="12" x2="17" y2="12" strokeWidth="2" />
                  <line x1="7" y1="16" x2="13" y2="16" strokeWidth="2" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Assignment Writing
              </h4>
              <p className="text-gray-500 text-sm mb-4 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                We provide clear, concise, and well-structured assignments
                across multiple disciplines — from business case studies to IT
                projects.
              </p>
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                <Link
                  to="/services/website"
                  className="inline-flex items-center text-white text-sm"
                >
                  Read More
                  <svg
                    className="w-4 h-4 ml-2"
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

            {/* SEO Content */}
            <div className="service-card bg-[var(--color-accent)] text-white p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="mb-4">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M10 3v3m4-3v3M3 8h18M5 8v11a2 2 0 002 2h10a2 2 0 002-2V8"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3">
                Dissertation & Thesis Help
              </h4>
              <p className="text-sm mb-4">
                End-to-end dissertation support including topic selection,
                proposals, literature review, methodology, data analysis, and
                final chapters.
              </p>
              <Link
                to="/services/seo"
                className="inline-flex items-center text-white text-sm"
              >
                Read More
                <svg
                  className="w-4 h-4 ml-2"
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

            {/* Social Media Post */}
            <div className="service-card bg-white p-6 relative group overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-accent)] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="text-[var(--color-accent)] mb-4 transform transition-transform duration-500 group-hover:-translate-y-16 group-hover:opacity-0">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="10" strokeWidth="2" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeWidth="2" />
                  <line
                    x1="9"
                    y1="9"
                    x2="9"
                    y2="9"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="15"
                    y1="9"
                    x2="15"
                    y2="9"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Essays & Reports
              </h4>
              <p className="text-gray-500 text-sm mb-4 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Engaging, structured essays and reports crafted to meet your
                university’s academic standards.
              </p>
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                <Link
                  to="/services/social"
                  className="inline-flex items-center text-white text-sm group/link"
                >
                  Read More
                  <svg
                    className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover/link:translate-x-1"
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

          {/* Blog Content */}
          {/* Second Row */}
          <div
            ref={secondRowRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
          >
            <div className="service-card bg-white p-6 relative group overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-accent)] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="text-[var(--color-accent)] mb-4 transform transition-transform duration-500 group-hover:-translate-y-16 group-hover:opacity-0">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Research & Data Analysis
              </h4>
              <p className="text-gray-500 text-sm mb-4 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Specialized support with SPSS, R, Python, MATLAB, and more for
                qualitative and quantitative research.
              </p>
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                <Link
                  to="/services/blog"
                  className="inline-flex items-center text-white text-sm group/link"
                >
                  Read More
                  <svg
                    className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover/link:translate-x-1"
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

            {/* Slogans & Phrases */}
            <div className="service-card bg-white p-6 relative group overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-accent)] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="text-[var(--color-accent)] mb-4 transform transition-transform duration-500 group-hover:-translate-y-16 group-hover:opacity-0">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Editing & Proofreading
              </h4>
              <p className="text-gray-500 text-sm mb-4 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Professional review for grammar, structure, citations, and
                formatting — ensuring academic polish.
              </p>
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                <Link
                  to="/services/slogans"
                  className="inline-flex items-center text-white text-sm group/link"
                >
                  Read More
                  <svg
                    className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover/link:translate-x-1"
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

            {/* Product Description */}
            <div className="service-card bg-white p-6 relative group overflow-hidden cursor-pointer transition-all duration-500 hover:bg-[var(--color-accent)] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
              <div className="text-[var(--color-accent)] mb-4 transform transition-transform duration-500 group-hover:-translate-y-16 group-hover:opacity-0">
                <svg
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-semibold mb-3 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Coursework Support
              </h4>
              <p className="text-gray-500 text-sm mb-4 transform transition-all duration-500 group-hover:text-white group-hover:-translate-y-16">
                Whether it’s an urgent assignment or a complete dissertation,
                we’ve got you covered.
              </p>
              <div className="absolute bottom-6 left-6 right-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
                <Link
                  to="/services/product"
                  className="inline-flex items-center text-white text-sm group/link"
                >
                  Contact Us Today
                  <svg
                    className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover/link:translate-x-1"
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
    </section>
  );
};

export default Services;
