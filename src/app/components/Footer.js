import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiChevronRight } from 'react-icons/fi';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#00246B] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4">NepalTravels</h3>
            <p className="text-sm text-[#C9DCFC] mb-4">
              Your trusted partner for authentic Nepalese travel experiences since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[#C9DCFC] hover:text-white">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#C9DCFC] hover:text-white">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#C9DCFC] hover:text-white">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#C9DCFC] hover:text-white">
                <FiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[#C9DCFC]">
              <li>
                <Link href="/" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/treks" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Trekking Packages
                </Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Cultural Tours
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-bold mb-4">Destinations</h4>
            <ul className="space-y-2 text-sm text-[#C9DCFC]">
              <li>
                <Link href="/destinations/kathmandu" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Kathmandu Valley
                </Link>
              </li>
              <li>
                <Link href="/destinations/pokhara" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Pokhara
                </Link>
              </li>
              <li>
                <Link href="/destinations/everest" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Everest Region
                </Link>
              </li>
              <li>
                <Link href="/destinations/annapurna" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Annapurna Region
                </Link>
              </li>
              <li>
                <Link href="/destinations/chitwan" className="hover:text-white flex items-center">
                  <FiChevronRight className="mr-1 w-3 h-3" />
                  Chitwan National Park
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-[#C9DCFC] mb-4">
              Subscribe for travel tips and special offers
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 text-sm text-[#00246B] rounded-l-lg focus:outline-none flex-grow"
              />
              <button
                type="submit"
                className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-[#00246B] px-4 py-2 rounded-r-lg text-sm font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#8AB5F9]/20 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-[#C9DCFC] mb-4 md:mb-0">
            © {new Date().getFullYear()} NepalTravels. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-[#C9DCFC]">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
       <div className="mt-4 text-center">
            <p className="text-gray-100 text-xs">
              Made with ❤️ by{" "}
              <span className="text-[#1DCD9F] font-semibold tracking-wide hover:text-[#169976] transition-colors">
                MNZ
              </span>
            </p>
          </div>
    </footer>
  );
};

export default Footer;