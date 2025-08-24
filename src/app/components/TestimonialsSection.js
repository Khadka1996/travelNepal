'use client';
import React from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Australia",
      avatar: "/avatar1.jpg",
      rating: 5,
      review: "The Everest Base Camp trek organized by NepalTravels exceeded all expectations. Our guide was incredibly knowledgeable and made us feel safe throughout the journey. The porters were so kind and the teahouses were better than we imagined!",
      trip: "Everest Base Camp Trek - April 2023"
    },
    {
      id: 2,
      name: "Raj Patel",
      location: "India",
      avatar: "/avatar2.jpg",
      rating: 4,
      review: "Wonderful cultural experience in Kathmandu and Pokhara. The cooking class was a highlight - we learned to make momos and dal bhat from a local family. The heritage walks were eye-opening. Only wish we had more time!",
      trip: "Cultural Tour - November 2022"
    },
    {
      id: 3,
      name: "Emma & David Wilson",
      location: "United Kingdom",
      avatar: "/avatar3.jpg",
      rating: 5,
      review: "Our Annapurna Circuit trek was life-changing. The landscapes were breathtaking and the team at NepalTravels took care of every detail. Special thanks to our guide who shared so much about local culture and traditions along the way.",
      trip: "Annapurna Circuit - October 2023"
    },
    {
      id: 4,
      name: "Carlos Mendez",
      location: "Spain",
      avatar: "/avatar4.jpg",
      rating: 5,
      review: "The jungle safari in Chitwan was incredible - we saw rhinos and crocodiles! Then the paragliding in Pokhara was the perfect adrenaline rush. NepalTravels arranged everything seamlessly. Will recommend to all my friends!",
      trip: "Adventure Package - March 2023"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="bg-[#F5F7FA] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#00246B] mb-4">Traveler Stories</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from travelers who've experienced Nepal with us
          </p>
        </div>

        <div className="relative bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          {/* Testimonial Content */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <FiStar 
                  key={i} 
                  className={`w-5 h-5 ${i < testimonials[currentTestimonial].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <p className="text-lg italic text-gray-700 mb-6">
              {testimonials[currentTestimonial].review}
            </p>
            <p className="text-sm text-gray-500">
              {testimonials[currentTestimonial].trip}
            </p>
          </div>

          {/* Reviewer Info */}
          <div className="flex flex-col items-center">
            <div className="relative w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-[#8AB5F9]">
              <Image
                src={testimonials[currentTestimonial].avatar}
                alt={testimonials[currentTestimonial].name}
                fill
                className="object-cover"
              />
            </div>
            <h4 className="font-bold text-[#00246B]">
              {testimonials[currentTestimonial].name}
            </h4>
            <p className="text-sm text-gray-600">
              {testimonials[currentTestimonial].location}
            </p>
          </div>

          {/* Navigation Arrows */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#8AB5F9] text-white p-2 rounded-full hover:bg-[#4A90E2] transition-colors"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#8AB5F9] text-white p-2 rounded-full hover:bg-[#4A90E2] transition-colors"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full ${currentTestimonial === index ? 'bg-[#00246B]' : 'bg-[#C9DCFC]'}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {[
            { value: "10,000+", label: "Happy Travelers" },
            { value: "98%", label: "Positive Reviews" },
            { value: "15+", label: "Years Experience" },
            { value: "50+", label: "Expert Guides" }
          ].map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
              <p className="text-3xl font-bold text-[#00246B] mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;