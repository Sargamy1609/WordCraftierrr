import React, { useState } from 'react';
import { IoChevronDownOutline } from 'react-icons/io5';

const Questions = () => {
  // Add CSS animation class
  const slideDownAnimation = {
    entering: { maxHeight: 0, opacity: 0, transform: 'translateY(-10px)' },
    entered: { maxHeight: '500px', opacity: 1, transform: 'translateY(0)' },
    exiting: { maxHeight: 0, opacity: 0, transform: 'translateY(-10px)' },
    exited: { maxHeight: 0, opacity: 0, transform: 'translateY(-10px)' },
  };
  const [activeQuestions, setActiveQuestions] = useState({});

  const questions = [
    {
      id: 1,
      question: "Do You Offer Edits/Revisions?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    },
    {
      id: 2,
      question: "Why Do I Need Fresh Content on My Site?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    },
    {
      id: 3,
      question: "How Long Can the Pieces of Content Be?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    },
    {
      id: 4,
      question: "Do You Offer Edits/Revisions?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    },
    {
      id: 5,
      question: "Why Do I Need Fresh Content on My Site?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    },
    {
      id: 6,
      question: "How Long Can the Pieces of Content Be?",
      answer: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes"
    }
  ];

  const toggleQuestion = (id) => {
    setActiveQuestions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="py-16 px-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h4 className="text-orange-500 text-lg font-medium mb-4">FAQ</h4>
          <h2 className="text-[34px] font-semibold text-gray-900 mb-6">Popular Question</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusm tempor
            incididunt ut labore et dolore magna aliqua
          </p>
        </div>

        {/* Questions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="space-y-6">
            {questions.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className={`bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] transition-all duration-300 ${
                  activeQuestions[item.id] ? 'mb-8' : ''
                }`}
              >
                <button
                  onClick={() => toggleQuestion(item.id)}
                  className="w-full py-6 px-8 flex justify-between items-center text-left group"
                >
                  <h3 className="text-[16px] font-medium text-gray-900 group-hover:text-orange-500 transition-colors">
                    {item.question}
                  </h3>
                  <span className="text-orange-500 flex-shrink-0 ml-4">
                    <IoChevronDownOutline 
                      className={`w-6 h-6 transition-transform duration-300 ${
                        activeQuestions[item.id] ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {activeQuestions[item.id] && (
                  <div className="px-8 pb-6 text-gray-600 animate-slideDown transform duration-300">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {questions.slice(3, 6).map((item) => (
              <div
                key={item.id}
                className={`bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] rounded-sm transition-all duration-300 ${
                  activeQuestions[item.id] ? 'mb-8' : ''
                }`}
              >
                <button
                  onClick={() => toggleQuestion(item.id)}
                  className="w-full py-6 px-8 flex justify-between items-center text-left group"
                >
                  <h3 className="text-[16px] font-medium text-gray-900 group-hover:text-orange-500 transition-colors">
                    {item.question}
                  </h3>
                  <span className="text-orange-500 flex-shrink-0 ml-4">
                    <IoChevronDownOutline 
                      className={`w-6 h-6 transition-transform duration-300 ${
                        activeQuestions[item.id] ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                {activeQuestions[item.id] && (
                  <div className="px-8 pb-6 text-gray-600 animate-slideDown">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Questions;


