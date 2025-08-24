'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { FiMenu, FiX, FiChevronDown, FiChevronUp, FiMap, FiCompass, FiGlobe, FiCamera, FiTrello, FiBook, FiAward, FiHelpCircle } from 'react-icons/fi';
import Link from 'next/link';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (isOpen) setOpenDropdown(null);
  };

  const handleDropdownHover = (index) => {
    clearTimeout(hoverTimeout);
    setOpenDropdown(index);
  };

  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
    setHoverTimeout(timeout);
  };

  const navItems = [
    { label: 'Home', href: '/' },
    { 
      label: 'Destinations', 
      href: '/destinations',
      dropdown: [
        { label: 'Kathmandu Valley', href: '/destinations/kathmandu', icon: <FiMap className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Pokhara', href: '/destinations/pokhara', icon: <FiCompass className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Everest Region', href: '/destinations/everest', icon: <FiGlobe className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Annapurna Circuit', href: '/destinations/annapurna', icon: <FiCamera className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Chitwan National Park', href: '/destinations/chitwan', icon: <FiTrello className="w-5 h-5 text-[#00246B]" /> },
      ]
    },
    { 
      label: 'Tours', 
      href: '/tours',
      dropdown: [
        { label: 'Cultural Tours', href: '/tours/cultural', icon: <FiBook className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Trekking Adventures', href: '/tours/trekking', icon: <FiCompass className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Wildlife Safaris', href: '/tours/wildlife', icon: <FiTrello className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Pilgrimage Tours', href: '/tours/pilgrimage', icon: <FiAward className="w-5 h-5 text-[#00246B]" /> },
        { label: 'Adventure Sports', href: '/tours/adventure', icon: <FiHelpCircle className="w-5 h-5 text-[#00246B]" /> },
      ]
    },
    { label: 'About Nepal', href: '/about-nepal' },
    { label: 'Travel Guide', href: '/travel-guide' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#00246B] shadow-lg' : 'bg-[#00246B]/90 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo/Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center group">
              <span className="text-2xl font-bold text-white group-hover:text-[#8AB5F9] transition-colors duration-300">
                Nepal<span className="text-[#8AB5F9]">Travels</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <div 
                key={index} 
                className="relative group"
                onMouseEnter={() => item.dropdown && handleDropdownHover(index)}
                onMouseLeave={handleDropdownLeave}
              >
                {item.dropdown ? (
                  <>
                    <button
                      className={`px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300 flex items-center ${
                        pathname.startsWith(item.href)
                          ? 'text-[#C9DCFC]'
                          : 'text-white hover:text-[#C9DCFC]'
                      }`}
                    >
                      {item.label}
                      <FiChevronDown className={`ml-1 transition-transform duration-200 ${openDropdown === index ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {(openDropdown === index) && (
                      <div 
                        className="absolute left-0 mt-2 w-56 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50 animate-fade-in"
                        onMouseEnter={() => handleDropdownHover(index)}
                        onMouseLeave={handleDropdownLeave}
                      >
                        <div className="py-1">
                          {item.dropdown.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              className="flex items-center px-4 py-3 text-sm text-[#00246B] hover:bg-[#C9DCFC] transition-colors duration-200"
                            >
                              <span className="mr-3">{subItem.icon}</span>
                              <span>{subItem.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300 ${
                      pathname === item.href
                        ? 'text-[#C9DCFC]'
                        : 'text-white hover:text-[#C9DCFC]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Book Now Button */}
            <button
              onClick={() => router.push('/book-now')}
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-[#8AB5F9] to-[#4A90E2] text-[#00246B] rounded-full font-bold text-lg hover:from-[#4A90E2] hover:to-[#8AB5F9] transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-[#8AB5F9] focus:outline-none transition-colors duration-300"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
              {isOpen ? (
                <FiX className="h-8 w-8" />
              ) : (
                <FiMenu className="h-8 w-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#00246B] shadow-xl animate-slide-down">
          <div className="px-2 pt-2 pb-6 space-y-1">
            {navItems.map((item, index) => (
              <div key={index}>
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                      className={`flex items-center justify-between w-full px-4 py-3 text-lg font-medium rounded-md transition-colors duration-300 ${
                        pathname.startsWith(item.href)
                          ? 'text-[#C9DCFC]'
                          : 'text-white hover:text-[#C9DCFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <FiChevronDown className={`ml-1 transition-transform duration-200 ${openDropdown === index ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Mobile Dropdown Menu */}
                    {openDropdown === index && (
                      <div className="pl-6 mt-1 space-y-1">
                        {item.dropdown.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="flex items-center px-4 py-3 text-base rounded-md text-[#C9DCFC] hover:bg-[#8AB5F9]/20 transition-colors duration-200"
                            onClick={() => {
                              setIsOpen(false);
                              setOpenDropdown(null);
                            }}
                          >
                            <span className="mr-3">{subItem.icon}</span>
                            <span>{subItem.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block px-4 py-3 text-lg font-medium rounded-md transition-colors duration-300 ${
                      pathname === item.href
                        ? 'text-[#C9DCFC]'
                        : 'text-white hover:text-[#C9DCFC]'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile Book Now Button */}
            <div className="px-4 pt-4">
              <button
                onClick={() => {
                  router.push('/book-now');
                  setIsOpen(false);
                }}
                className="w-full px-6 py-3 bg-gradient-to-r from-[#8AB5F9] to-[#4A90E2] text-[#00246B] rounded-full font-bold text-lg hover:from-[#4A90E2] hover:to-[#8AB5F9] transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animation styles */}
      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </nav>
  );
};

export default NavBar;