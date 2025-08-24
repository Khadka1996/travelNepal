'use client';
import React, { useState } from 'react';
import { FiSearch, FiMapPin, FiCalendar, FiUsers, FiStar, FiHeart } from 'react-icons/fi';
import Image from 'next/image';

const Body = () => {
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  // Sample properties data
  const properties = [
    {
      id: 1,
      name: 'Yak & Yeti Hotel',
      location: 'Kathmandu',
      price: '$120',
      rating: 4.8,
      image: '/hotel1.jpg',
      type: 'Luxury Hotel',
      deals: ['Free cancellation', 'Breakfast included']
    },
    {
      id: 2,
      name: 'Temple Tree Resort',
      location: 'Pokhara',
      price: '$95',
      rating: 4.6,
      image: '/hotel2.jpg',
      type: 'Boutique Resort',
      deals: ['Pay at property', 'Swimming pool']
    },
    {
      id: 3,
      name: 'Himalayan Eco Lodge',
      location: 'Nagarkot',
      price: '$65',
      rating: 4.4,
      image: '/hotel3.jpg',
      type: 'Mountain View',
      deals: ['Free WiFi', 'Great views']
    },
    {
      id: 4,
      name: 'Chitwan Jungle Lodge',
      location: 'Chitwan',
      price: '$85',
      rating: 4.5,
      image: '/hotel4.jpg',
      type: 'Wildlife Resort',
      deals: ['Safari package', 'All meals included']
    },
  ];

  const popularDestinations = [
    { name: 'Kathmandu', image: '/kathmandu.jpg' },
    { name: 'Pokhara', image: '/pokhara.jpg' },
    { name: 'Chitwan', image: '/chitwan.jpg' },
    { name: 'Lumbini', image: '/lumbini.jpg' },
    { name: 'Everest Base Camp', image: '/everest.jpg' },
    { name: 'Annapurna Circuit', image: '/annapurna.jpg' },
  ];

  return (
    <div className="bg-[#F5F7FA] min-h-screen pt-24 pb-12">
      {/* Hero Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-[#00246B] mb-6">Find your perfect stay in Nepal</h1>
          
          {/* Search Form */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Destination */}
            <div className="relative">
              <label className="block text-sm font-medium text-[#00246B] mb-1">Destination</label>
              <div className="relative">
                <FiMapPin className="absolute left-3 top-3 text-[#8AB5F9]" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  className="w-full pl-10 pr-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
            </div>

            {/* Check-in */}
            <div>
              <label className="block text-sm font-medium text-[#00246B] mb-1">Check-in</label>
              <div className="relative">
                <FiCalendar className="absolute left-3 top-3 text-[#8AB5F9]" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
            </div>

            {/* Check-out */}
            <div>
              <label className="block text-sm font-medium text-[#00246B] mb-1">Check-out</label>
              <div className="relative">
                <FiCalendar className="absolute left-3 top-3 text-[#8AB5F9]" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-medium text-[#00246B] mb-1">Guests</label>
              <div className="relative">
                <FiUsers className="absolute left-3 top-3 text-[#8AB5F9]" />
                <select
                  className="w-full pl-10 pr-4 py-2 border border-[#C9DCFC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8AB5F9]"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>{num} {num === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button className="mt-6 bg-gradient-to-r from-[#8AB5F9] to-[#4A90E2] text-white px-6 py-3 rounded-lg font-bold hover:from-[#4A90E2] hover:to-[#8AB5F9] transition-all duration-300 flex items-center">
            <FiSearch className="mr-2" />
            Search
          </button>
        </div>

        {/* Popular Destinations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#00246B] mb-6">Popular destinations in Nepal</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularDestinations.map((destination, index) => (
              <div key={index} className="relative group cursor-pointer">
                <div className="aspect-w-1 aspect-h-1 rounded-xl overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    width={300}
                    height={200}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl"></div>
                <h3 className="absolute bottom-3 left-3 text-white font-bold">{destination.name}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Property Listings */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-[#00246B]">Recommended properties</h2>
            <button className="text-[#00246B] hover:text-[#8AB5F9] font-medium">View all</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <Image
                    src={property.image}
                    alt={property.name}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors duration-200">
                    <FiHeart className="text-[#00246B]" />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-[#00246B]/90 text-white px-2 py-1 rounded text-xs font-medium">
                    {property.type}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-[#00246B]">{property.name}</h3>
                    <div className="flex items-center bg-[#8AB5F9]/20 px-2 py-1 rounded">
                      <FiStar className="text-yellow-500 mr-1" />
                      <span className="text-sm font-bold text-[#00246B]">{property.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-2 flex items-center">
                    <FiMapPin className="mr-1 text-[#8AB5F9]" size={14} />
                    {property.location}
                  </p>

                  <div className="mb-3">
                    {property.deals.map((deal, index) => (
                      <span key={index} className="inline-block bg-[#C9DCFC] text-[#00246B] text-xs px-2 py-1 rounded mr-1 mb-1">
                        {deal}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500 text-sm">Starting from</p>
                      <p className="text-xl font-bold text-[#00246B]">{property.price}</p>
                      <p className="text-gray-500 text-xs">per night</p>
                    </div>
                    <button className="bg-[#8AB5F9] hover:bg-[#4A90E2] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
                      View Deal
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deals & Discounts */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-[#00246B] mb-6">Special deals & discounts</h2>
          <div className="bg-gradient-to-r from-[#00246B] to-[#4A90E2] rounded-xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-6 md:mb-0">
                <h3 className="text-2xl font-bold mb-2">Save up to 30% on trekking packages</h3>
                <p className="mb-4">Book your Annapurna or Everest trek before September 30 and get exclusive discounts!</p>
                <button className="bg-white text-[#00246B] px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-200">
                  Explore Treks
                </button>
              </div>
              <div className="md:w-1/2 flex justify-center">
                <div className="relative w-64 h-64">
                  <Image
                    src="/trekking-deal.jpg"
                    alt="Trekking Deal"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;