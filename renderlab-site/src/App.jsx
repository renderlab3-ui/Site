import React, { useState, useEffect } from 'react';
import { MessageCircle, Video, Palette, Sparkles, Mail, User, MessageSquare, Send, X, Users, Globe, Menu } from 'lucide-react';
import logo from './assets/logo.png'

export default function RenderLabSite() {
  const [activeSection, setActiveSection] = useState('sobre');
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });
  const [isVisible, setIsVisible] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [language, setLanguage] = useState('pt'); // 'pt' ou 'en'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Textos em português e inglês
  const translations = {
    pt: {
      nav: {
        whoWeAre: 'Quem Somos',
        about: 'sobre',
        services: 'serviços',
        portfolio: 'portfólio',
        contact: 'contato'
      },
      subtitle: 'Edição de vídeo profissional',
      tagline: 'A empresa de edição mais versátil do Brasil',
      hero: {
        title1: 'Transformamos',
        title2: 'ideias',
        title3: 'em vídeos incríveis',
        description: 'Na RenderLab, unimos criatividade, técnica e precisão para transformar vídeos comuns em obras audiovisuais que capturam atenção, comunicam emoção e elevam sua marca a outro nível.',
        cta1: 'Solicitar Orçamento',
        cta2: 'Ver Portfólio'
      },
      services: {
        title: 'Nossos Serviços',
        subtitle: 'Soluções completas para suas necessidades audiovisuais',
        service1: {
          title: 'Edição Profissional',
          desc: 'Cortes precisos, transições fluidas e narrativa envolvente. Transformamos horas de conteúdo bruto em vídeos que prendem a atenção do início ao fim.'
        },
        service2: {
          title: 'Versatilidade',
          desc: 'Edições em diferentes estilos, Engraçado? Empresarial? Informativo? você escolhe!'
        },
        service3: {
          title: 'Motion Design',
          desc: 'Animações sofisticadas, efeitos visuais impactantes e elementos gráficos que dão vida à sua marca e elevam o impacto do seu conteúdo.'
        }
      },
      portfolio: {
        title: 'Portfólio',
        subtitle: 'Veja nosso trabalho em ação'
      },
      contact: {
        title: 'Entre em Contato',
        subtitle: 'Vamos transformar sua visão em realidade',
        namePlaceholder: 'Seu nome',
        emailPlaceholder: 'Seu e-mail',
        messagePlaceholder: 'Sua mensagem',
        sendButton: 'Enviar Mensagem',
        sending: 'Enviando...',
        successMessage: 'Mensagem enviada com sucesso, {nome}! Em breve entraremos em contato.',
        errorMessage: 'Ops! Algo deu errado. Tente novamente.'
      },
      whatsapp: 'Fale conosco no WhatsApp',
      footer: 'A empresa de edição mais versátil do Brasil',
      modal: {
        title: 'Nossa História',
        section1: {
          title: 'Como Tudo Começou',
          text: 'A RenderLab nasceu da paixão de um grupo de criadores que acreditava que cada vídeo tem o poder de contar uma história única. Somos um time formado por editores e designers que, ao longo dos anos, atuaram em diferentes áreas como televisão, canais de YouTube, produtoras e projetos independentes. Depois de muitas experiências, percebemos que juntos poderíamos criar a empresa de edição mais versátil do Brasil, unindo conhecimento técnico e criatividade em um só lugar.\n\nA RenderLab surgiu em um pequeno espaço improvisado, onde trabalhávamos até tarde para entregar projetos que nos desafiavam e faziam nossa equipe crescer a cada dia. Foi nesse período que desenvolvemos nosso estilo, nossa organização e o jeito de trabalhar que carregamos até hoje.\n\nAtualmente, quem chega até nós encontra uma equipe comprometida com a clareza da narrativa, com a estética e com o cuidado em cada frame. Nosso objetivo é transformar ideias em vídeos bem elaborados, diretos e visualmente marcantes. Aqui, tratamos cada projeto com atenção real, porque acreditamos que boas histórias merecem ser apresentadas da melhor forma possível.'
        },
        section2: {
          title: 'Nossa Missão',
          text: 'Transformar ideias em experiências audiovisuais memoráveis. Acreditamos que edição de vídeo não é apenas sobre cortar e colar, é sobre criar emoção, transmitir mensagens poderosas e elevar marcas através da arte da narrativa visual.'
        },
        section3: {
          title: 'O Que Nos Diferencia',
          items: [
            { title: 'Versatilidade Total', desc: 'Desde vídeos corporativos até conteúdo criativo para redes sociais — dominamos todos os estilos.' },
            { title: 'Atenção aos Detalhes', desc: 'Cada segundo conta. Trabalhamos com precisão milimétrica para garantir perfeição visual.' },
            { title: 'Tecnologia de Ponta', desc: 'Utilizamos as melhores ferramentas e técnicas para entregar resultados profissionais.' },
            { title: 'Paixão Genuína', desc: 'Não é só trabalho — é amor pela arte audiovisual em cada projeto que tocamos.' }
          ]
        },
        section4: {
          title: 'Hoje',
          text: 'Hoje, a RenderLab é reconhecida como uma das empresas de edição mais versáteis do Brasil. Atendemos clientes de diversos segmentos, sempre com o mesmo compromisso que tínhamos no início: entregar excelência e superar expectativas.'
        },
        cta: {
          title: 'Faça Parte da Nossa História',
          subtitle: 'Estamos prontos para transformar seu próximo projeto em algo extraordinário.',
          button: 'Entre em Contato'
        }
      }
    },
    en: {
      nav: {
        whoWeAre: 'Who We Are',
        about: 'about',
        services: 'services',
        portfolio: 'portfolio',
        contact: 'contact'
      },
      subtitle: 'Professional video editing',
      tagline: "Brazil's most versatile editing company",
      hero: {
        title1: 'We transform',
        title2: 'ideas',
        title3: 'into amazing videos',
        description: 'At RenderLab, we combine creativity, technique, and precision to transform ordinary videos into audiovisual works that capture attention, communicate emotion, and elevate your brand to another level.',
        cta1: 'Request Quote',
        cta2: 'View Portfolio'
      },
      services: {
        title: 'Our Services',
        subtitle: 'Complete solutions for your audiovisual needs',
        service1: {
          title: 'Professional Editing',
          desc: 'Precise cuts, smooth transitions, and engaging narrative. We transform hours of raw content into videos that hold attention from start to finish.'
        },
        service2: {
          title: 'Versatility',
          desc: 'Editing in different styles. Funny? Corporate? Informative? You choose!'
        },
        service3: {
          title: 'Motion Design',
          desc: 'Sophisticated animations, impactful visual effects, and graphic elements that bring your brand to life and elevate your content impact.'
        }
      },
      portfolio: {
        title: 'Portfolio',
        subtitle: 'See our work in action'
      },
      contact: {
        title: 'Get In Touch',
        subtitle: "Let's turn your vision into reality",
        namePlaceholder: 'Your name',
        emailPlaceholder: 'Your email',
        messagePlaceholder: 'Your message',
        sendButton: 'Send Message',
        sending: 'Sending...',
        successMessage: 'Message sent successfully, {nome}! We will contact you soon.',
        errorMessage: 'Oops! Something went wrong. Please try again.'
      },
      whatsapp: 'Contact us on WhatsApp',
      footer: "Brazil's most versatile editing company",
      modal: {
        title: 'Our Story',
        section1: {
          title: 'How It All Started',
          text: 'RenderLab was born from the passion of a group of creators who believed that every video has the power to tell a unique story. We are a team of editors and designers who, over the years, have worked in different areas such as television, YouTube channels, production companies, and independent projects. After many experiences, we realized that together we could create the most versatile editing company in Brazil, combining technical knowledge and creativity in one place.\n\nRenderLab emerged in a small improvised space, where we worked late to deliver projects that challenged us and made our team grow every day. It was during this period that we developed our style, our organization, and the way of working that we carry to this day.\n\nCurrently, those who come to us find a team committed to narrative clarity, aesthetics, and care in every frame. Our goal is to transform ideas into well-crafted, direct, and visually striking videos. Here, we treat each project with real attention, because we believe that good stories deserve to be presented in the best possible way.'
        },
        section2: {
          title: 'Our Mission',
          text: 'Transform ideas into memorable audiovisual experiences. We believe that video editing is not just about cutting and pasting — it is about creating emotion, transmitting powerful messages, and elevating brands through the art of visual storytelling.'
        },
        section3: {
          title: 'What Sets Us Apart',
          items: [
            { title: 'Total Versatility', desc: 'From corporate videos to creative content for social media — we master all styles.' },
            { title: 'Attention to Detail', desc: 'Every second counts. We work with millimetric precision to ensure visual perfection.' },
            { title: 'Cutting-Edge Technology', desc: 'We use the best tools and techniques to deliver professional results.' },
            { title: 'Genuine Passion', desc: "It's not just work — it's love for audiovisual art in every project we touch." }
          ]
        },
        section4: {
          title: 'Today',
          text: 'Today, RenderLab is recognized as one of the most versatile editing companies in Brazil. We serve clients from various segments, always with the same commitment we had at the beginning: delivering excellence and exceeding expectations.'
        },
        cta: {
          title: 'Be Part of Our Story',
          subtitle: 'We are ready to transform your next project into something extraordinary.',
          button: 'Get In Touch'
        }
      }
    }
  };

  const t = translations[language];

  // Animação de scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setMobileMenuOpen(false); // Fecha menu mobile ao clicar
  };

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/myzojzjk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          mensagem: formData.mensagem
        })
      });

      if (response.ok) {
        alert(t.contact.successMessage.replace('{nome}', formData.nome));
        setFormData({ nome: '', email: '', mensagem: '' });
      } else {
        alert(t.contact.errorMessage);
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      alert(t.contact.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = language === 'pt' 
      ? 'Olá! Gostaria de solicitar um orçamento.' 
      : 'Hello! I would like to request a quote.';
    window.open(`https://wa.me/554792168315?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/20 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="RenderLab Logo" 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-contain"
              />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                  RenderLab
                </h1>
                <p className="text-[10px] sm:text-xs text-gray-400">{t.subtitle}</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6 lg:gap-8 items-center">
              <button
                onClick={() => setShowModal(true)}
                className="text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:text-cyan-400 text-gray-400 flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                {t.nav.whoWeAre}
              </button>
              {[
                { id: 'sobre', label: t.nav.about },
                { id: 'servicos', label: t.nav.services },
                { id: 'portfolio', label: t.nav.portfolio },
                { id: 'contato', label: t.nav.contact }
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:text-cyan-400 ${
                    activeSection === section.id ? 'text-cyan-400' : 'text-gray-400'
                  }`}
                >
                  {section.label}
                </button>
              ))}
              
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-full transition-all duration-300 group"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-semibold text-cyan-400">
                  {language === 'pt' ? 'EN' : 'PT'}
                </span>
              </button>
            </div>

            {/* Mobile Menu Button + Language Toggle */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full transition-all"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-xs font-semibold text-cyan-400">
                  {language === 'pt' ? 'EN' : 'PT'}
                </span>
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-cyan-400 p-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-cyan-500/20 pt-4">
              <button
                onClick={() => {
                  setShowModal(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-wider text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                {t.nav.whoWeAre}
              </button>
              {[
                { id: 'sobre', label: t.nav.about },
                { id: 'servicos', label: t.nav.services },
                { id: 'portfolio', label: t.nav.portfolio },
                { id: 'contato', label: t.nav.contact }
              ].map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium uppercase tracking-wider transition-all rounded-lg ${
                    activeSection === section.id 
                      ? 'text-cyan-400 bg-cyan-500/10' 
                      : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* MODAL QUEM SOMOS */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-cyan-500/30 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-cyan-500/20 animate-scaleIn">
            
            <div className="sticky top-0 bg-slate-950/95 backdrop-blur-xl border-b border-cyan-500/20 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                  {t.modal.title}
                </h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-10 h-10 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500 rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <X className="w-5 h-5 text-red-400 group-hover:text-red-300" />
              </button>
            </div>

            <div className="p-8 space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">{t.modal.section1.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                  {t.modal.section1.text}
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">{t.modal.section2.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {t.modal.section2.text}
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">{t.modal.section3.title}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {t.modal.section3.items.map((item, i) => (
                    <div key={i} className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all">
                      <h4 className="text-xl font-semibold text-cyan-300 mb-3">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">{t.modal.section4.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {t.modal.section4.text}
                </p>
              </div>

              <div className="bg-gradient-to-r from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">{t.modal.cta.title}</h3>
                <p className="text-gray-300 mb-6">{t.modal.cta.subtitle}</p>
                <button
                  onClick={() => {
                    setShowModal(false);
                    scrollToSection('contato');
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
                >
                  {t.modal.cta.button}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HERO + SOBRE */}
      <section
        id="sobre"
        className={`min-h-screen flex items-center justify-center px-4 sm:px-6 pt-32 sm:pt-40 transition-all duration-1000 ${
          isVisible.sobre ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl text-center space-y-6 sm:space-y-8">
          <div className="inline-block">
            <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 sm:px-6 py-2 mb-6 sm:mb-8">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm text-cyan-400 font-medium">{t.tagline}</span>
            </div>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight px-2">
            {t.hero.title1}{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent animate-pulse">
              {t.hero.title2}
            </span>
            <br />{t.hero.title3}
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed px-4">
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-6 sm:pt-8 px-4">
            <button
              onClick={() => scrollToSection('contato')}
              className="bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
            >
              {t.hero.cta1}
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="border-2 border-cyan-500/50 text-cyan-400 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300"
            >
              {t.hero.cta2}
            </button>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section
        id="servicos"
        className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 transition-all duration-1000 delay-200 ${
          isVisible.servicos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl w-full">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent px-4">
              {t.services.title}
            </h3>
            <p className="text-gray-400 text-base sm:text-lg px-4">{t.services.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Video,
                title: t.services.service1.title,
                desc: t.services.service1.desc,
                color: 'from-cyan-500 to-blue-500'
              },
              {
                icon: Palette,
                title: t.services.service2.title,
                desc: t.services.service2.desc,
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Sparkles,
                title: t.services.service3.title,
                desc: t.services.service3.desc,
                color: 'from-orange-500 to-yellow-500'
              }
            ].map((service, i) => (
              <div
                key={i}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 sm:p-8 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:rotate-12 transition-transform duration-500`}>
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                
                <h4 className="text-xl sm:text-2xl font-bold text-cyan-400 mb-3 sm:mb-4 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                  {service.desc}
                </p>

                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFÓLIO */}
      <section
        id="portfolio"
        className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 transition-all duration-1000 delay-300 ${
          isVisible.portfolio ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1600px] w-full">
          <div className="text-center mb-12 sm:mb-16">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent px-4">
              {t.portfolio.title}
            </h3>
            <p className="text-gray-400 text-base sm:text-lg px-4">{t.portfolio.subtitle}</p>
          </div>

          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 hover:border-cyan-400/60 hover:shadow-cyan-500/40 transition-all duration-500 group">
            <div className="relative w-full pb-[56.25%]">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/SbNceADGeGI"
                title="Portfólio RenderLab"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 transition-all duration-1000 delay-400 ${
          isVisible.contato ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent px-4">
              {t.contact.title}
            </h3>
            <p className="text-gray-400 text-base sm:text-lg px-4">{t.contact.subtitle}</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-5 sm:space-y-6">
            <div className="relative">
              <User className="absolute left-3 sm:left-4 top-3 sm:top-4 w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
              <input
                type="text"
                placeholder={t.contact.namePlaceholder}
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 sm:left-4 top-3 sm:top-4 w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
              <input
                type="email"
                placeholder={t.contact.emailPlaceholder}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                required
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-3 sm:left-4 top-3 sm:top-4 w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
              <textarea
                placeholder={t.contact.messagePlaceholder}
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                rows={5}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all resize-none"
                required
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>{t.contact.sending}</>
              ) : (
                <>
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t.contact.sendButton}
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* BOTÃO WHATSAPP FLUTUANTE */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-gradient-to-br from-green-500 to-green-600 text-white p-4 sm:p-5 rounded-full shadow-2xl shadow-green-500/50 hover:scale-110 hover:shadow-green-500/70 transition-all duration-300 z-50 group animate-bounce"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
        <span className="hidden sm:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {t.whatsapp}
        </span>
      </button>

      {/* FOOTER */}
      <footer className="border-t border-cyan-500/20 py-6 sm:py-8 text-center text-gray-400 text-xs sm:text-sm px-4">
        <p>
          © 2025 <span className="text-cyan-400 font-bold">RenderLab</span> — {t.footer}
        </p>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}