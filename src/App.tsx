import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink,
  Code,
  Database,
  Smartphone,
  Globe,
  BarChart,
  Users,
  Star,
  Zap,
  Shield,
  Layers
} from 'lucide-react';
import emailjs from '@emailjs/browser';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ success: false, message: '' });
  const form = useRef();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Ana Sayfa', href: '#hero' },
    { name: 'Hakkımda', href: '#about' },
    { name: 'Teknolojiler', href: '#technologies' },
    { name: 'Projeler', href: '#projects' },
    { name: 'İletişim', href: '#contact' }
  ];

  const technologies = [
    { name: 'React', icon: Code, category: 'Frontend', experience: 'Expert', color: 'from-cyan-600 to-blue-700' },
    { name: 'Flutter', icon: Smartphone, category: 'Mobile', experience: 'Advanced', color: 'from-blue-600 to-indigo-700' },
    { name: 'Kotlin', icon: Smartphone, category: 'Mobile', experience: 'Advanced', color: 'from-indigo-600 to-purple-700' },
    { name: 'Java', icon: Code, category: 'Backend', experience: 'Expert', color: 'from-cyan-700 to-blue-800' },
    { name: 'Python', icon: Code, category: 'Data Science', experience: 'Expert', color: 'from-blue-700 to-indigo-800' },
    { name: 'HTML/CSS', icon: Globe, category: 'Frontend', experience: 'Expert', color: 'from-indigo-700 to-purple-800' },
    { name: 'Bootstrap', icon: Globe, category: 'Framework', experience: 'Advanced', color: 'from-cyan-600 to-blue-700' },
    { name: 'Tailwind', icon: Globe, category: 'Framework', experience: 'Expert', color: 'from-blue-600 to-indigo-700' },
    { name: 'C#', icon: Code, category: 'Backend', experience: 'Intermediate', color: 'from-indigo-600 to-purple-700' },
    { name: 'SAP', icon: Database, category: 'ERP', experience: 'Intermediate', color: 'from-cyan-700 to-blue-800' },
    { name: 'Power BI', icon: BarChart, category: 'Analytics', experience: 'Advanced', color: 'from-blue-700 to-indigo-800' },
    { name: 'GitHub', icon: Github, category: 'DevOps', experience: 'Expert', color: 'from-indigo-700 to-purple-800' }
  ];

  const projects = [
    {
      title: 'E-Ticaret Web Platformu',
      description: 'React ve Node.js ile geliştirilmiş modern e-ticaret sitesi',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      title: 'Mobil Fitness Uygulaması',
      description: 'Flutter ile cross-platform fitness tracking uygulaması',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['Flutter', 'Dart', 'Firebase'],
      link: '#'
    },
    {
      title: 'Power BI Dashboard',
      description: 'Satış verileri analizi için interaktif dashboard',
      image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['Power BI', 'SQL', 'Excel'],
      link: '#'
    },
    {
      title: 'ERP Yönetim Sistemi',
      description: 'Java Spring Boot ile kurumsal kaynak planlama sistemi',
      image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['Java', 'Spring Boot', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'Veri Analizi Projesi',
      description: 'Python ve pandas ile büyük veri analizi ve görselleştirme',
      image: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['Python', 'Pandas', 'Matplotlib'],
      link: '#'
    },
    {
      title: 'Responsive Web Tasarım',
      description: 'Modern HTML5, CSS3 ve JavaScript ile responsive web site',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      link: '#'
    }
  ];

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: '' });

    emailjs.sendForm(
      'service_ydwklr9',
      'template_z6wzi9o',
      form.current!,
      'Lag5WIwcHsImRlFX-'
    )
    .then((result) => {
      console.log(result.text);
      setSubmitStatus({ 
        success: true, 
        message: 'Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğim.' 
      });
      // Formu temizle
      if (form.current) {
        (form.current as HTMLFormElement).reset();
      }
    })
    .catch((error) => {
      console.error(error.text);
      setSubmitStatus({ 
        success: false, 
        message: 'Mesajınız gönderilirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.' 
      });
    })
    .finally(() => {
      setIsSubmitting(false);
      
      // 5 saniye sonra mesajı temizle
      setTimeout(() => {
        setSubmitStatus({ success: false, message: '' });
      }, 5000);
    });
  };

  return (
    <div className="bg-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 100 ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-emerald-400">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">TY</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="hover:text-cyan-400 transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-sm">
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left hover:text-cyan-400 transition-colors duration-300"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/20"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-800/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-indigo-800/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-cyan-500 rotate-45 animate-bounce delay-300"></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-blue-500 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-32 left-40 w-5 h-5 bg-indigo-500 rotate-45 animate-bounce delay-1000"></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-1500"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
              TOLGA YILMAZ
            </h1>
            <h2 className="text-2xl md:text-3xl text-cyan-400 mb-4 font-light">
              Yönetim Bilişim Sistemleri Uzmanı
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Web sitesi tasarımı, ERP sistemleri, mobil uygulama geliştirme, veri bilimi ve analizi konularında 
              deneyimli bir yazılım geliştirici ve veri analisti.
            </p>
            <button
              onClick={() => scrollToSection('#about')}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
            >
              Beni Tanıyın
              <ChevronDown className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-cyan-400">Hakkımda</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Yönetim Bilişim Sistemleri mezunu olarak, teknoloji ve iş süreçleri arasındaki köprüyü kurma konusunda 
                uzmanlaşmış bir profesyonelim. Modern web teknolojilerinden mobil uygulama geliştirmeye, 
                veri analizinden ERP sistemlerine kadar geniş bir yelpazede deneyime sahibim.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Takım çalışmasına yatkın, sürekli öğrenmeye açık ve problemlere yaratıcı çözümler üretmeyi seven 
                bir geliştirici olarak, her projede kullanıcı deneyimini ön planda tutarak işlevsel ve 
                estetik çözümler geliştiriyorum.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-700 p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300">
                <Globe className="text-cyan-400 mx-auto mb-4" size={48} />
                <h3 className="font-semibold text-lg mb-2">Web Geliştirme</h3>
                <p className="text-gray-400 text-sm">Modern, responsive web uygulamaları</p>
              </div>
              <div className="bg-slate-700 p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300">
                <Smartphone className="text-blue-400 mx-auto mb-4" size={48} />
                <h3 className="font-semibold text-lg mb-2">Mobil Uygulama</h3>
                <p className="text-gray-400 text-sm">Cross-platform mobil çözümler</p>
              </div>
              <div className="bg-slate-700 p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300">
                <Database className="text-indigo-400 mx-auto mb-4" size={48} />
                <h3 className="font-semibold text-lg mb-2">ERP Sistemleri</h3>
                <p className="text-gray-400 text-sm">Kurumsal kaynak planlaması</p>
              </div>
              <div className="bg-slate-700 p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300">
                <BarChart className="text-purple-400 mx-auto mb-4" size={48} />
                <h3 className="font-semibold text-lg mb-2">Veri Analizi</h3>
                <p className="text-gray-400 text-sm">Power BI dashboard tasarımı</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="technologies" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-cyan-400">Teknolojiler</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6"></div>
            <p className="text-gray-300 text-lg">Uzmanlaştığım teknolojiler ve araçlar</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon;
              const getExperienceIcon = (experience: string) => {
                switch (experience) {
                  case 'Expert': return <Star className="w-4 h-4 text-amber-400" />;
                  case 'Advanced': return <Zap className="w-4 h-4 text-cyan-400" />;
                  case 'Intermediate': return <Shield className="w-4 h-4 text-blue-400" />;
                  default: return <Layers className="w-4 h-4 text-gray-400" />;
                }
              };
              
              return (
                <div 
                  key={tech.name}
                  className={`relative bg-gradient-to-br ${tech.color} p-6 rounded-xl text-center transform hover:scale-105 hover:rotate-1 transition-all duration-500 group overflow-hidden shadow-lg hover:shadow-2xl`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500"></div>
                  
                  <div className="relative z-10">
                    <IconComponent className="text-white mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" size={40} />
                    <h3 className="font-bold text-lg mb-2 text-white">{tech.name}</h3>
                    <div className="flex items-center justify-center mb-2">
                      {getExperienceIcon(tech.experience)}
                      <span className="ml-2 text-sm font-medium text-white/90">{tech.experience}</span>
                    </div>
                    <span className="text-xs text-white/70 bg-white/10 px-2 py-1 rounded-full">{tech.category}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-cyan-400">Projeler</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6"></div>
            <p className="text-gray-300 text-lg">Geliştirdiğim bazı projeler</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={project.title}
                className="bg-slate-700 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-cyan-900/0 group-hover:bg-cyan-900/20 transition-colors duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2 text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 bg-cyan-900/30 text-cyan-400 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                    Detayları Gör
                    <ExternalLink className="ml-2" size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-cyan-400">İletişim</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6"></div>
            <p className="text-gray-300 text-lg">Benimle İletişime Geçin</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-3 rounded-full">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">E-posta</h3>
                  <a 
                    href="mailto:yilmaztolgaa17@gmail.com" 
                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
                  >
                    yilmaztolgaa17@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex space-x-6">
                <a 
                  href="https://github.com/TolgaYlmaz"
                  target='_blank' 
                  className="bg-slate-800 p-4 rounded-full hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 group"
                >
                  <Github className="text-white group-hover:scale-110 transition-transform duration-300" size={24} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/tolga-yilmaz-424b8b2a5/?trk=opento_sprofile_details"
                  target='_blank'
                  className="bg-slate-800 p-4 rounded-full hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 group"
                >
                  <Linkedin className="text-white group-hover:scale-110 transition-transform duration-300" size={24} />
                </a>
              </div>
            </div>
            
            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Adınız ve Soyadınız"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300 text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="user_email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300 text-white placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Mesajınız"
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors duration-300 text-white placeholder-gray-400 resize-none"
                  required
                ></textarea>
              </div>
              
              {submitStatus.message && (
                <div className={`p-3 rounded-lg text-center ${
                  submitStatus.success 
                    ? 'bg-green-900/30 text-green-400' 
                    : 'bg-red-900/30 text-red-400'
                }`}>
                  {submitStatus.message}
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/25 ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 py-8 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gray-400">
            © 2024 Tolga Yılmaz. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;