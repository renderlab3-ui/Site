import React, { useState, useEffect } from 'react';
import { MessageCircle, Video, Palette, Sparkles, Mail, User, MessageSquare, Send, X, Users } from 'lucide-react';
import logo from './assets/logo.png'

export default function RenderLabSite() {
  const [activeSection, setActiveSection] = useState('sobre');
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });
  const [isVisible, setIsVisible] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // SUBSTITUA 'SEU_FORM_ID' pelo ID do seu formulário Formspree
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
        alert(`Mensagem enviada com sucesso, ${formData.nome}! Em breve entraremos em contato.`);
        setFormData({ nome: '', email: '', mensagem: '' });
      } else {
        alert('Ops! Algo deu errado. Tente novamente.');
      }
    } catch (error) {
      console.error('Erro ao enviar:', error);
      alert('Erro ao enviar mensagem. Verifique sua conexão.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/554792168315?text=Olá! Gostaria de solicitar um orçamento.', '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/20 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="RenderLab Logo" 
                className="w-10 h-10 rounded-lg object-contain"
              />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                  RenderLab
                </h1>
                <p className="text-xs text-gray-400">Edição de vídeo profissional</p>
              </div>
            </div>
            
            <div className="hidden md:flex gap-8">
              <button
                onClick={() => setShowModal(true)}
                className="text-sm font-medium uppercase tracking-wider transition-all duration-300 hover:text-cyan-400 text-gray-400 flex items-center gap-2"
              >
                <Users className="w-4 h-4" />
                Quem Somos
              </button>
              {[
                { id: 'sobre', label: 'sobre' },
                { id: 'servicos', label: 'serviços' },
                { id: 'portfolio', label: 'portfólio' },
                { id: 'contato', label: 'contato' }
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
            </div>
          </div>
        </div>
      </nav>

      {/* MODAL QUEM SOMOS */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-fadeIn">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-cyan-500/30 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-cyan-500/20 animate-scaleIn">
            
            {/* Header do Modal */}
            <div className="sticky top-0 bg-slate-950/95 backdrop-blur-xl border-b border-cyan-500/20 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                  Nossa História
                </h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-10 h-10 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500 rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <X className="w-5 h-5 text-red-400 group-hover:text-red-300" />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-8 space-y-8">
              
              {/* Seção 1 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">Como Tudo Começou</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  A <span className="text-cyan-400 font-semibold">RenderLab</span> nasceu da paixão de um grupo de criadores que acreditava
que cada vídeo tem o poder de contar uma história única. Somos um time formado por editores e designers que, ao longo dos anos, atuaram em diferentes áreas como televisão, canais de YouTube, produtoras e projetos independentes. Depois de muitas experiências, percebemos que juntos poderíamos criar a empresa de edição mais versátil do Brasil, unindo conhecimento técnico e criatividade em um só lugar.

A RenderLab surgiu em um pequeno espaço improvisado, onde trabalhávamos até tarde para entregar projetos que nos desafiavam e faziam nossa equipe crescer a cada dia. Foi nesse período que desenvolvemos nosso estilo, nossa organização e o jeito de trabalhar que carregamos até hoje.

Atualmente, quem chega até nós encontra uma equipe comprometida com a clareza da narrativa, com a estética e com o cuidado em cada frame. Nosso objetivo é transformar ideias em vídeos bem elaborados, diretos e visualmente marcantes. Aqui, tratamos cada projeto com atenção real, porque acreditamos que boas histórias merecem ser apresentadas da melhor forma possível.
                </p>
              </div>

              {/* Divisor */}
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              {/* Seção 2 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">Nossa Missão</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Transformar ideias em experiências audiovisuais memoráveis. Acreditamos que edição de vídeo 
                  não é apenas sobre cortar e colar, é sobre criar emoção, transmitir mensagens poderosas e 
                  elevar marcas através da arte da narrativa visual.
                </p>
              </div>

              {/* Divisor */}
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              {/* Seção 3 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">O Que Nos Diferencia</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all">
                    <h4 className="text-xl font-semibold text-cyan-300 mb-3">Versatilidade Total</h4>
                    <p className="text-gray-400">
                      Desde vídeos corporativos até conteúdo criativo para redes sociais — dominamos todos os estilos.
                    </p>
                  </div>
                  <div className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all">
                    <h4 className="text-xl font-semibold text-cyan-300 mb-3">Atenção aos Detalhes</h4>
                    <p className="text-gray-400">
                      Cada segundo conta. Trabalhamos com precisão milimétrica para garantir perfeição visual.
                    </p>
                  </div>
                  <div className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all">
                    <h4 className="text-xl font-semibold text-cyan-300 mb-3">Tecnologia de Ponta</h4>
                    <p className="text-gray-400">
                      Utilizamos as melhores ferramentas e técnicas para entregar resultados profissionais.
                    </p>
                  </div>
                  <div className="bg-slate-950/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/40 transition-all">
                    <h4 className="text-xl font-semibold text-cyan-300 mb-3">Paixão Genuína</h4>
                    <p className="text-gray-400">
                      Não é só trabalho — é amor pela arte audiovisual em cada projeto que tocamos.
                    </p>
                  </div>
                </div>
              </div>

              {/* Divisor */}
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

              {/* Seção 4 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-cyan-400">Hoje</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Hoje, a <span className="text-cyan-400 font-semibold">RenderLab</span> é reconhecida como uma das 
                  empresas de edição mais versáteis do Brasil. Atendemos clientes de diversos segmentos, sempre com 
                  o mesmo compromisso que tínhamos no início: entregar excelência e superar expectativas.
                </p>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">Faça Parte da Nossa História</h3>
                <p className="text-gray-300 mb-6">
                  Estamos prontos para transformar seu próximo projeto em algo extraordinário.
                </p>
                <button
                  onClick={() => {
                    setShowModal(false);
                    scrollToSection('contato');
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
                >
                  Entre em Contato
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* HERO + SOBRE */}
      <section
        id="sobre"
        className={`min-h-screen flex items-center justify-center px-6 pt-32 transition-all duration-1000 ${
          isVisible.sobre ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-5xl text-center space-y-8">
          <div className="inline-block">
            <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-6 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-cyan-400 font-medium">A empresa de edição mais versátil do Brasil</span>
            </div>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-bold leading-tight">
            Transformamos{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent animate-pulse">
              ideias
            </span>
            <br />em vídeos incríveis
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Na <span className="text-cyan-400 font-semibold">RenderLab</span>, unimos criatividade, técnica e precisão para transformar 
            vídeos comuns em obras audiovisuais que capturam atenção, comunicam emoção e elevam sua marca a outro nível.
          </p>

          <div className="flex gap-4 justify-center pt-8">
            <button
              onClick={() => scrollToSection('contato')}
              className="bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
            >
              Solicitar Orçamento
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="border-2 border-cyan-500/50 text-cyan-400 px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300"
            >
              Ver Portfólio
            </button>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section
        id="servicos"
        className={`min-h-screen flex items-center justify-center px-6 py-20 transition-all duration-1000 delay-200 ${
          isVisible.servicos ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-7xl w-full">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
              Nossos Serviços
            </h3>
            <p className="text-gray-400 text-lg">Soluções completas para suas necessidades audiovisuais</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Video,
                title: 'Edição Profissional',
                desc: 'Cortes precisos, transições fluidas e narrativa envolvente. Transformamos horas de conteúdo bruto em vídeos que prendem a atenção do início ao fim.',
                color: 'from-cyan-500 to-blue-500'
              },
              {
                icon: Palette,
                title: 'Versatilidade',
                desc: 'Edições em diferentes estilos, Engraçado? Empresarial? Informativo? você escolhe!',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Sparkles,
                title: 'Motion Design',
                desc: 'Animações sofisticadas, efeitos visuais impactantes e elementos gráficos que dão vida à sua marca e elevam o impacto do seu conteúdo.',
                color: 'from-orange-500 to-yellow-500'
              }
            ].map((service, i) => (
              <div
                key={i}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h4 className="text-2xl font-bold text-cyan-400 mb-4 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-gray-400 leading-relaxed">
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
        className={`min-h-screen flex items-center justify-center px-6 py-20 transition-all duration-1000 delay-300 ${
          isVisible.portfolio ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-[1600px] w-full">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
              Portfólio
            </h3>
            <p className="text-gray-400 text-lg">Veja nosso trabalho em ação</p>
          </div>

          <div className="relative rounded-3xl overflow-hidden border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 hover:border-cyan-400/60 hover:shadow-cyan-500/40 transition-all duration-500 group">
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
        className={`min-h-screen flex items-center justify-center px-6 py-20 transition-all duration-1000 delay-400 ${
          isVisible.contato ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-2xl w-full">
          <div className="text-center mb-12">
            <h3 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
              Entre em Contato
            </h3>
            <p className="text-gray-400 text-lg">Vamos transformar sua visão em realidade</p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-3xl p-8 space-y-6">
            <div className="relative">
              <User className="absolute left-4 top-4 w-5 h-5 text-cyan-400" />
              <input
                type="text"
                placeholder="Seu nome"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                required
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-4 top-4 w-5 h-5 text-cyan-400" />
              <input
                type="email"
                placeholder="Seu e-mail"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                required
              />
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-cyan-400" />
              <textarea
                placeholder="Sua mensagem"
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                rows={5}
                className="w-full bg-slate-950/50 border border-cyan-500/30 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all resize-none"
                required
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>Enviando...</>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Enviar Mensagem
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* BOTÃO WHATSAPP FLUTUANTE */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-8 right-8 bg-gradient-to-br from-green-500 to-green-600 text-white p-5 rounded-full shadow-2xl shadow-green-500/50 hover:scale-110 hover:shadow-green-500/70 transition-all duration-300 z-50 group animate-bounce"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Fale conosco no WhatsApp
        </span>
      </button>

      {/* FOOTER */}
      <footer className="border-t border-cyan-500/20 py-8 text-center text-gray-400 text-sm">
        <p>
          © 2025 <span className="text-cyan-400 font-bold">RenderLab</span> — A empresa de edição mais versátil do Brasil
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