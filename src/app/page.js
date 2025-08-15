'use client'
import React from 'react'; // Hanya import React, useState dan useEffect tidak lagi diperlukan karena tidak ada animasi matahari/bulan
import { Home as HomeIcon, User, Code, Briefcase, Mail, Github, Linkedin, Twitter } from 'lucide-react'; // Mengganti nama Home menjadi HomeIcon untuk menghindari konflik dengan nama komponen Home
import { useTranslation } from 'react-i18next';
import { Row, Col, Drawer, Dropdown } from "antd";
import i18n from "i18next";
export default function Home() { // Mengubah nama komponen dari App menjadi Home dan mengekspornya sebagai default function
  // Data with translations
    const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const handleChange = (language) => {
      i18n.changeLanguage(language);
    };
  const personalInfo = {
    name: "Nama Lengkap Anda",
    tagline: lang === "en"
      ? "Web Developer | UI/UX Designer | Innovator"
      : "Pengembang Web | Desainer UI/UX | Inovator",
    about: lang === "en"
      ? "Hello! I am a passionate web developer focused on creating beautiful and functional digital experiences. I specialize in building responsive and high-performance web apps using modern technologies. I am always looking for new challenges and opportunities to learn and grow."
      : "Halo! Saya seorang pengembang web yang bersemangat dengan fokus pada pembuatan pengalaman digital yang indah dan fungsional. Saya memiliki keahlian dalam membangun aplikasi web yang responsif dan berkinerja tinggi menggunakan teknologi modern. Saya selalu mencari tantangan baru dan kesempatan untuk belajar serta berkembang.",
    email: "emailanda@example.com",
    github: "https://github.com/namausergithub",
    linkedin: "https://linkedin.com/in/namauserlinkedin",
    twitter: "https://twitter.com/namausertwitter"
  };

  const skills = [
    {
      category: lang === "en" ? "Frontend" : "Frontend",
      items: lang === "en"
        ? ["React.js", "Next.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5", "CSS3"]
        : ["React.js", "Next.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5", "CSS3"]
    },
    {
      category: lang === "en" ? "Backend" : "Backend",
      items: lang === "en"
        ? ["Node.js", "Express.js", "Python", "Django", "REST APIs"]
        : ["Node.js", "Express.js", "Python", "Django", "REST APIs"]
    },
    {
      category: lang === "en" ? "Database" : "Database",
      items: lang === "en"
        ? ["MongoDB", "PostgreSQL", "MySQL", "Firebase"]
        : ["MongoDB", "PostgreSQL", "MySQL", "Firebase"]
    },
    {
      category: lang === "en" ? "Tools & Others" : "Tools & Lainnya",
      items: lang === "en"
        ? ["Git", "Docker", "Figma", "VS Code", "Agile Methodologies"]
        : ["Git", "Docker", "Figma", "VS Code", "Agile Methodologies"]
    }
  ];

  const projects = [
    {
      title: lang === "en" ? "Modern E-commerce Project" : "Proyek E-commerce Modern",
      description: lang === "en"
        ? "A complete e-commerce app with shopping cart, user authentication, and payment integration. Built with Next.js, Tailwind CSS, and Stripe."
        : "Aplikasi e-commerce lengkap dengan fitur keranjang belanja, otentikasi pengguna, dan integrasi pembayaran. Dibangun dengan Next.js, Tailwind CSS, dan Stripe.",
      techStack: ["Next.js", "Tailwind CSS", "Stripe", "MongoDB"],
      link: "#"
    },
    {
      title: lang === "en" ? "Task Management System" : "Sistem Manajemen Tugas",
      description: lang === "en"
        ? "Collaborative task management app with real-time updates and notifications. Uses React, Node.js, and Socket.io."
        : "Aplikasi manajemen tugas kolaboratif dengan fitur real-time updates dan notifikasi. Menggunakan React, Node.js, dan Socket.io.",
      techStack: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      link: "#"
    },
    {
      title: lang === "en" ? "Responsive Personal Blog" : "Blog Pribadi Responsif",
      description: lang === "en"
        ? "A fast and responsive blog platform with Markdown support and SEO-friendly. Built with Next.js and Contentful CMS."
        : "Platform blog yang cepat dan responsif dengan dukungan Markdown dan SEO-friendly. Dibuat dengan Next.js dan Contentful CMS.",
      techStack: ["Next.js", "Markdown", "Contentful"],
      link: "#"
    }
  ];

  const sections = [
    { id: 'home', title: lang === "en" ? "Home" : "Beranda", icon: <HomeIcon className="w-5 h-5 mr-2" /> },
    { id: 'about', title: lang === "en" ? "About" : "Tentang Saya", icon: <User className="w-5 h-5 mr-2" /> },
    { id: 'skills', title: lang === "en" ? "Skills" : "Keahlian", icon: <Code className="w-5 h-5 mr-2" /> },
    { id: 'projects', title: lang === "en" ? "Projects" : "Proyek", icon: <Briefcase className="w-5 h-5 mr-2" /> },
    { id: 'contact', title: lang === "en" ? "Contact" : "Kontak", icon: <Mail className="w-5 h-5 mr-2" /> },
  ];

  const backgroundImages = {
    home: "/imgs/morning.png",
    about: "/imgs/afternoon.png",
    skills: "/imgs/night.png",
    projects: "",
    contact: "https://placehold.co/1920x1080/1A202C/FFFFFF?text=Malam+Hari"
  };

  return (
    <div className="min-h-screen bg-gray-900 font-inter text-gray-200">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm shadow-lg z-50 p-4 border-b border-gray-700">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <a href="#home" className="text-2xl font-bold text-indigo-400 rounded-lg p-2 hover:bg-gray-800 transition-colors">
              {personalInfo.name.split(' ')[0]}
            </a>
            {/* Language Switcher Button */}
          <Col>
              <Dropdown
                menu={{
                  items: [
                    { key: "en", label: "🇺🇸 English" },
                    { key: "id", label: "🇮🇩 Indonesia" },
                  ],
                  selectable: true,
                  selectedKeys: [i18n.language],
                  onClick: ({ key }) => {
                    handleChange(key);
                  },
                }}
                trigger={['click']}
              >
                <button className="text-gray-300 hover:text-indigo-400 focus:outline-none">
                  {i18n.language === "en" ? "🇺🇸 English" : "🇮🇩 Indonesia"}
                </button>
              </Dropdown>
            </Col>
          </div>
          <div className="hidden md:flex space-x-6">
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="flex items-center text-gray-300 hover:text-indigo-400 font-medium transition-colors duration-300 rounded-lg p-2 hover:bg-gray-800"
              >
                {section.icon}
                {section.title}
              </a>
            ))}
          </div>
          <button className="md:hidden text-gray-300 hover:text-indigo-400 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </nav>

      <main className="pt-20 relative z-10">
        {/* Hero Section */}
        <section id="home" className="relative flex items-center justify-center min-h-screen text-white py-20 px-4 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
            style={{ backgroundImage: `url(${backgroundImages.home})` }}
          ></div>
          <div className="relative z-10 text-center max-w-4xl bg-gray-900 bg-opacity-40 p-8 rounded-xl shadow-2xl border border-gray-700">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-indigo-400 shadow-lg">
              <img
                src="https://placehold.co/128x128/6366F1/FFFFFF?text=PP"
                alt="Profil Anda"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/128x128/6366F1/FFFFFF?text=PP"; }}
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-up drop-shadow-lg text-indigo-300">
              {lang === "en" ? "Hi, I'm" : "Hai, Saya"} <span className="text-purple-300">{personalInfo.name}</span>
            </h1>
            <p className="text-2xl md:text-3xl font-light mb-8 animate-fade-in-up delay-200 drop-shadow-md text-gray-300">
              {personalInfo.tagline}
            </p>
            <div className="space-x-4 animate-fade-in-up delay-400">
              <a
                href="#projects"
                className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 border border-indigo-500"
              >
                {lang === "en" ? "See Projects" : "Lihat Proyek"}
              </a>
              <a
                href="#contact"
                className="inline-block border-2 border-indigo-600 text-indigo-300 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-600 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                {lang === "en" ? "Contact Me" : "Hubungi Saya"}
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="relative py-20 px-4 text-gray-200 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
            style={{ backgroundImage: `url(${backgroundImages.about})` }}
          ></div>
          <div className="relative z-10 container mx-auto max-w-4xl bg-gray-800 bg-opacity-70 p-8 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-4xl font-bold text-center mb-12 text-indigo-300">
              {lang === "en" ? "About Me" : "Tentang Saya"}
            </h2>
            <div className="flex flex-col md:flex-row items-center md:space-x-12">
              <div className="md:w-1/3 mb-8 md:mb-0">
                <img
                  src="https://placehold.co/300x300/374151/D1D5DB?text=Tentang+Saya"
                  alt="Tentang Saya"
                  className="rounded-lg shadow-xl w-full h-auto object-cover border border-gray-600"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x300/374151/D1D5DB?text=Tentang+Saya"; }}
                />
              </div>
              <div className="md:w-2/3 text-lg leading-relaxed text-gray-300">
                <p className="mb-4">{personalInfo.about}</p>
                <p>
                  {lang === "en"
                    ? "I believe in user-centered design and clean code. Let's collaborate!"
                    : "Saya percaya pada desain yang berpusat pada pengguna dan kode yang bersih. Mari berkolaborasi!"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="relative py-20 px-4 text-gray-200 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
            style={{ backgroundImage: `url(${backgroundImages.skills})` }}
          ></div>
          <div className="relative z-10 container mx-auto max-w-5xl bg-gray-800 bg-opacity-70 p-8 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-4xl font-bold text-center mb-12 text-indigo-300">
              {lang === "en" ? "My Skills" : "Keahlian Saya"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skillCategory, index) => (
                <div key={index} className="bg-gray-700 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-600">
                  <h3 className="text-2xl font-semibold mb-4 text-indigo-400">{skillCategory.category}</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {skillCategory.items.map((item, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="text-indigo-400 mr-2">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="relative py-20 px-4 text-gray-200 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
            style={{ backgroundImage: `url(${backgroundImages.projects})` }}
          ></div>
          <div className="relative z-10 container mx-auto max-w-5xl bg-gray-800 bg-opacity-70 p-8 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-4xl font-bold text-center mb-12 text-indigo-300">
              {lang === "en" ? "Featured Projects" : "Proyek Pilihan"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, index) => (
                <div key={index} className="bg-gray-700 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-600">
                  <img
                    src={`https://placehold.co/400x250/555555/FFFFFF?text=Proyek+${index + 1}`}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x250/555555/FFFFFF?text=Proyek+${index + 1}`; }}
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 text-indigo-400">{project.title}</h3>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech, idx) => (
                        <span key={idx} className="bg-indigo-800 text-indigo-200 text-sm font-medium px-3 py-1 rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-indigo-400 hover:text-indigo-300 font-semibold transition-colors duration-300"
                    >
                      {lang === "en" ? "See Project" : "Lihat Proyek"}
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative py-20 px-4 text-white overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
            style={{ backgroundImage: `url(${backgroundImages.contact})` }}
          ></div>
          <div className="relative z-10 container mx-auto max-w-3xl text-center bg-gray-900 bg-opacity-70 p-8 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-4xl font-bold mb-8 text-indigo-300">
              {lang === "en" ? "Contact Me" : "Hubungi Saya"}
            </h2>
            <p className="text-lg mb-8 opacity-90 text-gray-300">
              {lang === "en"
                ? "Interested in collaborating or just want to say hi? Feel free to contact me!"
                : "Tertarik untuk berkolaborasi atau hanya ingin menyapa? Jangan ragu untuk menghubungi saya!"}
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 mb-8 border border-indigo-500"
            >
              {lang === "en" ? "Send Email" : "Kirim Email"}
            </a>
            <div className="flex justify-center space-x-6">
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-indigo-400 transition-colors duration-300"
                  aria-label="GitHub"
                >
                  <Github className="w-8 h-8" />
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-indigo-400 transition-colors duration-300"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-8 h-8" />
                </a>
              )}
              {personalInfo.twitter && (
                <a
                  href={personalInfo.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-indigo-400 transition-colors duration-300"
                  aria-label="Twitter"
                >
                  <Twitter className="w-8 h-8" />
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-500 py-8 text-center border-t border-gray-800">
        <div className="container mx-auto">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}.{" "}
            {lang === "en"
              ? "All Rights Reserved."
              : "Hak Cipta Dilindungi Undang-Undang."}
          </p>
          <p className="text-sm mt-2">
            {lang === "en"
              ? "Made with ❤️ and Next.js"
              : "Dibuat dengan ❤️ dan Next.js"}
          </p>
        </div>
      </footer>
    </div>
  );
}
