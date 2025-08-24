'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiUser, FiBriefcase, FiCode, FiBook, FiMapPin } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaJava } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiSpringboot } from 'react-icons/si';
import Image from 'next/image';
import NavBar from '../components/Header';
import Footer from '../components/Footer';
import Manish from '../assets/user2.jpg';
import WhatsAppButton from '../components/WhatsAppButton';

const AboutPage = () => {
  const skills = [
    { name: 'React.js', level: 75, icon: <FaReact className="text-blue-400" /> },
    { name: 'Next.js', level: 75, icon: <SiNextdotjs className="text-white" /> },
    { name: 'Node.js', level: 70, icon: <FaNodeJs className="text-green-500" /> },
    { name: 'MongoDB', level: 70, icon: <SiMongodb className="text-green-400" /> },
    { name: 'Tailwind CSS', level: 75, icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: 'Java', level: 60, icon: <FaJava className="text-red-500" /> },
    { name: 'Spring Boot', level: 65, icon: <SiSpringboot className="text-green-500" /> },
    { name: 'SQL', level: 65, icon: <FiCode className="text-blue-300" /> }
  ];

  const experience = [
    {
      role: 'Java Developer Intern',
      company: 'Intersect Info Developers',
      period: '3 months',
      description: 'Designed and implemented RESTful APIs and microservices using Java Spring Boot. Developed responsive web applications with React.js and Tailwind CSS. Managed databases using Node.js and MongoDB.',
      icon: <FiBriefcase className="text-[#1DCD9F]" />
    },
    {
      role: 'Web Development Intern',
      company: 'Softech Foundation',
      period: '4 months',
      description: 'Assisted in developing responsive and mobile-friendly web pages using React.js. Gained practical knowledge in Git for version control and contributed to front-end features and UI enhancements.',
      icon: <FiCode className="text-[#1DCD9F]" />
    }
  ];

  const education = [
    {
      degree: 'Master\'s in Arts (Rural Development)',
      institution: 'Ratna Rajya Laxmi Campus',
      year: 'Ongoing (3rd Semester)',
      icon: <FiAward className="text-[#1DCD9F]" />
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Ratna Rajya Laxmi Campus',
      year: 'Completed',
      icon: <FiBook className="text-[#1DCD9F]" />
    },
    {
      degree: 'Bachelor of Arts (Political Science & Rural Development)',
      institution: 'Ratna Rajya Laxmi Campus',
      year: 'Completed',
      icon: <FiBook className="text-[#1DCD9F]" />
    },
    {
      degree: 'High School (Science Physical Group)',
      institution: 'Nepal Mega College',
      year: 'Completed',
      icon: <FiBook className="text-[#1DCD9F]" />
    }
  ];

  const projects = [
    {
      title: 'News Portal Website',
      description: 'Built a secure and scalable news platform using Node.js, Next.js, and Java microservices.',
      technologies: ['Next.js', 'Node.js', 'Java']
    },
    {
      title: 'Transportation Management System',
      description: 'Comprehensive system to manage vehicle operations using Java Spring Boot.',
      technologies: ['Spring Boot', 'Java', 'React']
    },
    {
      title: 'Movie Streaming WebApp',
      description: 'Developed a feature-rich movie streaming application with React.js.',
      technologies: ['React', 'Node.js']
    },
    {
      title: 'Book My Ride',
      description: 'Created a ride-booking platform integrating backend services with Spring Boot.',
      technologies: ['Spring Boot', 'React']
    }
  ];

  return (
    <div className="bg-[#0a0a0a] text-white">
      <NavBar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-[#1DCD9F]">Me</span></h1>
            <div className="w-20 h-1 bg-[#1DCD9F] mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Get to know the person behind the code and my journey in tech.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Profile Section */}
      <section className=" px-4 sm:px-6 lg:px-8 bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="flex flex-col lg:flex-row gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="lg:w-1/3 flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#1DCD9F] group">
                <Image
                  src={Manish}
                  alt="Manish Khadka"
                  fill
                  className="object-cover rounded-full group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-[#1DCD9F] opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-full"></div>
              </div>
            </div>
            
            <div className="lg:w-2/3">
              <h2 className="text-3xl font-bold mb-6 text-[#1DCD9F]">Who Am I?</h2>
              <p className="text-gray-400 mb-6 text-lg">
                I'm Manish Khadka, a passionate Full Stack Developer with hands-on experience in building web applications, RESTful APIs, and microservices using Java Spring Boot. I'm proficient in React.js, Node.js, and Next.js, with additional expertise in deploying and managing applications on Linux (cPanel) environments.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-4">
                  <FiMapPin className="text-2xl text-[#1DCD9F] mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Location</h3>
                    <p className="text-gray-400">Anamnagar, Kathmandu, Nepal</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <FiBriefcase className="text-2xl text-[#1DCD9F] mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Experience</h3>
                    <p className="text-gray-400"> 2 Years of freelancing experience</p>
                    <p className="text-gray-400"> 7+ months of internship experience</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <FiCode className="text-2xl text-[#1DCD9F] mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Specialization</h3>
                    <p className="text-gray-400">Java Spring Boot </p>
                    <p className="text-gray-400">Node.js  Next.js</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <FiUser className="text-2xl text-[#1DCD9F] mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">Availability</h3>
                    <p className="text-gray-400">Open for opportunities</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="/contact" 
                  className="px-6 py-3 bg-gradient-to-r from-[#1DCD9F] to-[#169976] text-white rounded-full font-medium hover:from-[#169976] hover:to-[#1DCD9F] transition-all duration-300"
                >
                  Contact Me
                </a>
                <a 
                  href="/work" 
                  className="px-6 py-3 border-2 border-[#1DCD9F] text-[#1DCD9F] rounded-full font-medium hover:bg-[#1DCD9F]/10 transition-all duration-300"
                >
                  View My Projects
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="text-[#1DCD9F]">Skills</span></h2>
            <div className="w-20 h-1 bg-[#1DCD9F] mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Technologies I work with and my proficiency level in each.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333333] hover:border-[#1DCD9F] transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-2xl">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold">{skill.name}</h3>
                </div>
                <div className="w-full bg-[#333333] rounded-full h-2.5">
                  <div 
                    className="bg-gradient-to-r from-[#1DCD9F] to-[#169976] h-2.5 rounded-full" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <div className="text-right mt-2 text-sm text-gray-400">
                  {skill.level}%
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8 text-[#1DCD9F]">Experience</h2>
              <div className="space-y-8 relative before:absolute before:top-0 before:bottom-0 before:left-6 before:w-0.5 before:bg-[#333333]">
                {experience.map((exp, index) => (
                  <div key={index} className="relative pl-16">
                    <div className="absolute left-6 top-1 w-4 h-4 rounded-full bg-[#1DCD9F] transform -translate-x-1/2"></div>
                    <div className="flex items-center gap-4 mb-2">
                      <div className="text-xl">
                        {exp.icon}
                      </div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                    </div>
                    <div className="pl-10">
                      <div className="text-gray-400 mb-2">
                        <span className="font-medium">{exp.company}</span> • {exp.period}
                      </div>
                      <p className="text-gray-400">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-8 text-[#1DCD9F]">Education</h2>
              <div className="space-y-8 relative before:absolute before:top-0 before:bottom-0 before:left-6 before:w-0.5 before:bg-[#333333]">
                {education.map((edu, index) => (
                  <div key={index} className="relative pl-16">
                    <div className="absolute left-6 top-1 w-4 h-4 rounded-full bg-[#1DCD9F] transform -translate-x-1/2"></div>
                    <div className="flex items-center gap-4 mb-2">
                      <div className="text-xl">
                        {edu.icon}
                      </div>
                      <h3 className="text-xl font-bold">{edu.degree}</h3>
                    </div>
                    <div className="pl-10">
                      <div className="text-gray-400 mb-2">
                        <span className="font-medium">{edu.institution}</span> • {edu.year}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key <span className="text-[#1DCD9F]">Projects</span></h2>
            <div className="w-20 h-1 bg-[#1DCD9F] mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Some of my notable projects showcasing my skills and expertise.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#1a1a1a] p-6 rounded-xl border border-[#333333] hover:border-[#1DCD9F] transition-all duration-500"
              >
                <h3 className="text-xl font-bold mb-3 text-[#1DCD9F]">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 bg-[#1DCD9F]/10 text-[#1DCD9F] rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111111]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[#1a1a1a] rounded-xl p-12 border border-[#333333]"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">My <span className="text-[#1DCD9F]">Philosophy</span></h2>
            <p className="text-gray-400 mb-8 text-lg">
              "I'm passionate about secure coding, database optimization, and delivering user-centric solutions. I believe in writing clean, efficient code that solves real problems while maintaining security and performance. Every project is an opportunity to learn and grow as a developer."
            </p>
            <div className="flex justify-center gap-4">
              <a 
                href="/contact" 
                className="px-6 py-3 border-2 border-[#1DCD9F] text-[#1DCD9F] rounded-full font-medium hover:bg-[#1DCD9F]/10 transition-all duration-300"
              >
                Get In Touch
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

export default AboutPage;