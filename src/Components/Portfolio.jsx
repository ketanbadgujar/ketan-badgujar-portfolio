import profilePhoto from "../Assets/Profile_photo.jpeg";
import ResumePDF from "../Assets/Ketan_Badgujar_Resume.pdf";
import React, { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  ChevronDown,
  Code,
  Database,
  Cloud,
  Briefcase,
  GraduationCap,
  Award,
  Menu,
  X,
  Terminal,
  Cpu,
} from "lucide-react";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "education",
        "experience",
        "projects",
        "skills",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(34, 211, 238, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const skills = {
    "Programming Languages": ["Python", "Java", "JavaScript", "C++"],
    "Web Technologies": [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "HTML/CSS",
    ],
    "Machine Learning & Data": [
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
    ],
    "Cloud & DevOps": ["AWS", "Azure", "Docker", "Kubernetes", "Jenkins"],
    Databases: ["MySQL", "PostgreSQL", "MongoDB"],
  };

  const projects = [
    {
      title: "Deep Learning Product Specification Analyzer",
      tech: "TensorFlow, Keras, CNN-LSTM, Regex",
      description:
        "Automated extraction of product attributes using deep learning with 91% accuracy. Implemented CNN-LSTM architecture with regex post-processing for enhanced precision.",
      highlights: [
        "91% Classification Accuracy",
        "Multi-label Text Classification",
        "Robust Data Pipeline",
      ],
      github:
        "github.com/ketanbadgujar/Deep_Learning-Based_Product_Specification_Analyzer",
      color: "from-emerald-500 to-teal-600",
    },
    {
      title: "Mastodon Social Media Insights Platform",
      tech: "Pandas, NumPy, Plotly, Dash, Mastodon API",
      description:
        "Built an analytics dashboard tracking content credibility and engagement across 5,000+ posts. Enabled real-time misinformation detection with 20% improvement.",
      highlights: [
        "Real-time Analytics",
        "5,000+ Posts Analyzed",
        "20% Better Detection",
      ],
      github:
        "github.com/ketanbadgujar/Mastodon-Social_Media_Insights_Platform",
      color: "from-violet-500 to-purple-600",
    },
    {
      title: "Blogger - Full Stack Blogging Platform",
      tech: "Next.js, MongoDB, Node.js, Express.js",
      description:
        "Developed a complete blogging platform with dynamic routing, content management, and email subscription features for enhanced user engagement.",
      highlights: [
        "Full-stack Architecture",
        "Dynamic Routing",
        "Email Integration",
      ],
      github: "github.com/ketanbadgujar/Blogger-A_Blogging_website",
      color: "from-orange-500 to-red-600",
    },
  ];

  const experience = [
    {
      role: "Machine Learning Intern",
      company: "Bharti Soft Tech Pvt Ltd",
      location: "Vadodara, India",
      period: "January 2025 – May 2025",
      achievements: [
        "Designed CNN-LSTM model achieving 90%+ accuracy for product specification extraction",
        "Improved precision by 15% through Regex-based rule integration",
        "Optimized model performance via hyperparameter tuning and cross-validation",
      ],
    },
    {
      role: "Project Intern",
      company: "TatvaSoft",
      location: "Ahmedabad, India",
      period: "May 2024 – July 2024",
      achievements: [
        "Developed Virtual Community Support platform with JWT authentication",
        "Implemented role-based authorization across 3 user roles",
        "Enhanced user engagement by 25% with intuitive UX design",
      ],
    },
  ];

  const certifications = [
    { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services" },
    { name: "Microsoft Azure AI-900", issuer: "Microsoft" },
    { name: "Programming in Python", issuer: "Meta" },
    { name: "Programming with JavaScript", issuer: "Meta" },
  ];

  return (
    <div className="bg-zinc-950 text-gray-100 min-h-screen relative overflow-x-hidden">
      {/* Cursor follower */}
      <div
        className="fixed w-6 h-6 rounded-full border-2 border-cyan-400 pointer-events-none z-50 transition-transform duration-100 mix-blend-difference"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: `scale(${scrolled ? 1.5 : 1})`,
        }}
      />

      {/* Navigation */}
      <nav
        className={`fixed w-full z-40 transition-all duration-500 ${
          scrolled
            ? "bg-zinc-950/90 backdrop-blur-md shadow-lg shadow-cyan-500/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                &lt;KB /&gt;
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                "home",
                "about",
                "education",
                "experience",
                "certifications",
                "projects",
                "skills",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 relative group ${
                    activeSection === section
                      ? "text-cyan-400"
                      : "text-gray-400 hover:text-emerald-400"
                  }`}
                >
                  {section}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300 ${
                      activeSection === section
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-300 hover:text-cyan-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-6 space-y-4 pb-6 animate-fade-in">
              {[
                "home",
                "about",
                "education",
                "experience",
                "certifications",
                "projects",
                "skills",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize transition-colors hover:text-cyan-400 text-gray-300 py-2"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-7xl md:text-9xl font-bold mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Ketan Badgujar
            </span>
          </h1>
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in delay-200">
            <Terminal className="text-emerald-400" size={28} />
            <h2 className="text-2xl md:text-4xl text-gray-300">
              AI/ML • Cloud Computing • DevOps Engineer
            </h2>
            <Cpu className="text-cyan-400" size={28} />
          </div>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in delay-300">
            Technologist passionate about leveraging AI/ML, Data Analytics,
            Cloud Computing, and DevOps to design scalable, data-driven
            solutions that drive innovation and deliver real-world impact.
          </p>
          <div className="flex flex-wrap justify-center gap-6 animate-fade-in delay-400">
            <a
              href={ResumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105 relative overflow-hidden inline-block"
            >
              <span className="relative z-10">View Resume</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 border-2 border-emerald-500 text-emerald-400 rounded-lg font-semibold hover:bg-emerald-500/10 transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">Get In Touch</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
          <div className="mt-20 animate-bounce">
            <ChevronDown size={36} className="mx-auto text-cyan-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed text-lg text-justify">
                I am currently pursuing a Master of Information Technology
                (Extension) at the University of Technology Sydney, building on
                a strong academic foundation in Computer Science and Engineering
                from G H Patel College of Engineering and Technology. My
                academic journey reflects a consistent commitment to excellence,
                supported by strong GPAs and comprehensive coursework across
                Data Analytics, Cybersecurity, Cloud Computing, Artificial
                Intelligence, and Machine Learning, equipping me with a
                well-rounded and industry-relevant skill set.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg text-justify">
                My expertise spans Cloud Computing, DevOps, Machine Learning,
                and Data Engineering, with a focus on designing scalable,
                high-impact solutions to complex real-world problems. Through
                hands-on industry experience at Bharti Soft Tech and TatvaSoft,
                I have contributed to production-ready systems that deliver
                measurable outcomes. I am particularly driven by the
                intersection of AI/ML and cloud infrastructure, where I combine
                technical rigor, automation, and creative problem-solving to
                build solutions that are both innovative and practical.
              </p>
            </div>

            {/* Professional Photo */}
            <div className="flex items-center justify-center">
              <div className="relative group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse"></div>
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 opacity-20 group-hover:opacity-30 transition-opacity animate-spin-slow"></div>
                <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-zinc-800 shadow-2xl shadow-cyan-500/50 group-hover:shadow-emerald-500/50 transition-all group-hover:scale-105 transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 group-hover:opacity-0 transition-opacity"></div>
                  <img
                    src={profilePhoto}
                    alt="Ketan Badgujar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full animate-bounce"></div>
                <div
                  className="absolute -bottom-2 -left-2 w-4 h-4 bg-emerald-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-8">
            {/* Master's Degree */}
            <div className="group bg-gradient-to-br from-zinc-900/90 to-zinc-800/70 p-8 rounded-2xl border-2 border-cyan-500/30 backdrop-blur-sm hover:border-cyan-500 transition-all hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:-translate-y-2 duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
                  <GraduationCap className="text-cyan-400" size={40} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-sm text-cyan-400 font-semibold">
                      2025 - 2027
                    </div>
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-500/30 font-semibold">
                      Current
                    </span>
                  </div>
                  <h4 className="font-bold text-2xl text-white mb-2">
                    Master of Information Technology (Extension)
                  </h4>
                  <p className="text-cyan-400 font-semibold text-lg mb-1">
                    University of Technology Sydney
                  </p>
                  <p className="text-gray-400 text-sm mb-3">
                    📍 Sydney, NSW, Australia
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <p className="text-gray-300 text-sm">
                    Information Technology
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <p className="text-gray-300 text-sm font-semibold">
                    GPA: 6.0/7.0
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-zinc-700">
                <p className="text-gray-400 text-sm">
                  📚 Data Analytics • Cybersecurity • Cloud Computing • Project
                  Management
                </p>
              </div>
            </div>

            {/* Bachelor's Degree */}
            <div className="group bg-gradient-to-br from-zinc-900/90 to-zinc-800/70 p-8 rounded-2xl border-2 border-emerald-500/30 backdrop-blur-sm hover:border-emerald-500 transition-all hover:shadow-2xl hover:shadow-emerald-500/20 transform hover:-translate-y-2 duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                  <GraduationCap className="text-emerald-400" size={40} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-sm text-emerald-400 font-semibold">
                      2021 - 2025
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full border border-emerald-500/30 font-semibold">
                      Completed
                    </span>
                  </div>
                  <h4 className="font-bold text-2xl text-white mb-2">
                    Bachelor of Technology
                  </h4>
                  <p className="text-emerald-400 font-semibold text-lg mb-1">
                    G H Patel College of Engineering and Technology
                  </p>
                  <p className="text-gray-400 text-sm mb-3">
                    📍 Anand, Gujarat, India
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <p className="text-gray-300 text-sm">
                    Computer Science & Engineering
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <p className="text-gray-300 text-sm font-semibold">
                    GPA: 8.73/10.0
                  </p>
                </div>
              </div>
              <div className="pt-4 border-t border-zinc-700">
                <p className="text-gray-400 text-sm">
                  📚 Data Structures • Algorithms • Software Engineering • AI &
                  Machine Learning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-500 via-emerald-500 to-cyan-500 hidden lg:block"></div>
            <div className="space-y-16">
              {experience.map((exp, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`lg:w-1/2 ${
                      index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                    }`}
                  >
                    <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-2xl border border-zinc-700 hover:border-emerald-500/50 transition-all hover:shadow-2xl hover:shadow-emerald-500/20 transform hover:-translate-y-2 duration-300">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="bg-gradient-to-br from-cyan-500 to-emerald-600 p-4 rounded-xl shadow-lg">
                          <Briefcase className="text-white" size={28} />
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="text-2xl font-bold text-white mb-2">
                            {exp.role}
                          </h3>
                          <div className="space-y-1 text-gray-300">
                            <p className="text-emerald-400 font-semibold text-lg">
                              {exp.company}
                            </p>
                            <p className="text-sm">
                              {exp.location} • {exp.period}
                            </p>
                          </div>
                        </div>
                      </div>
                      <ul className="space-y-3 text-left">
                        {exp.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <div className="mt-2 w-2 h-2 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full flex-shrink-0"></div>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="hidden lg:block w-12 h-12 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-full border-4 border-zinc-950 shadow-lg shadow-cyan-500/50 z-10"></div>
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="flex items-center py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 rounded-xl border border-zinc-700 hover:border-cyan-500/50 transition-all hover:shadow-xl hover:shadow-cyan-500/10 transform hover:-translate-y-1"
              >
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-lg group-hover:scale-110 transition-transform">
                  <Award className="text-cyan-400" size={32} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    {cert.name}
                  </h4>
                  <p className="text-gray-400">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 hover:border-emerald-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-3"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity`}
                ></div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-4 bg-gradient-to-br ${project.color} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Code className="text-white" size={32} />
                    </div>
                    <a
                      href={`https://${project.github}`}
                      className="text-gray-400 hover:text-emerald-400 transition-colors transform hover:scale-125 duration-300"
                    >
                      <ExternalLink size={24} />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-cyan-400 mb-6 font-mono bg-zinc-800/50 px-3 py-2 rounded inline-block">
                    {project.tech}
                  </p>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-3">
                    {project.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <div
                          className={`w-2 h-2 bg-gradient-to-r ${project.color} rounded-full`}
                        ></div>
                        <span className="text-gray-400">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-2xl border border-zinc-700 hover:border-cyan-500/50 transition-all hover:shadow-2xl hover:shadow-cyan-500/10 transform hover:-translate-y-2 duration-300"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-xl group-hover:scale-110 transition-transform">
                    {category.includes("Programming") && (
                      <Code className="text-cyan-400" size={32} />
                    )}
                    {category.includes("Database") && (
                      <Database className="text-emerald-400" size={32} />
                    )}
                    {category.includes("Cloud") && (
                      <Cloud className="text-cyan-400" size={32} />
                    )}
                    {category.includes("Web") && (
                      <Code className="text-emerald-400" size={32} />
                    )}
                    {category.includes("Machine") && (
                      <Cpu className="text-cyan-400" size={32} />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 text-cyan-400 rounded-lg text-sm border border-cyan-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all cursor-default transform hover:scale-105"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center py-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950"></div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-10">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-16 leading-relaxed max-w-3xl mx-auto">
            I'm always open to discussing new opportunities, innovative
            projects, or collaborations. Feel free to reach out!
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <a
              href="mailto:ketan.j.badgujar@student.uts.edu.au"
              className="group flex items-center gap-6 bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-2xl border border-zinc-700 hover:border-emerald-500/50 transition-all hover:shadow-2xl hover:shadow-emerald-500/10 transform hover:-translate-y-2"
            >
              <div className="p-4 bg-gradient-to-br from-cyan-500 to-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
                <Mail className="text-white" size={32} />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400 mb-1">Email</div>
                <div className="text-white font-semibold group-hover:text-emerald-400 transition-colors">
                  ketanbadgujar5@gmail.com
                </div>
              </div>
            </a>
            <a
              href="tel:+61451911592"
              className="group flex items-center gap-6 bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-2xl border border-zinc-700 hover:border-cyan-500/50 transition-all hover:shadow-2xl hover:shadow-cyan-500/10 transform hover:-translate-y-2"
            >
              <div className="p-4 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-xl group-hover:scale-110 transition-transform">
                <Phone className="text-white" size={32} />
              </div>
              <div className="text-left">
                <div className="text-sm text-gray-400 mb-1">Phone</div>
                <div className="text-white font-semibold group-hover:text-cyan-400 transition-colors">
                  +61 451 911 592
                </div>
              </div>
            </a>
          </div>
          <div className="flex justify-center gap-8">
            <a
              href="https://linkedin.com/in/ketanbadgujar"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-cyan-500 to-emerald-600 rounded-2xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-110 hover:rotate-3"
            >
              <Linkedin className="text-white" size={36} />
            </a>
            <a
              href="https://github.com/ketanbadgujar"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-gradient-to-br from-zinc-800 to-zinc-700 rounded-2xl hover:shadow-2xl hover:shadow-gray-500/50 transition-all transform hover:scale-110 hover:-rotate-3 border border-zinc-600"
            >
              <Github className="text-white" size={36} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-800 py-10 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent"></div>
        <div className="relative z-10">
          <p className="text-gray-400 mb-2">
            © 2026 Ketan Badgujar. Crafted with React & Tailwind CSS.
          </p>
          <p className="text-sm text-gray-500">
            Sydney, New South Wales, Australia
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
        }
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        .delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
