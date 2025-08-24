'use client';
import React from 'react';
import { FiHome, FiCoffee, FiMusic, FiAward, FiCalendar, FiMapPin,FiStar,FiChevronRight } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';

const Cultural = () => {
  const culturalExperiences = [
    {
      id: 1,
      title: "Kathmandu Heritage Walk",
      description: "Explore ancient temples and palaces in the Kathmandu Valley",
      duration: "Full Day",
      location: "Kathmandu, Patan, Bhaktapur",
      price: "$65",
      image: "/kathmandu-heritage.jpg",
      highlights: [
        "Visit UNESCO World Heritage Sites",
        "Learn about Newari architecture",
        "Traditional Nepali lunch included"
      ],
      rating: 4.8
    },
    {
      id: 2,
      title: "Traditional Cooking Class",
      description: "Learn to cook authentic Nepali dishes with local families",
      duration: "Half Day",
      location: "Pokhara",
      price: "$45",
      image: "/cooking-class.jpg",
      highlights: [
        "Visit local market for ingredients",
        "Learn momo and dal bhat preparation",
        "Eat what you cook"
      ],
      rating: 4.9
    },
    {
      id: 3,
      title: "Tibetan Culture Experience",
      description: "Immerse in Tibetan Buddhist culture in the Himalayas",
      duration: "2 Days",
      location: "Boudhanath, Kopan",
      price: "$120",
      image: "/tibetan-culture.jpg",
      highlights: [
        "Monastery visits and meditation",
        "Butter lamp making workshop",
        "Stay with local Tibetan family"
      ],
      rating: 4.7
    },
    {
      id: 4,
      title: "Festival Participation",
      description: "Join vibrant Nepali festivals with local guidance",
      duration: "Varies",
      location: "Throughout Nepal",
      price: "$75",
      image: "/festival.jpg",
      highlights: [
        "Dashain or Tihar festival options",
        "Learn festival rituals and meanings",
        "Traditional costume experience"
      ],
      rating: 4.9
    }
  ];

  const culturalHighlights = [
    {
      icon: <FiHome className="w-6 h-6" />,
      title: "Homestays",
      description: "Live with local families in traditional homes"
    },
    {
      icon: <FiCoffee className="w-6 h-6" />,
      title: "Culinary Tours",
      description: "Taste authentic Newari and Himalayan cuisines"
    },
    {
      icon: <FiMusic className="w-6 h-6" />,
      title: "Folk Performances",
      description: "Traditional dances and musical performances"
    },
    {
      icon: <FiAward className="w-6 h-6" />,
      title: "Workshops",
      description: "Thangka painting, pottery, and handicraft lessons"
    }
  ];

  return (
    <div className="bg-[#F5F7FA] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#00246B] mb-4">Cultural Experiences in Nepal</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover Nepal's rich cultural heritage through authentic experiences that connect you with local traditions, festivals, and ways of life.
          </p>
        </div>

        {/* Featured Cultural Experiences */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-[#00246B]">Featured Cultural Tours</h3>
            <Link href="/cultural-tours" className="text-[#8AB5F9] hover:text-[#4A90E2] font-medium flex items-center">
              View all experiences <FiChevronRight className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {culturalExperiences.map((experience) => (
              <div key={experience.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative h-48">
                  <Image
                    src={experience.image}
                    alt={experience.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 rounded-full px-2 py-1 flex items-center text-sm font-bold text-[#00246B]">
                    <FiStar className="text-yellow-500 mr-1" />
                    {experience.rating}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-[#00246B] mb-2">{experience.title}</h3>
                  <p className="text-gray-600 mb-3">{experience.description}</p>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <FiMapPin className="mr-2 text-[#8AB5F9]" />
                    <span>{experience.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <FiCalendar className="mr-2 text-[#8AB5F9]" />
                    <span>{experience.duration}</span>
                  </div>

                  <ul className="mb-4 space-y-1">
                    {experience.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start text-sm">
                        <span className="text-[#8AB5F9] mr-2">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-[#00246B]">{experience.price}</span>
                    <Link 
                      href={`/cultural-experiences/${experience.id}`}
                      className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cultural Highlights */}
        <div className="mb-12 bg-gradient-to-br from-[#C9DCFC] to-[#8AB5F9]/30 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#00246B] mb-6 text-center">Cultural Highlights of Nepal</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {culturalHighlights.map((highlight, index) => (
              <div key={index} className="bg-white/80 rounded-lg p-6 text-center hover:bg-white transition-colors duration-300">
                <div className="bg-[#00246B] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {highlight.icon}
                </div>
                <h4 className="text-lg font-bold text-[#00246B] mb-2">{highlight.title}</h4>
                <p className="text-gray-700">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Festival Calendar */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-12">
          <h3 className="text-2xl font-bold text-[#00246B] mb-6">Nepali Festival Calendar</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-[#8AB5F9]/20">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#00246B] uppercase tracking-wider">Festival</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#00246B] uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#00246B] uppercase tracking-wider">Significance</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#00246B] uppercase tracking-wider">Location</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  {
                    name: "Dashain",
                    date: "October",
                    significance: "Victory of good over evil",
                    location: "Nationwide"
                  },
                  {
                    name: "Tihar",
                    date: "November",
                    significance: "Festival of lights",
                    location: "Nationwide"
                  },
                  {
                    name: "Holi",
                    date: "March",
                    significance: "Festival of colors",
                    location: "Nationwide"
                  },
                  {
                    name: "Buddha Jayanti",
                    date: "May",
                    significance: "Birth of Buddha",
                    location: "Lumbini, Kathmandu"
                  },
                  {
                    name: "Indra Jatra",
                    date: "September",
                    significance: "Harvest festival",
                    location: "Kathmandu"
                  }
                ].map((festival, index) => (
                  <tr key={index} className="hover:bg-[#C9DCFC]/10">
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-[#00246B]">{festival.name}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{festival.date}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{festival.significance}</td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">{festival.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cultural Immersion Section */}
        <div className="bg-[#00246B] rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
              <h3 className="text-2xl font-bold mb-4">Deep Cultural Immersion Programs</h3>
              <p className="mb-4">
                Our 7-14 day immersion programs take you beyond tourism to truly experience Nepali life. Live in communities, learn traditions firsthand, and form lasting connections.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center">
                  <span className="bg-[#8AB5F9] rounded-full w-4 h-4 mr-2"></span>
                  <span>Village homestays in remote regions</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-[#8AB5F9] rounded-full w-4 h-4 mr-2"></span>
                  <span>Language and cultural lessons</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-[#8AB5F9] rounded-full w-4 h-4 mr-2"></span>
                  <span>Traditional craft apprenticeships</span>
                </li>
              </ul>
              <button className="bg-white text-[#00246B] px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-200">
                Explore Programs
              </button>
            </div>
            <div className="md:w-1/2">
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <Image
                  src="/cultural-immersion.jpg"
                  alt="Cultural Immersion"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cultural;