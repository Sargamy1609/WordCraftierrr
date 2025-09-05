import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger)

const Confused = () => {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const contentRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current

    // Create parallax effect where background moves slower
    gsap.to(bg, {
      yPercent: -20, // Reduced from -20 to -10 for slower movement
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.5 // Increased scrub for smoother movement
      }
    });

    // Initial content fade in
    gsap.fromTo(
      contentRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        }
      }
    )

    // Button animation
    gsap.fromTo(
      buttonRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 85%',
        }
      }
    )
  }, [])

  return (
    <div ref={sectionRef} className="relative h-[80vh] w-full overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/team.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transform: 'translateY(0)',
          height: '120%', // Extra height for parallax movement
          top: '-10%' // Start position
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 py-20">
        <div
          ref={contentRef}
          className="max-w-4xl mx-auto text-white"
        >
          <h2 className="text-4xl md:text-4xl font-semibold mb-8 leading-tight">
            Still Confused About Our Features? Get A Consultation
          </h2>
          <p className="text-md text-gray-200 mb-12 leading-relaxed text-justify">
            We understand the pressures of academic life. Our expert team is dedicated to providing high-quality, original, and meticulously researched dissertations and assignments, helping you achieve your academic goals with confidence.
          </p>
        </div>
        <Link
          to="/contact"
          ref={buttonRef}
          className="bg-[#FF5C29] text-white text-lg font-medium px-10 py-4 hover:bg-[#e64d1c] transition-colors"
        >
          Start Consultation
        </Link>
      </div>
    </div>
  )
}

export default Confused