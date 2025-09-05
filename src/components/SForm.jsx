import React from 'react'
import { useState } from "react";

const SForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      await fetch(
        "https://docs.google.com/forms/d/e/1FAIpQLSegABzSMixaYxYoL_-440iTrUw4sZmerY8Ew9bQkjRUjJwd9w/formResponse",
        {
          method: "POST",
          mode: "no-cors",
          body: data,
        }
      );

      // Fake success since no-cors hides the response
      setTimeout(() => {
        setSubmitted(true);
        form.reset();
      }, 600); // add a small delay for UX
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="relative min-h-screen h-[165vh] bg-white">
      <div
        className="absolute top-0 left-0 w-full h-[100vh] bg-cover bg-center"
        style={{
          backgroundImage: 'url("/images/s1.jpg")',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0, 0, 0, 0.75)'
        }}
      >
        <div className="container mx-auto h-auto flex flex-col items-center justify-center text-white text-center px-4 my-20">
          <div className="text-[#FF5B2E] font-medium">Book Now</div>
          <h1 className="text-2xl md:text-4xl font-bold mt-4">
            Need help with your Assignment? Book Now
          </h1>
          <p className="mt-4 text-gray-300 text-sm md:text-base max-w-2xl">
            Our expert academic writers are here to guide you with essays, dissertations,
            research papers, and more. Get timely assistance and boost your grades with ease.
          </p>
        </div>

      </div>
      <div className="container mx-auto px-4">
        <div className="relative top-[50vh]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row bg-white">
              <div className="md:w-[45%]">
                <img
                  src="/images/c1.jpg"
                  alt="Contact"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-[55%] p-8 md:p-12 bg-white">
                {submitted ? (
                  <p className="text-green-600 text-lg font-medium text-center">
                    Success! Your booking request has been sent. We’ll get back to you shortly.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-gray-700 mb-2">Name</p>
                        <input
                          type="text"
                          name="entry.2005620554"
                          placeholder="Full Name"
                          className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E]"
                          required
                        />
                      </div>
                      <div>
                        <p className="text-gray-700 mb-2">Email</p>
                        <input
                          type="email"
                          name="entry.1045781291"
                          placeholder="Email Address"
                          className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E]"
                          required
                        />
                      </div>
                      <div>
                        <p className="text-gray-700 mb-2">Phone</p>
                        <input
                          type="tel"
                          name="entry.1166974658"
                          placeholder="Phone Number"
                          className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E]"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">Select Service</p>
                      <select
                        name="entry.839337160"
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E] bg-white appearance-none"
                        required
                      >
                        <option value="">----Select Service----</option>
                        <option value="assignments">Assignments</option>
                        <option value="content-writing">Content Writing</option>
                        <option value="tech-project">Tech Project</option>
                        <option value="non-tech-project">Non Tech Projects</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">Writing Style</p>
                      <select
                        name="entry.394078104"
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E] bg-white appearance-none"
                      >
                        <option value="">----Select Style----</option>
                        <option value="formal">Formal</option>
                        <option value="casual">Casual</option>
                        <option value="professional">Professional</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">Deadline</p>
                      <select
                        name="entry.1247402072"
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E] bg-white appearance-none"
                      >
                        <option value="">----Select Deadline----</option>
                        <option value="24hours">24 Hours</option>
                        <option value="3days">3 Days</option>
                        <option value="7days">7 Days</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-gray-700 mb-2">Message</p>
                      <textarea
                        name="entry.320892115"
                        placeholder="Your Message"
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-[#FF5B2E]"
                      ></textarea>
                    </div>
                    <div className="flex justify-center">
                      <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#FF5B2E] text-white py-4 px-16 hover:bg-[#ff4415] transition duration-300 disabled:opacity-50"
                      >
                        {loading ? "Sending..." : "Book Now"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
              );
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SForm