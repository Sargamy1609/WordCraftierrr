import React from 'react'
import { useRef, useEffect } from 'react'
import { ImTarget } from 'react-icons/im'
import { IoCheckmarkCircleOutline } from 'react-icons/io5'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {Link} from "react-router-dom";
const Choose = () => {
  gsap.registerPlugin(ScrollTrigger)
  const whyRef = useRef(null)
  const imgRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      whyRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: whyRef.current,
          start: 'top 80%',
        }
      }
    );
    gsap.fromTo(
      imgRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imgRef.current,
          start: 'top 80%',
        }
      }
    );
    gsap.fromTo(
      quoteRef.current,
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: quoteRef.current,
          start: 'top 90%',
        }
      }
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-[url('/images/background1.png')] bg-cover bg-center bg-no-repeat">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left side image - full height, half width */}
        <div className="lg:w-1/2 w-full relative h-[400px] lg:h-screen flex items-center justify-center">
          <img
            ref={imgRef}
            src="/images/chooe.jpg"
            alt="Team Meeting"
            className="w-full h-full object-cover"
          />
          {/* Quote block overlay - styled as in image */}
          <div ref={quoteRef} className="absolute bottom-12 right-[0%] lg:right-[-0%] bg-[#F9F7F3] p-8 max-w-lg border-l-4 border-[#FF5C29]" style={{ minWidth: '140px' }}>
            <blockquote className="text-gray-600 text-base font-normal leading-relaxed mb-4">
              “Thanks to Word Craftier I finally achieved the grades I've been striving for. Their writers are truly exceptional and helped me through every step of my dissertation. Highly recommended!”
            </blockquote>
            <p className="font-semibold text-black text-base">Alan Alexander</p>
          </div>
        </div>

        {/* Right side content */}
        <div className="lg:w-1/2 w-full px-6 py-12 lg:px-16 flex flex-col justify-center bg-[#F9F7F3]">
          {/* Top section */}
          <div ref={whyRef} className="mb-8">
            <p className="text-[#FF5C29] text-base font-medium mb-2">Why Choose Us</p>
            <h2 className="text-3xl font-semibold mb-4">The Perfect Solution For All Content Writing Service</h2>
            <p className="text-gray-600 text-sm font-normal">
              We understand the pressures of academic life. Our expert team is dedicated to providing high-quality, original, and meticulously researched dissertations and assignments, helping you achieve your academic goals with confidence.
            </p>
          </div>

          {/* Vision and Mission cards in same row, justified */}
          <div className="flex flex-row gap-8 justify-between mb-8">
            {/* Vision Card */}
            <div className="flex-1 flex flex-col items-center text-center">
              <ImTarget className="text-[#FF5C29] text-3xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">Our Vision</h3>
              <p className="text-gray-600 text-sm font-normal">
                To empower students worldwide by providing unparalleled academic writing support, fostering success, and promoting a deeper understanding of their subjects.
              </p>
            </div>

            {/* Mission Card */}
            <div className="flex-1 flex flex-col items-center text-center">
              <IoCheckmarkCircleOutline className="text-[#FF5C29] text-3xl mb-3" />
              <h3 className="text-lg font-semibold mb-2">Our Mission</h3>
              <p className="text-gray-600 text-sm font-normal">
                To deliver custom-crafted dissertations, essays, and assignments that meet the highest academic standards, ensuring timely delivery, strict confidentiality, and personalized service for every student.
              </p>
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <Link
              to="/services"
              className="bg-[#FF5C29] text-white px-8 py-3 hover:bg-[#e64d1c] transition-colors text-base font-medium"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Choose