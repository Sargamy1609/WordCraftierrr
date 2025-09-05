import React from 'react';
import { FaFacebookF, FaTwitter, FaPinterestP } from 'react-icons/fa';
import t1 from '/images/t1.jpg';
import t2 from '/images/t2.jpg';
import t3 from '/images/t3.jpg';

const Team = () => {
  return (
    <section className="team-section bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-orange-500 text-lg font-medium tracking-wider mb-4">
            Our Team
          </p>
          <h2 className="text-4xl font-semibold text-gray-800 mb-6">
            Meet With Professional
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Team Member 1 */}
          <div className="team-member group mb-16">
            <div className="relative overflow-hidden">
              <img 
                src={t1} 
                alt="Bryn Rawlings" 
                className="w-full h-[300px] object-cover" 
              />
              
              {/* Info Card Overlay */}
              <div className="absolute -bottom-3 left-0 right-0 bg-white py-4 px-6 mx-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-1">Bryn Rawlings</h3>
                <p className="text-gray-600">Content Writer</p>
              </div>

              {/* Social Media Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-center pb-20 opacity-0 group-hover:opacity-70 transition-opacity duration-500">
                <div className="flex space-x-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaFacebookF className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaTwitter className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaPinterestP className="text-sm" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="team-member group mb-16">
            <div className="relative overflow-hidden">
              <img 
                src={t2} 
                alt="Nala Rahman" 
                className="w-full h-[300px] object-cover" 
              />
              
              {/* Info Card Overlay */}
              <div className="absolute -bottom-3 left-0 right-0 bg-white py-4 px-6 mx-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-1">Nala Rahman</h3>
                <p className="text-gray-600">Content Writer</p>
              </div>

              {/* Social Media Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-center pb-20 opacity-0 group-hover:opacity-70 transition-opacity duration-500">
                <div className="flex space-x-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaFacebookF className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaTwitter className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaPinterestP className="text-sm" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="team-member group mb-16">
            <div className="relative overflow-hidden">
              <img 
                src={t3} 
                alt="Alan Alexander" 
                className="w-full h-[300px] object-cover" 
              />
              
              {/* Info Card Overlay */}
              <div className="absolute -bottom-3 left-0 right-0 bg-white py-4 px-6 mx-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-1">Alan Alexander</h3>
                <p className="text-gray-600">Content Writer</p>
              </div>

              {/* Social Media Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-center pb-20 opacity-0 group-hover:opacity-70 transition-opacity duration-500">
                <div className="flex space-x-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaFacebookF className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaTwitter className="text-sm" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors duration-300">
                    <FaPinterestP className="text-sm" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
