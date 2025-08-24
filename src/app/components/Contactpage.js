'use client';
import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import Image from 'next/image';

const Contact = () => {
  return (
    <div className="bg-[#F5F7FA] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[#00246B] mb-4">Contact NepalTravels</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions about your trip to Nepal? Our team is here to help you plan your perfect adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-[#00246B] mb-6">Get in Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-[#C9DCFC] p-3 rounded-full mr-4">
                  <FiMail className="text-[#00246B] w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#00246B]">Email Us</h3>
                  <p className="text-gray-600">info@nepaltravels.com</p>
                  <p className="text-gray-600">bookings@nepaltravels.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-[#C9DCFC] p-3 rounded-full mr-4">
                  <FiPhone className="text-[#00246B] w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#00246B]">Call Us</h3>
                  <p className="text-gray-600">+977-1-4412345 (Nepal)</p>
                  <p className="text-gray-600">+1-800-555-1234 (USA)</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-[#C9DCFC] p-3 rounded-full mr-4">
                  <FiMapPin className="text-[#00246B] w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#00246B]">Visit Us</h3>
                  <p className="text-gray-600">NepalTravels Pvt. Ltd.</p>
                  <p className="text-gray-600">Thamel, Kathmandu 44600</p>
                  <p className="text-gray-600">Nepal</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h3 className="font-bold text-[#00246B] mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white p-3 rounded-full transition-colors">
                  <FaFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white p-3 rounded-full transition-colors">
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white p-3 rounded-full transition-colors">
                  <FaTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white p-3 rounded-full transition-colors">
                  <FaYoutube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Office Map */}
            <div className="mt-8 rounded-xl overflow-hidden h-48 relative">
              <Image
                src="/office-map.jpg"
                alt="NepalTravels Office Location"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-2xl font-bold text-[#00246B] mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#00246B] mb-1">Full Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#00246B] mb-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#00246B] mb-1">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  placeholder="+1 (123) 456-7890"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#00246B] mb-1">Subject</label>
                <select
                  id="subject"
                  className="w-full px-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                >
                  <option value="">Select a subject</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="trek">Trek Information</option>
                  <option value="custom">Custom Trip Request</option>
                  <option value="other">Other Questions</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#00246B] mb-1">Your Message</label>
                <textarea
                  id="message"
                  rows="4"
                  className="w-full px-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  placeholder="Tell us about your travel plans..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-[#8AB5F9] to-[#4A90E2] text-white px-6 py-3 rounded-lg font-bold hover:from-[#4A90E2] hover:to-[#8AB5F9] transition-all duration-300 flex items-center"
              >
                <FiSend className="mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;