import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import blog1 from "/images/b1.jpg";
import blog2 from "/images/b2.jpg";
import blog3 from "/images/b3.jpg";

const Blog = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animate heading
    gsap.fromTo(
      headingRef.current.children,
      { y: 50, opacity: 0 },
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

    // Animate cards
    gsap.fromTo(
      cardsRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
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
    <section ref={sectionRef} className="blog-section py-24 bg-white">
      <div className="container mx-auto px-6 md:px-8 lg:px-16">
        <div ref={headingRef} className="text-center mb-16">
          <p className="text-accent font-medium mb-4">Our Blog</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Latest Blog & Articles
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
        </div>
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          <div className="blog-card group bg-white overflow-hidden shadow hover:shadow-lg transition-all duration-300">
            <div className="relative h-[220px] overflow-hidden">
              <img
                src={blog1}
                alt="Blog 1"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
              <div className="absolute w-1/3 h-1/5 bottom-0 left-0 text-gray-600 text-sm font-medium flex items-center    justify-center bg-white">
                Content Writing
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                Creating A Successful Blog For Your eCommerce
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua....
              </p>
              <a
                href="#"
                className="inline-flex items-center text-accent text-sm font-medium hover:gap-2 transition-all duration-300"
              >
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="blog-card group bg-white overflow-hidden shadow hover:shadow-lg transition-all duration-300">
            <div className="relative h-[220px] overflow-hidden">
              <img
                src={blog2}
                alt="Blog 2"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
              <div className="absolute w-1/3 h-1/5 bottom-0 left-0 text-gray-600 text-sm font-medium flex items-center justify-center bg-white">
                Social Media
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                Creating an Effective Social Media Marketing Campaign
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua....
              </p>
              <a
                href="#"
                className="inline-flex items-center text-accent text-sm font-medium hover:gap-2 transition-all duration-300"
              >
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="blog-card group bg-white overflow-hidden shadow hover:shadow-lg transition-all duration-300">
            <div className="relative h-[220px] overflow-hidden">
              <img
                src={blog3}
                alt="Blog 3"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
              <div className="absolute w-1/3 h-1/5 bottom-0 left-0 text-gray-600 text-sm font-medium flex items-center justify-center bg-white">
                SEO
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                How to Optimize Content for SEO : A Quick Guide
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua....
              </p>
              <a
                href="#"
                className="inline-flex items-center text-accent text-sm font-medium hover:gap-2 transition-all duration-300"
              >
                Read More <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
