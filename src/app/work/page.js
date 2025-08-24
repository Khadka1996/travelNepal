'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiExternalLink, FiGithub, FiX, FiSearch } from 'react-icons/fi';
import Image from 'next/image';
import InfiniteScroll from 'react-infinite-scroll-component';
import Fuse from 'fuse.js';
import { useDebounce } from 'use-debounce';
import NavBar from '../components/Header';
import Footer from '../components/Footer';
import work from './work.json'; // Import work.json
import WhatsAppButton from '../components/WhatsAppButton';

// Skeleton Card Component
const SkeletonCard = () => (
  <div className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#333333] animate-pulse">
    <div className="relative h-60 bg-[#2a2a2a]"></div>
    <div className="p-6">
      <div className="h-6 bg-[#2a2a2a] rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-[#2a2a2a] rounded w-full mb-4"></div>
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="h-6 bg-[#2a2a2a] rounded-full w-16"></div>
        <div className="h-6 bg-[#2a2a2a] rounded-full w-16"></div>
      </div>
      <div className="flex gap-3">
        <div className="h-10 bg-[#2a2a2a] rounded-lg w-24"></div>
        <div className="h-10 bg-[#2a2a2a] rounded-lg w-24"></div>
      </div>
    </div>
  </div>
);

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery] = useDebounce(searchQuery, 300);
  const [selectedProject, setSelectedProject] = useState(null);
  const [displayedProjects, setDisplayedProjects] = useState([]);
  const [page, setPage] = useState(1);
  const projectsPerPage = 9;
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'fullstack', label: 'Full-Stack Development' },
  ];

  // Initialize Fuse.js for fuzzy search
  const fuse = new Fuse(work, {
    keys: [
      { name: 'title', weight: 0.5 },
      { name: 'description', weight: 0.3 },
      { name: 'tags', weight: 0.2 },
    ],
    threshold: 0.3, // Adjust for typo tolerance
    includeScore: true,
  });

  // Filter and search projects
  const applyFilters = () => {
    setIsSearching(true);
    setIsLoading(true);

    // Filter by category
    let filtered = activeFilter === 'all' ? work : work.filter(project => project.category === activeFilter);

    // Apply fuzzy search if query exists
    if (debouncedSearchQuery) {
      const searchResults = fuse.search(debouncedSearchQuery);
      filtered = searchResults.map(result => result.item);
    }

    setDisplayedProjects(filtered.slice(0, projectsPerPage));
    setPage(1);
    setHasMore(filtered.length > projectsPerPage);
    setIsLoading(false);
    setIsSearching(false);
  };

  // Handle search on icon click or Enter key
  const handleSearch = (e) => {
    if (e && e.key && e.key !== 'Enter') return;
    applyFilters();
  };

  // Clear search input
  const clearSearch = () => {
    setSearchQuery('');
    applyFilters();
  };

  // Update filters and search
  useEffect(() => {
    applyFilters();
  }, [activeFilter, debouncedSearchQuery]);

  // Load more projects
  const loadMore = () => {
    setIsLoading(true);
    let filtered = activeFilter === 'all' ? work : work.filter(project => project.category === activeFilter);

    if (debouncedSearchQuery) {
      const searchResults = fuse.search(debouncedSearchQuery);
      filtered = searchResults.map(result => result.item);
    }

    const nextPage = page + 1;
    const startIndex = page * projectsPerPage;
    const endIndex = startIndex + projectsPerPage;
    const newProjects = filtered.slice(startIndex, endIndex);

    setDisplayedProjects(prev => [...prev, ...newProjects]);
    setPage(nextPage);
    setHasMore(endIndex < filtered.length);
    setIsLoading(false);
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="bg-[#0a0a0a] text-white">
      <NavBar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-6 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0a0a0a] to-[#111111]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-[#169F7B]">Work</span></h1>
            <div className="w-20 h-1 bg-[#169F7B] mx-auto my-6 rounded-full"></div>
            <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
              A showcase of my professional projects and creative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          {/* Search Field */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full pl-4 pr-10 py-2.5 rounded-full bg-[#1a1a1a] text-white border border-[#333333] focus:outline-none focus:border-[#169F7B] transition-colors duration-200 text-sm md:text-base"
                aria-label="Search projects by title, description, or tags"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#138F6D] transition-colors duration-200"
                  aria-label="Clear search"
                >
                  <FiX size={20} />
                </button>
              )}
              <button
                onClick={handleSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#138F6D] transition-colors duration-200"
                aria-label="Search"
              >
                <FiSearch size={20} />
              </button>
            </div>
            {isSearching && (
              <p className="text-center text-gray-400 text-sm mt-2">Searching...</p>
            )}
          </motion.div>

          {/* Filter Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center px-4 md:px-6 py-2 rounded-full font-medium text-sm md:text-base transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-[#169F7B] text-white'
                    : 'bg-[#1a1a1a] text-gray-400 hover:bg-[#222222]'
                }`}
              >
                {filter.id !== 'all' && <FiFilter className="mr-2" />}
                {filter.label}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid with Infinite Scroll */}
          <InfiniteScroll
            dataLength={displayedProjects.length}
            next={loadMore}
            hasMore={hasMore}
            loader={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {Array.from({ length: projectsPerPage }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            }
            endMessage={<p className="text-center text-gray-400 my-8 text-sm md:text-base">No more projects to load.</p>}
          >
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {isLoading ? (
                Array.from({ length: projectsPerPage }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))
              ) : displayedProjects.length === 0 ? (
                <p className="col-span-full text-center text-gray-400 text-sm md:text-base">No projects found.</p>
              ) : (
                displayedProjects.map(project => (
                  <motion.div
                    key={project.id}
                    whileHover={{ y: -8 }}
                    className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#333333] hover:border-[#169F7B] transition-all duration-200 group"
                    layout
                  >
                    <div 
                      className="relative h-48 md:h-60 overflow-hidden cursor-pointer"
                      onClick={() => openProjectModal(project)}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <button className="px-4 md:px-6 py-2 md:py-3 bg-[#169F7B] rounded-full font-medium text-sm md:text-base hover:bg-[#138F6D] transition-colors duration-200">
                          View Details
                        </button>
                      </div>
                    </div>
                    <div className="p-4 md:p-6">
                      <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-[#169F7B] transition-colors duration-200 line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mb-4 text-sm md:text-base line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="px-2 md:px-3 py-1 bg-[#333333] text-xs md:text-sm rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2 md:gap-3">
                        {project.demoLink && (
                          <a 
                            href={project.demoLink} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-[#333333] rounded-lg hover:bg-[#169F7B] text-xs md:text-sm transition-colors duration-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <FiExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.codeLink && (
                          <a 
                            href={project.codeLink} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-[#333333] rounded-lg hover:bg-[#169F7B] text-xs md:text-sm transition-colors duration-200"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <FiGithub size={14} />
                            <span>View Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          </InfiniteScroll>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeProjectModal}
        >
          <div 
            className="bg-[#1a1a1a] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#333333] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeProjectModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#333333] hover:bg-[#169F7B] transition-colors duration-200 z-10"
              aria-label="Close modal"
            >
              <FiX className="h-5 w-5 md:h-6 md:w-6" />
            </button>
            
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="relative h-64 md:h-full min-h-[250px]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
                />
              </div>
              
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#169F7B]">{selectedProject.title}</h2>
                <p className="text-gray-300 mb-6 text-sm md:text-base">{selectedProject.description}</p>
                
                <div className="mb-6">
                  <h3 className="text-lg md:text-xl font-semibold mb-3">Project Features</h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-sm md:text-base">
                        <span className="text-[#169F7B] mr-2">✔</span>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-lg md:text-xl font-semibold mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-2 md:px-3 py-1 bg-[#333333] rounded-full text-xs md:text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 md:gap-4">
                  {selectedProject.demoLink && (
                    <a 
                      href={selectedProject.demoLink} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-[#169F7B] rounded-lg hover:bg-[#138F6D] text-sm md:text-base transition-colors duration-200 font-medium"
                    >
                      <FiExternalLink size={16} />
                      <span>View Live Demo</span>
                    </a>
                  )}
                  {selectedProject.codeLink && (
                    <a 
                      href={selectedProject.codeLink} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-[#333333] rounded-lg hover:bg-[#169F7B] text-sm md:text-base transition-colors duration-200 font-medium"
                    >
                      <FiGithub size={16} />
                      <span>View Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#111111] to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[#1a1a1a] rounded-xl p-8 md:p-12 border border-[#333333]"
          >
            <h2 className="text-2xl md:text-4xl font-bold mb-6">Have a project in mind?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-sm md:text-base">
              Let's collaborate to create something amazing. I'm available for freelance work and new opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              <a 
                href="/contact" 
                className="px-6 md:px-8 py-3 md:py-4 bg-[#169F7B] text-white rounded-full font-medium text-sm md:text-base hover:bg-[#138F6D] transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Contact Me
              </a>
              <a 
                href="/services" 
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-[#169F7B] text-[#169F7B] rounded-full font-medium text-sm md:text-base hover:bg-[#169F7B]/10 transition-all duration-200"
              >
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
       <WhatsAppButton/>
      <Footer />
    </div>
  );
};

export default WorkPage;