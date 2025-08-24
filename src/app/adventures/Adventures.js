'use client';
import React from 'react';
import { FiMap, FiCompass,FiAward, FiTrendingUp, FiStar, FiChevronRight, FiMapPin, FiCalendar, FiUsers } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';

const Adventures = () => {
  const featuredTreks = [
    {
      id: 1,
      title: "Everest Base Camp Trek",
      duration: "14 Days",
      difficulty: "Moderate to Challenging",
      season: "Mar-May, Sep-Nov",
      altitude: "5,364m",
      price: "$1,200",
      image: "/everest-trek.jpg",
      highlights: [
        "Kalapatthar sunrise view",
        "Explore Namche Bazaar",
        "Visit Tengboche Monastery"
      ],
      rating: 4.9
    },
    {
      id: 2,
      title: "Annapurna Circuit",
      duration: "18 Days",
      difficulty: "Moderate",
      season: "Mar-May, Sep-Nov",
      altitude: "5,416m",
      price: "$950",
      image: "/annapurna-circuit.jpg",
      highlights: [
        "Thorong La Pass crossing",
        "Muktinath pilgrimage site",
        "Diverse landscapes"
      ],
      rating: 4.7
    },
    {
      id: 3,
      title: "Langtang Valley Trek",
      duration: "10 Days",
      difficulty: "Easy to Moderate",
      season: "Mar-May, Sep-Nov",
      altitude: "3,870m",
      price: "$650",
      image: "/langtang-valley.jpg",
      highlights: [
        "Close to Kathmandu",
        "Tamang culture experience",
        "Langtang National Park"
      ],
      rating: 4.5
    },
    {
      id: 4,
      title: "Manaslu Circuit",
      duration: "16 Days",
      difficulty: "Challenging",
      season: "Mar-May, Sep-Nov",
      altitude: "5,106m",
      price: "$1,100",
      image: "/manaslu-trek.jpg",
      highlights: [
        "Less crowded trail",
        "Larkya La Pass",
        "Tibetan influenced culture"
      ],
      rating: 4.8
    }
  ];

  const adventureActivities = [
    {
      id: 1,
      title: "White Water Rafting",
      location: "Trishuli River",
      duration: "1-3 Days",
      difficulty: "Moderate",
      price: "$80",
      image: "/rafting.jpg",
      rating: 4.6
    },
    {
      id: 2,
      title: "Paragliding",
      location: "Pokhara",
      duration: "1 Day",
      difficulty: "Easy",
      price: "$120",
      image: "/paragliding.jpg",
      rating: 4.8
    },
    {
      id: 3,
      title: "Jungle Safari",
      location: "Chitwan National Park",
      duration: "2-3 Days",
      difficulty: "Easy",
      price: "$150",
      image: "/jungle-safari.jpg",
      rating: 4.7
    },
    {
      id: 4,
      title: "Bungee Jumping",
      location: "The Last Resort",
      duration: "1 Day",
      difficulty: "Extreme",
      price: "$90",
      image: "/bungee.jpg",
      rating: 4.9
    }
  ];

  return (
    <div className="bg-[#F5F7FA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Treks Section */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-[#00246B]">Featured Treks in Nepal</h2>
            <Link href="/treks" className="text-[#8AB5F9] hover:text-[#4A90E2] font-medium flex items-center">
              View all treks <FiChevronRight className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTreks.map((trek) => (
              <div key={trek.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative h-48">
                  <Image
                    src={trek.image}
                    alt={trek.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center text-sm font-bold text-[#00246B]">
                    <FiStar className="text-yellow-500 mr-1" />
                    {trek.rating}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#00246B] mb-2">{trek.title}</h3>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <FiMap className="mr-2 text-[#8AB5F9]" />
                    <span>Max Altitude: {trek.altitude}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center text-sm">
                      <FiCalendar className="mr-2 text-[#8AB5F9]" />
                      <span>{trek.duration}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <FiTrendingUp className="mr-2 text-[#8AB5F9]" />
                      <span>{trek.difficulty}</span>
                    </div>
                  </div>

                  <ul className="mb-4 space-y-1">
                    {trek.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <span className="text-[#8AB5F9] mr-2">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-[#00246B]">{trek.price}</span>
                    <Link 
                      href={`/treks/${trek.id}`}
                      className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Adventure Activities Section */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-[#00246B]">Adventure Activities</h2>
            <Link href="/adventures" className="text-[#8AB5F9] hover:text-[#4A90E2] font-medium flex items-center">
              View all activities <FiChevronRight className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {adventureActivities.map((activity) => (
              <div key={activity.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative h-48">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center text-sm font-bold text-[#00246B]">
                    <FiStar className="text-yellow-500 mr-1" />
                    {activity.rating}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#00246B] mb-1">{activity.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 flex items-center">
                    <FiMapPin className="mr-2 text-[#8AB5F9]" />
                    {activity.location}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center text-sm">
                      <FiCalendar className="mr-2 text-[#8AB5F9]" />
                      <span>{activity.duration}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <FiTrendingUp className="mr-2 text-[#8AB5F9]" />
                      <span>{activity.difficulty}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-[#00246B]">{activity.price}</span>
                    <Link 
                      href={`/adventures/${activity.id}`}
                      className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-16 bg-gradient-to-r from-[#00246B] to-[#4A90E2] rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">Why Choose NepalTravels?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FiAward className="w-10 h-10" />,
                title: "Certified Guides",
                description: "Our guides are government licensed with extensive mountain experience"
              },
              {
                icon: <FiUsers className="w-10 h-10" />,
                title: "Small Groups",
                description: "Intimate group sizes for personalized attention and better experience"
              },
              {
                icon: <FiCompass className="w-10 h-10" />,
                title: "Sustainable Tourism",
                description: "We follow eco-friendly practices and support local communities"
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/90">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adventures;