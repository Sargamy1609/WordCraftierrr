import React from 'react';
import { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, } from 'react-icons/fa';
import { FaBuilding } from 'react-icons/fa6';
const CForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
  
      const form = e.target;
      const data = new FormData(form);
  
      try {
        await fetch(
          "https://docs.google.com/forms/d/e/1FAIpQLScpMT45zemk8VxUrUwH9umkkSDUDvuoFSOrq3g2XMNZPLgtAg/formResponse",
          {
            method: "POST",
            mode: "no-cors",
            body: data,
          }
        );
        setTimeout(() => {
          setSubmitted(true);
          form.reset();
        }, 600); 
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Something went wrong. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
  return (
    <section className="contact-section bg-white py-16">
      <div className="container mx-auto px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="contact-info">
            <div className="mb-12">
              <h4 className="text-orange-500 text-lg font-medium mb-4">Contact Us</h4>
              <h2 className="text-4xl font-semibold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-gray-600 leading-relaxed">
                Have a question or need assistance with your academic projects?
                Our team is here to help you every step of the way. Reach out to us
                for personalized support, project inquiries, or to learn more about
                our services. We’ll get back to you as quickly as possible.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-orange-500 text-white flex items-center justify-center flex-shrink-0">
                  <FaBuilding className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">London</h3>
                  <p className="text-gray-600">
                    122 Leadenhall Street, London, United Kingdom
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-medium text-gray-900 mb-4">Social Media</h3>
              <p className="text-gray-600 mb-6">
                Stay connected with us on social media for the latest updates, tips,
                and insights. Follow our channels to engage with our community and
                discover how we can support your academic journey.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61576496732741"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
                >
                  <FaFacebookF className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com/wordcraftier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
                >
                  < FaTwitter className="w-5 h-5" />
                </a>
                <a
                  href="https://www.instagram.com/wordcraftier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/wordcraftier"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="contact-form bg-white p-8 rounded-lg shadow-lg">
            {submitted ? (
              <p className="text-green-600 text-lg font-medium text-center">
                Thank you for reaching out! Our team will contact you within 24 hours.
              </p>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <input
                    type="text"
                    name="entry.2005620554"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-700 placeholder-gray-400"
                    required
                  />
                </div>
                <div className="mb-6">
                  <input
                    type="email"
                    name="entry.1045781291"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-700 placeholder-gray-400"
                    required
                  />
                </div>
                <div className="mb-6">
                  <input
                    type="tel"
                    name="entry.1166974658"
                    placeholder="Your Phone"
                    className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-700 placeholder-gray-400"
                  />
                </div>
                <div className="mb-6">
                  <input
                    type="text"
                    name="entry.839337160"
                    placeholder="Your Subject"
                    className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-700 placeholder-gray-400"
                  />
                </div>
                <div className="mb-6">
                  <textarea
                    name="entry.686326495"
                    placeholder="Your Message"
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-orange-500 text-gray-700 placeholder-gray-400 resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/5 bg-orange-500 text-white py-4 px-8 text-lg font-medium hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CForm;
