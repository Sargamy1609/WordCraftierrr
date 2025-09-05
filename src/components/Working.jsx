import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Working = () => {
  // Refs for animation
  const titleRef = useRef(null)
  const processRef = useRef([])
  const addToRefs = (el) => {
    if (el && !processRef.current.includes(el)) {
      processRef.current.push(el)
    }
  }

  useEffect(() => {
      // Animate only "How It Works" text
    gsap.fromTo(
      titleRef.current.querySelector('.animate-title'),
      { x: -100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        }
      }
    )
  }, [])

  const processSteps = [
    {
      number: '01',
      title: 'Submit A Request',
      description: 'Tell us about your assignment or dissertation. Provide all the details: topic, word count, deadline, academic level, and any specific instructions or rubrics. The more information you provide, the better we can tailor our service to your needs.'
    },
    {
      number: '02',
      title: 'We Get It Written',
      description: 'Once we have your requirements, we assign your project to a qualified expert in your field of study. Our writers conduct thorough research and craft original content, adhering to your instructions and academic standards. You can communicate with your writer throughout the process.'
    },
    {
      number: '03',
      title: 'Receive Content',
      description: 'Your completed dissertation or assignment will be delivered to you by the agreed deadline. Review the work, and if any adjustments are needed, we offer free revisions to ensure your complete satisfaction. Your academic success is our priority!'
    }
  ]

  return (
    <div className="py-16 px-4 bg-white bg-cover bg-center bg-no-repeat">
      <div className="max-w-7xl mx-auto" ref={titleRef}>
        {/* Title Section */}
        <div className="text-center mb-16">
          <p className="animate-title text-[#FF5C29] text-lg font-medium mb-4">How It Works</p>
          <h2 className="text-4xl font-semibold mb-6">Our Working Process</h2>
          <p className="text-gray-500 max-w-3xl mx-auto">
            Getting expert help with your academic writing is straightforward. We've designed a seamless process to ensure you receive high-quality, customized support with ease.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          
          {processSteps.map((step, index) => (
            <div
              key={step.number}
              ref={addToRefs}
              className="flex flex-col items-center text-center relative"
            >
              {/* Large number */}
              <div className="text-[60px] font-bold text-gray-300 leading-none mb-8">
                {step.number}
              </div>
              <h3 className="text-xl font-medium mb-4">{step.title}</h3>
              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Working