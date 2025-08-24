// src/app/blog/page.js
import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaEye, FaHeart, FaArrowDown } from 'react-icons/fa';
import BlogSearch from './BlogSearch';
import BlogSkeleton from './BlogSkeleton';
import API_URL from '../config'

const ITEMS_PER_PAGE = 12;

const BlogPage = async ({ searchParams = {} }) => {
  const page = parseInt(searchParams.page) || 1;
  const searchQuery = searchParams.search || '';

  try {
    // Build API URL with pagination and search parameters
    const apiUrl = new URL('/api/blogs', API_URL);
    apiUrl.searchParams.set('page', page);
    apiUrl.searchParams.set('limit', ITEMS_PER_PAGE);
    if (searchQuery) {
      apiUrl.searchParams.set('search', searchQuery);
    }

    const res = await fetch(apiUrl.toString(), {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const blogData = await res.json();
    const blogs = blogData.data || [];
    const totalPages = Math.ceil(blogData.total / ITEMS_PER_PAGE);

    return (
      <div>
        {/* Hero Section */}
        <section className="bg-[#008384] text-white py-20 relative">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Discover Expert Study Abroad Insights
            </h1>
            <p className="text-xl mb-8">
              Explore Drishya Education’s blogs for tips on studying in Australia, Canada, UK, USA, Germany, New Zealand,
              plus guidance, career counseling, scholarships, and test preparation for IELTS, TOEFL, GRE, SAT.
            </p>
            <a
              href="#blog"
              className="group inline-flex items-center px-8 py-3 bg-white text-[#008384] font-bold rounded-full hover:bg-teal-100 hover:shadow-lg transition-all duration-300"
            >
              <span>View More</span>
              <div className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
          {/* Down Arrow Icon */}
          <a
            href="#blog"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white hover:text-teal-200 group"
            aria-label="Scroll to blog content"
          >
            <FaArrowDown
              size={36}
              className="text-[#ffffff] opacity-70 group-hover:opacity-100 transform group-hover:translate-y-1 transition duration-300"
            />
          </a>
        </section>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Search Bar */}
          <div className="mt-8">
            <BlogSearch />
          </div>

          {/* Search Results Header */}
          {searchQuery && (
            <div className="mb-8 text-center mt-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Search Results for: <span className="text-teal-600">{searchQuery}</span>
              </h2>
              <p className="text-gray-500 mt-2">
                Found {blogData.count} articles
              </p>
            </div>
          )}

          <Suspense fallback={<BlogSkeleton count={ITEMS_PER_PAGE} />}>
            {blogs.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">
                  {searchQuery
                    ? `No articles found for "${searchQuery}"`
                    : 'No articles available. Check back later!'}
                </p>
                {searchQuery && (
                  <Link
                    href="/blog"
                    className="group mt-6 inline-flex items-center px-6 py-3 bg-[#0B8788] text-white font-semibold rounded-full hover:bg-teal-700 transition-all duration-300 transform hover:scale-105"
                  >
                    <span>Clear Search</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                )}
              </div>
            ) : (
              <>
                <div id="blog" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                  {blogs.map((blog) => (
                    <BlogCard key={blog._id} blog={blog} />
                  ))}
                </div>
                {blogs.length > 0 && (
                  <Pagination page={page} totalPages={totalPages} searchQuery={searchQuery} />
                )}
              </>
            )}
          </Suspense>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center py-6">
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Error Loading Content</h2>
          <p className="text-gray-600 mb-6">We could not load the blog posts.</p>
          <Link
            href="/blog"
            className="group inline-flex items-center px-6 py-3 bg-[#0B8788] text-white font-semibold rounded-full hover:bg-teal-700 transition-all duration-300 transform hover:scale-105"
          >
            <span>Retry</span>
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    );
  }
};

// Blog Card Component
const BlogCard = ({ blog }) => (
  <article className="bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-700 flex flex-col overflow-hidden">
    {blog.image && (
      <div className="relative h-56 w-full">
        <Image
          src={`${API_URL}/uploads/${blog.image}`}          
          alt={blog.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
      </div>
    )}
    <div className="p-6 flex-grow flex flex-col">
      <h2 className="text-xl font-semibold text-teal-800 mb-3 line-clamp-2">
        {blog.title}
      </h2>
     
      <div className="flex items-center justify-between text-sm text-gray-600 mt-auto pt-4 border-t border-teal-200">
        <span>
          {new Date(blog.createdAt).toLocaleDateString('en', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <FaEye className="w-4 h-4 mr-1 text-[#0B8788]" />
            {blog.viewCount || 0}
          </span>
        </div>
      </div>
      <Link
        href={`/blog/${blog._id}`}
        className="group mt-6 inline-flex items-center px-5 py-2 bg-[#008384] text-white font-semibold rounded-full hover:bg-teal-700 transition-all duration-300 transform hover:scale-105 mx-auto"
        aria-label={`Read more about ${blog.title}`}
      >
        <span>Read More</span>
        <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
    </div>
  </article>
);

// Pagination Component
const Pagination = ({ page, totalPages, searchQuery }) => {
  const getPageUrl = (pageNum) => {
    const params = new URLSearchParams();
    params.set('page', pageNum);
    if (searchQuery) {
      params.set('search', searchQuery);
    }
    return `/blog?${params.toString()}`;
  };

  // Calculate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const half = Math.floor(maxVisiblePages / 2);
      let start = Math.max(1, page - half);
      let end = Math.min(totalPages, start + maxVisiblePages - 1);

      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }

      if (start > 1) pages.push(1);
      if (start > 2) pages.push('...');

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages - 1) pages.push('...');
      if (end < totalPages) pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="mt-12 flex justify-center">
      <div className="flex items-center space-x-2">
        {page > 1 && (
          <Link
            href={getPageUrl(page - 1)}
            className="group inline-flex items-center px-4 py-2 bg-teal-50 text-[#008384] font-semibold rounded-full hover:bg-[#008384] hover:text-white transition-all duration-300"
          >
            <FaArrowRight className="mr-2 rotate-180 group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Previous</span>
          </Link>
        )}
        {getPageNumbers().map((pageNum, index) =>
          pageNum === '...' ? (
            <span key={`ellipsis-${index}`} className="px-4 py-2 text-gray-600">
              ...
            </span>
          ) : (
            <Link
              key={pageNum}
              href={getPageUrl(pageNum)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                page === pageNum
                  ? 'bg-[#008384] text-white'
                  : 'bg-teal-50 text-[#008384] hover:bg-[#008384] hover:text-white'
              }`}
            >
              {pageNum}
            </Link>
          )
        )}
        {page < totalPages && (
          <Link
            href={getPageUrl(page + 1)}
            className="group inline-flex items-center px-4 py-2 bg-teal-50 text-[#008384] font-semibold rounded-full hover:bg-[#008384] hover:text-white transition-all duration-300"
          >
            <span>Next</span>
            <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default BlogPage;