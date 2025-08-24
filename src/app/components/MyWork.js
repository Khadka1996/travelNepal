'use client';
import React from 'react';
import { FiCalendar, FiClock, FiArrowRight } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';

const TravelGuide = () => {
  const articles = [
    {
      id: 1,
      title: "Ultimate Packing List for Trekking in Nepal",
      excerpt: "Everything you need for a comfortable and safe Himalayan adventure",
      category: "Trekking Tips",
      date: "May 15, 2023",
      readTime: "8 min read",
      image: "/packing-guide.jpg"
    },
    {
      id: 2,
      title: "Nepali Food Guide: 10 Must-Try Dishes",
      excerpt: "From momos to dal bhat - explore Nepal's delicious cuisine",
      category: "Food & Culture",
      date: "April 2, 2023",
      readTime: "6 min read",
      image: "/nepali-food.jpg"
    },
    {
      id: 3,
      title: "Best Time to Visit Nepal: Season Guide",
      excerpt: "When to go for trekking, wildlife viewing, and cultural festivals",
      category: "Travel Planning",
      date: "March 10, 2023",
      readTime: "10 min read",
      image: "/nepal-seasons.jpg"
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-[#00246B] mb-2">Nepal Travel Guides</h2>
            <p className="text-gray-600">Expert advice to help plan your perfect trip</p>
          </div>
          <Link 
            href="/blog" 
            className="text-[#8AB5F9] hover:text-[#4A90E2] font-medium flex items-center"
          >
            View all articles <FiArrowRight className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 bg-[#00246B]/80 text-white px-3 py-1 text-sm">
                  {article.category}
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <div className="flex items-center mr-4">
                  <FiCalendar className="mr-1 text-[#8AB5F9]" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center">
                  <FiClock className="mr-1 text-[#8AB5F9]" />
                  <span>{article.readTime}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#00246B] mb-2 group-hover:text-[#4A90E2] transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-600 mb-4">{article.excerpt}</p>
              <Link 
                href={`/blog/${article.id}`}
                className="text-[#8AB5F9] hover:text-[#4A90E2] font-medium flex items-center"
              >
                Read more <FiArrowRight className="ml-2" />
              </Link>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-[#00246B] to-[#4A90E2] rounded-xl p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Get Nepal Travel Tips</h3>
            <p className="mb-6">Subscribe to our newsletter for exclusive content and trip planning advice</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow px-4 py-3 rounded-lg text-[#00246B] focus:outline-none"
              />
              <button className="bg-white text-[#00246B] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelGuide;