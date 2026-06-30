import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Download,
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  ChevronDown,
  MapPin,
  Phone,
  Code,
  Palette,
  Brain,
  Globe,
  Figma,
  GitBranch,
  Award,
  Users,
  MessageSquare,
  Clock,
  Sparkles,
  Target,
  Lightbulb,
  Monitor
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'certifications', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:mdjunaidkhan1901@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}`;
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ];

  const projects = [
    {
      title: 'Wikipedia Quantum',
      description: 'A website that retrieves and displays Wikipedia information based on user-entered keywords. Features dynamic search, clean responsive interface, and Python backend.',
      tech: ['Python', 'HTML', 'CSS'],
      icon: Globe,
      link: 'https://mohammedjunaidkhan-2007.github.io/wikipedia_quantum/',
    },
    {
      title: 'Hyderabad Landing Page',
      description: 'A responsive landing page showcasing Hyderabad\'s rich culture, heritage, architecture, and popular attractions. Modern layout optimized for all devices.',
      tech: ['HTML', 'CSS'],
      icon: MapPin,
      link: 'https://abstract-hyderabad.vercel.app/',
    },
    {
      title: 'Red Bull Landing Page UI',
      description: 'A self-learning UI design project focused on typography, spacing, and color hierarchy. Component-based design created independently in Figma.',
      tech: ['Figma', 'UI Design'],
      icon: Palette,
      link: 'https://www.figma.com/design/cUAnxLufuCLky6yoWQ8fdU/REDBULL',
    },
  ];

  const certifications = [
    { title: 'Career Essentials in Generative AI', org: 'Microsoft & LinkedIn', date: 'March 2025' },
    { title: 'Introduction to Generative AI – Art of the Possible', org: 'AWS', date: 'March 2025' },
    { title: 'Machine Learning (ML0105EN)', org: 'IBM Cognitive Class', date: '' },
    { title: 'Introduction to Artificial Intelligence (AI0117EN)', org: 'IBM Cognitive Class', date: '' },
  ];

  const softSkills = [
    { name: 'Leadership', icon: Users },
    { name: 'Teamwork', icon: Users },
    { name: 'Communication', icon: MessageSquare },
    { name: 'Problem Solving', icon: Lightbulb },
    { name: 'Time Management', icon: Clock },
    { name: 'Adaptability', icon: Target },
    { name: 'Public Speaking', icon: MessageSquare },
    { name: 'Creativity', icon: Sparkles },
    { name: 'Critical Thinking', icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              MK
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'text-cyan-400 bg-white/5'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button className="md:hidden text-gray-300 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/10">
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition ${
                    activeSection === item.id ? 'text-cyan-400 bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0a0f] to-[#0a0a0f]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-400">
            <Sparkles size={16} className="text-cyan-400" />
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Mohammed
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Junaid Khan
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-4 font-light">
            Computer Science & AI Student
          </p>
          <p className="text-base md:text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionate about Artificial Intelligence, UI/UX Design, and Web Development.
            Building intuitive digital experiences and solving real-world problems.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/25"
            >
              Get In Touch
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-white/5 text-gray-300 border border-white/10 rounded-xl font-semibold hover:bg-white/10 hover:border-white/20 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <ExternalLink size={20} />
              View Projects
            </button>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition animate-bounce"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                About <span className="text-cyan-400">Me</span>
              </h2>
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p>
                  Hi, I'm a second-year Computer Science and Engineering (Artificial Intelligence) student at
                  <span className="text-white font-medium"> Muffakham Jah College of Engineering and Technology</span>.
                </p>
                <p>
                  I am passionate about Artificial Intelligence, UI/UX Design, and Web Development. I enjoy creating intuitive digital experiences and continuously expanding my technical skills through hands-on projects, certifications, and community involvement.
                </p>
                <p>
                  I believe in learning by building and am always looking for opportunities to collaborate, innovate, and solve real-world problems.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">AI Enthusiast</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">UI/UX Designer</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">Web Developer</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300">Problem Solver</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">2nd</div>
                    <div className="text-sm text-gray-500">Year Student</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-blue-400 mb-1">7.76</div>
                    <div className="text-sm text-gray-500">CGPA</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-cyan-400 mb-1">3+</div>
                    <div className="text-sm text-gray-500">Projects</div>
                  </div>
                  <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-3xl font-bold text-blue-400 mb-1">4+</div>
                    <div className="text-sm text-gray-500">Certifications</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-4 relative bg-white/[0.02]">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-cyan-400">Education</span>
          </h2>
          <div className="space-y-8">
            <div className="relative pl-8 md:pl-12 border-l-2 border-cyan-500/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:border-cyan-500/30 transition-all">
                <div className="flex flex-wrap items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">Muffakham Jah College of Engineering and Technology</h3>
                  <span className="text-sm text-cyan-400 font-medium">2024 – 2028</span>
                </div>
                <p className="text-gray-300 mb-1">Bachelor of Engineering (B.E.)</p>
                <p className="text-gray-400 mb-3">Computer Science and Engineering – Artificial Intelligence</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400">
                  <Award size={14} />
                  CGPA: 7.76
                </div>
              </div>
            </div>

            <div className="relative pl-8 md:pl-12 border-l-2 border-blue-500/30">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50" />
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:border-blue-500/30 transition-all">
                <div className="flex flex-wrap items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">Trinity Junior College</h3>
                  <span className="text-sm text-blue-400 font-medium">2022 – 2024</span>
                </div>
                <p className="text-gray-300 mb-1">Intermediate (MPC)</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-400">
                  <Award size={14} />
                  Percentage: 90%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-4 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-cyan-400">Experience</span>
          </h2>
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:border-cyan-500/30 transition-all">
              <div className="flex flex-wrap items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Google Developer Groups on Campus (GDGC) – MJCET</h3>
                <span className="text-sm text-cyan-400 font-medium">UI/UX Core Team Member</span>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5">•</span>
                  Contribute to UI/UX initiatives within the club
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5">•</span>
                  Design interfaces and prototypes using Figma
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5">•</span>
                  Collaborate with team members during technical events and workshops
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5">•</span>
                  Continuously improve design thinking and user experience skills
                </li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:border-blue-500/30 transition-all">
              <div className="flex flex-wrap items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Nawab's International School</h3>
                <span className="text-sm text-blue-400 font-medium">School Club Captain</span>
              </div>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1.5">•</span>
                  Elected through student voting to lead the school club
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1.5">•</span>
                  Managed weekly school assemblies throughout the academic year
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1.5">•</span>
                  Conducted weekly news presentations and organized monthly quiz sessions
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1.5">•</span>
                  Coordinated with teachers and students for smooth execution of activities
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1.5">•</span>
                  Developed leadership, communication, teamwork, and organizational skills
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 relative bg-white/[0.02]">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-cyan-500/30 transition-all">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Code className="text-cyan-400" size={24} />
                Technical Skills
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-300 mb-3 flex items-center gap-2">
                    <Monitor size={16} className="text-cyan-400" />
                    Programming Languages
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">Python</span>
                    <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">C</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-300 mb-3 flex items-center gap-2">
                    <Globe size={16} className="text-blue-400" />
                    Web Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">HTML</span>
                    <span className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">CSS</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-300 mb-3 flex items-center gap-2">
                    <Palette size={16} className="text-purple-400" />
                    Design & Development Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm">Figma</span>
                    <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm">Git</span>
                    <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm">GitHub</span>
                    <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm">VS Code</span>
                    <span className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm">Canva</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-blue-500/30 transition-all">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="text-blue-400" size={24} />
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all cursor-default"
                  >
                    <skill.icon size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <h4 className="font-semibold text-gray-300 mb-3 flex items-center gap-2">
                  <Lightbulb size={16} className="text-cyan-400" />
                  Areas of Interest
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">Artificial Intelligence</span>
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">Machine Learning</span>
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">UI/UX Design</span>
                  <span className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">Web Development</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
            A selection of projects I've built to learn, experiment, and solve real problems.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10"
              >
                <div className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:border-cyan-500/40 transition-all">
                    <project.icon className="text-cyan-400" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-cyan-400 transition-colors">
                    <ExternalLink size={16} />
                    <span>View Project</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 px-4 relative bg-white/[0.02]">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            <span className="text-cyan-400">Certifications</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-all flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/20 flex-shrink-0">
                  <Award size={20} className="text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-sm mb-1">{cert.title}</h3>
                  <p className="text-gray-400 text-sm">{cert.org}</p>
                  {cert.date && <p className="text-gray-500 text-xs mt-1">{cert.date}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-cyan-400">Get In Touch</span>
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="mailto:mdjunaidkhan1901@gmail.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/20 transition">
                    <Mail size={18} className="text-cyan-400" />
                  </div>
                  <span className="text-sm">mdjunaidkhan1901@gmail.com</span>
                </a>
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                    <Phone size={18} className="text-blue-400" />
                  </div>
                  <span className="text-sm">+91 8790245747</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                    <MapPin size={18} className="text-purple-400" />
                  </div>
                  <span className="text-sm">Hyderabad, India</span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold text-white mb-4 text-sm">Connect with me</h4>
                <div className="flex gap-3">
                  <a
                    href="https://www.linkedin.com/in/mohammed-junaid-khan-27865b41a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center text-cyan-400 border border-cyan-500/20 hover:border-cyan-500/40 hover:scale-110 transition-all"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a
                    href="https://github.com/MohammedJunaidKhan-2007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 border border-white/10 hover:border-white/30 hover:text-white hover:scale-110 transition-all"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 mb-2 text-sm font-medium">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition outline-none text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 text-sm font-medium">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition outline-none text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 text-sm font-medium">Message</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition outline-none resize-none text-sm"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:from-cyan-400 hover:to-blue-500 transition transform hover:scale-[1.02] shadow-lg shadow-cyan-500/25 text-sm"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050508] border-t border-white/5 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                Mohammed Junaid Khan
              </div>
              <p className="text-gray-500 text-sm">
                Computer Science & AI Student | UI/UX Designer | Developer
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/mohammed-junaid-khan-27865b41a/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-cyan-400 transition"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/MohammedJunaidKhan-2007"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:mdjunaidkhan1901@gmail.com"
                className="text-gray-500 hover:text-cyan-400 transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-gray-600 text-sm">
              &copy; 2025 Mohammed Junaid Khan. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
