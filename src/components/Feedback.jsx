import React, { useEffect, useRef } from "react";

const reviewsData = [
  {
    id: 1,
    text: "They handled my entire dissertation in 7 days. The quality was beyond expectations.",
    name: "",
    role: "MSc Finance Student, UK",
    image: "/images/r1.png",
  },
  {
    id: 2,
    text: "Affordable and reliable. Their free plagiarism report gave me confidence.",
    name: "",
    role: "MBA Student, Canada",
    image: "/images/r2.png",
  },
  {
    id: 3,
    text: "From assignments to proofreading, they’ve been my go-to support",
    name: "",
    role: "MSc IT Student, Australia",
    image: "/images/r3.jpg",
  },
  {
    id: 4,
    text: "WordCraftier team delivered well-researched content on time, and the quality exceeded my expectations.",
    name: "John Smith",
    role: "Developer",
    image: "/images/r4.jpg",
  }

];

const Feedback = () => {
  const carouselRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    // Animate heading
    const headingElements = headingRef.current.children;
    Array.from(headingElements).forEach((child, index) => {
      setTimeout(() => {
        child.style.opacity = "1";
        child.style.transform = "translateY(0)";
      }, index * 200);
    });

    // Carousel animation
    const carousel = carouselRef.current;
    if (!carousel) return;

    const cards = Array.from(carousel.children);
    let currentIndex = 0;

    // Set initial positions
    const updateCarousel = () => {
      cards.forEach((card, i) => {
        const position = (i - currentIndex + cards.length) % cards.length;

        if (position === 0) {
          // First visible card
          card.style.transform = "translateX(0)";
          card.style.opacity = "1";
          card.style.visibility = "visible";
          card.style.transition =
            "transform 0.6s ease-out, opacity 0.6s ease-out";
        } else if (position === 1) {
          // Second visible card
          card.style.transform = "translateX(340px)";
          card.style.opacity = "1";
          card.style.visibility = "visible";
          card.style.transition =
            "transform 0.6s ease-out, opacity 0.6s ease-out";
        } else if (position === 2) {
          // Third visible card
          card.style.transform = "translateX(680px)";
          card.style.opacity = "1";
          card.style.visibility = "visible";
          card.style.transition =
            "transform 0.6s ease-out, opacity 0.6s ease-out";
        } else if (position === 3) {
          // Next card waiting to enter
          card.style.transform = "translateX(1020px)";
          card.style.opacity = "0";
          card.style.visibility = "visible";
          card.style.transition =
            "transform 0.6s ease-out, opacity 0.6s ease-out";
        } else if (position === cards.length - 1) {
          // Card that just left
          card.style.visibility = "hidden";
          card.style.opacity = "0";
          card.style.transform = "translateX(-340px)";
          card.style.transition = "none";
        } else {
          // Other hidden cards
          card.style.visibility = "hidden";
          card.style.opacity = "0";
          card.style.transform = "translateX(1020px)";
          card.style.transition = "none";
        }
      });
    };

    // Initial setup
    updateCarousel();

    // Slide function
    const slide = () => {
      // Hide the current first card immediately
      const currentFirstCard =
        cards[(currentIndex - 1 + cards.length) % cards.length];
      currentFirstCard.style.transition = "none";
      currentFirstCard.style.visibility = "hidden";
      currentFirstCard.style.opacity = "0";

      currentIndex = (currentIndex + 1) % cards.length;

      // Set the next card to enter from right
      const nextCard = cards[(currentIndex + 3) % cards.length];
      nextCard.style.transition = "none"; // Disable transition for positioning
      nextCard.style.transform = "translateX(1020px)";
      nextCard.style.opacity = "0";
      nextCard.style.visibility = "visible";

      // Force a reflow before re-enabling transitions
      void nextCard.offsetWidth;
      nextCard.style.transition =
        "transform 0.6s ease-out, opacity 0.6s ease-out";

      // Trigger the animation in the next frame
      requestAnimationFrame(() => {
        updateCarousel();
      });
    };

    // Start the carousel
    const interval = setInterval(slide, 2500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="feedback-section relative py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/background.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="container relative z-10 mx-auto px-8">
        <div ref={headingRef} className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 opacity-0 transform translate-y-10 transition-all duration-1000">
            Clients Feedback
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 opacity-0 transform translate-y-10 transition-all duration-1000">
            Our Clients Reviews
          </h2>
          <p className="text-gray-300 text-sm max-w-2xl mx-auto opacity-0 transform translate-y-10 transition-all duration-1000">
            We’re proud to have partnered with students, professionals, and businesses worldwide.
            Here’s what our clients say about our commitment to quality, timely delivery,
            and personalized support.
          </p>
        </div>
        <div className="max-w-[1200px] mx-auto overflow-hidden relative">
          <div ref={carouselRef} className="relative h-[250px]">
            {reviewsData.map((review) => (
              <div
                key={review.id}
                className="feedback-card absolute top-0 w-[320px] h-full"
                style={{
                  left: "50%",
                  marginLeft: "-480px",
                }}
              >
                <div className="bg-white p-6 h-full mx-2">
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    {review.text}
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-base font-bold mb-0.5">
                        {review.name}
                      </h4>
                      <p className="text-gray-500 text-sm">{review.role}</p>
                    </div>
                    <div className="ml-auto">
                      <svg
                        className="w-12 h-12 text-accent/20"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill="currentColor"
                          d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Feedback;
