import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Camera,
  MapPin,
  Clock,
  MessageCircle,
  Menu,
  X,
  ArrowLeft,
  CalendarHeart
} from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const servicesList = [
  { name: "Alongamento em Gel", desc: "Técnica focada na durabilidade e aspecto natural, modelada sob medida.", time: "2h30", price: "R$ 180" },
  { name: "Fibra de Vidro", desc: "Resistência extrema com fios de fibra, ideal para quem busca unhas longas.", time: "3h00", price: "R$ 200" },
  { name: "Banho de Gel", desc: "Proteção em gel sobre a unha natural para evitar quebras e descamação.", time: "1h30", price: "R$ 120" },
  { name: "Esmaltação em Gel", desc: "Cor perfeita por até 21 dias sem descascar ou perder o brilho.", time: "1h00", price: "R$ 80" },
  { name: "Nail Art Premium", desc: "Designs exclusivos, minimalistas ou detalhados, desenhados à mão.", time: "+30min", price: "A partir de R$ 20" },
];

function BookingView({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-base py-12 px-6 md:px-12"
    >
      <div className="container mx-auto max-w-5xl">
        <button
          onClick={onBack}
          className="flex items-center text-text-muted hover:text-highlight transition-colors mb-12 uppercase tracking-widest text-xs font-medium"
        >
          <ArrowLeft size={16} className="mr-2" /> Voltar ao Início
        </button>

        <div className="text-center mb-16">
          <CalendarHeart size={48} strokeWidth={1} className="mx-auto text-highlight mb-6" />
          <span className="text-highlight uppercase tracking-[0.2em] text-sm block mb-4">Escolha o seu momento</span>
          <h1 className="text-4xl md:text-6xl font-serif mb-6 text-text-main">Agende seu Horário</h1>
          <p className="text-text-muted font-light max-w-xl mx-auto">
            Selecione o serviço desejado abaixo para ser redirecionada ao nosso WhatsApp, onde finalizaremos o agendamento do seu horário.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-details/20 flex flex-col h-full group"
            >
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-details/30">
                <h3 className="text-xl font-serif text-text-main group-hover:text-highlight transition-colors">{service.name}</h3>
                <span className="text-xs font-light text-text-muted whitespace-nowrap ml-4 bg-secondary/50 px-2 py-1 rounded-full">{service.time}</span>
              </div>
              <p className="text-text-muted font-light leading-relaxed mb-8 flex-grow text-sm">{service.desc}</p>

              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-text-muted">Valor base</span>
                  <span className="text-lg font-medium text-text-main">{service.price}</span>
                </div>
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário para: ${service.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-text-main text-white py-3 rounded-full text-center uppercase tracking-widest text-xs hover:bg-highlight transition-colors"
                >
                  Agendar Este Serviço
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function HomeView({ onBooking }: { onBooking: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Início', 'Sobre', 'Portfólio', 'Localização'];

  return (
    <>
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl tracking-widest text-text-main">
            TEMPLATE SITE
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm tracking-widest uppercase text-text-main hover:text-highlight transition-colors">
                {link}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <button onClick={onBooking} className="border border-highlight text-highlight px-6 py-2 rounded-full text-sm uppercase tracking-widest hover:bg-highlight hover:text-white transition-all duration-300">
              Agendar Horário
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-text-main" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-base flex flex-col items-center justify-center space-y-8 glass">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-text-main"
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => { setMobileMenuOpen(false); onBooking(); }}
            className="text-highlight border-b border-highlight pb-1 uppercase tracking-widest text-sm"
          >
            Agendar Horário
          </button>
        </div>
      )}

      {/* TRULY BEAUTIFUL EDITORIAL HERO */}
      <section id="início" className="relative min-h-screen bg-[#F4F0EB] flex items-center pt-28 pb-12 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10 h-full">
          <div className="flex flex-col lg:flex-row items-center h-full gap-16 lg:gap-0">

            {/* Left Content */}
            <div className="w-full lg:w-5/12 flex flex-col justify-center relative z-30 lg:pr-10 order-2 lg:order-1 mt-4 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="w-12 h-[1px] bg-highlight"></div>
                <span className="uppercase tracking-[0.3em] text-xs font-medium text-highlight">Estúdio Premium</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                className="text-[3.5rem] sm:text-[4.5rem] md:text-[5.5rem] leading-[1.05] font-serif text-text-main mb-8"
              >
                Detalhes<br />
                <span className="italic font-light text-text-muted">que inspiram</span><br />
                beleza.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-text-muted text-base md:text-lg font-light mb-12 max-w-sm leading-relaxed"
              >
                Um espaço dedicado a transformar suas unhas em verdadeiras obras de arte, com técnicas exclusivas e atendimento personalizado.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <button onClick={onBooking} className="bg-text-main text-white px-8 py-4 rounded-full uppercase tracking-widest text-[11px] font-medium hover:bg-highlight hover:shadow-xl hover:shadow-highlight/20 transition-all duration-500 w-full sm:w-auto">
                  Agendar Experiência
                </button>
              </motion.div>
            </div>

            {/* Right Image Container */}
            <div className="w-full lg:w-7/12 relative h-[55vh] lg:h-[80vh] order-1 lg:order-2 flex justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, clipPath: 'inset(10% 10% 10% 10% round 3rem)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 3rem)' }}
                transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
                className="relative w-full lg:w-[115%] h-full right-0 lg:-right-12 xl:-right-20 shadow-2xl overflow-hidden"
              >
                <img
                  src="/hero_main_elegant.png"
                  alt="Unhas Premium"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
              </motion.div>

              {/* Floating element overlapping image and text */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute -bottom-8 lg:bottom-16 -left-4 lg:-left-16 bg-white/85 backdrop-blur-md p-6 rounded-[2rem] shadow-xl border border-white/50 flex items-center gap-5 max-w-[280px] z-40"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-highlight font-serif text-xl italic">K</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-highlight2 mb-1 font-medium">Qualidade</p>
                  <p className="text-sm font-serif text-text-main leading-tight">Acabamento impecável em cada detalhe.</p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-16 md:py-32 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6 md:gap-8">
            <div>
              <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-medium text-highlight mb-4 block">Nosso Padrão</span>
              <h2 className="text-4xl md:text-5xl font-serif text-text-main leading-tight">A Excelência em <br /><span className="italic text-text-muted">cada detalhe</span></h2>
            </div>
            <p className="text-text-muted font-light max-w-sm text-sm md:text-base">Elevamos o padrão do cuidado com as unhas, oferecendo uma experiência que une saúde, beleza e sofisticação.</p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10 md:gap-y-16"
          >
            {[
              {
                title: "Atendimento Exclusivo",
                desc: "Consultoria personalizada para entender seu estilo e a saúde das suas unhas."
              },
              {
                title: "Materiais Premium",
                desc: "Trabalhamos apenas com as melhores marcas globais para garantir durabilidade e brilho."
              },
              {
                title: "Biossegurança",
                desc: "Protocolos rigorosos de esterilização em autoclave para sua total segurança."
              },
              {
                title: "Ambiente Boutique",
                desc: "Um espaço projetado para o seu conforto, perfeito para relaxar e se desconectar."
              }
            ].map((benefit, i) => (
              <motion.div key={i} variants={fadeIn} className="group relative pt-6 md:pt-8 border-t border-details/50 hover:border-highlight2 transition-colors duration-500">
                <div className="absolute -top-5 md:-top-6 left-0 bg-white pr-3 md:pr-6">
                  <span className="font-serif text-4xl md:text-5xl text-details group-hover:text-highlight2 transition-colors duration-500">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-serif text-text-main mb-2 md:mb-3 mt-1 md:mt-2 group-hover:text-highlight transition-colors">{benefit.title}</h3>
                <p className="text-sm text-text-muted font-light leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="sobre" className="py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-[2.5rem] relative z-10 shadow-2xl shadow-primary/10">
                <img src="/about.png" alt="A Profissional" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-10 -left-6 w-full h-full border border-primary/30 rounded-[2.5rem] -z-10"></div>
              <div className="absolute -bottom-10 -right-6 w-48 h-48 bg-secondary rounded-full -z-10 blur-3xl"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/2"
            >
              <span className="text-highlight uppercase tracking-[0.2em] text-sm block mb-4">A Especialista</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">Prazer, eu sou <span className="italic text-gradient">Isabella</span>.</h2>
              <p className="text-text-muted mb-6 leading-relaxed font-light">
                Com mais de 5 anos de experiência no mercado de beleza, criei este espaço para mulheres que buscam não apenas unhas feitas, mas uma verdadeira experiência de cuidado e luxo.
              </p>
              <p className="text-text-muted mb-10 leading-relaxed font-light">
                Minha filosofia de trabalho é baseada na saúde das unhas e na personalização de cada atendimento. Utilizo técnicas modernas e os melhores produtos do mercado para garantir durabilidade e beleza natural.
              </p>

              <div className="grid grid-cols-2 gap-8 border-t border-details pt-8">
                <div>
                  <h4 className="text-3xl font-serif text-highlight mb-2">+500</h4>
                  <p className="text-xs uppercase tracking-widest text-text-muted">Clientes Atendidas</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-highlight mb-2">+1000</h4>
                  <p className="text-xs uppercase tracking-widest text-text-muted">Procedimentos</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES HIGHLIGHT (CIRCULAR IMAGES MARQUEE) */}
      <section className="py-24 md:py-32 bg-secondary/20 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 text-center mb-16">
          <span className="text-highlight uppercase tracking-[0.2em] text-sm block mb-4">Tudo que você precisa</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl">Nossas Especialidades</h2>
        </div>

        <div className="w-full relative flex overflow-x-hidden">
          {/* Marquee Track 1 */}
          <motion.div
            className="flex gap-8 md:gap-12 whitespace-nowrap min-w-max pr-8 md:pr-12"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[
              { img: "/service-1.jpg", title: "Alongamento em Gel" },
              { img: "/portfolio-1.png", title: "Banho de Gel" },
              { img: "/service-2.png", title: "Esmaltação em Gel" },
              { img: "/portfolio-1.png", title: "Nail Art" },
              { img: "/service-1.jpg", title: "Spa das Mãos" },
              { img: "/service-2.png", title: "Manutenção" },
            ].map((service, idx) => (
              <div key={`m1-${idx}`} className="flex flex-col items-center group cursor-pointer w-40 md:w-56 flex-shrink-0" onClick={onBooking}>
                <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl shadow-primary/10 group-hover:scale-105 transition-transform duration-500">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-text-main group-hover:text-highlight transition-colors whitespace-normal text-center">{service.title}</h3>
              </div>
            ))}
          </motion.div>

          {/* Marquee Track 2 */}
          <motion.div
            className="flex gap-8 md:gap-12 whitespace-nowrap min-w-max pr-8 md:pr-12"
            animate={{ x: ["0%", "-100%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[
              { img: "/service-1.jpg", title: "Alongamento em Gel" },
              { img: "/portfolio-1.png", title: "Banho de Gel" },
              { img: "/service-2.png", title: "Esmaltação em Gel" },
              { img: "/portfolio-1.png", title: "Nail Art" },
              { img: "/service-1.jpg", title: "Spa das Mãos" },
              { img: "/service-2.png", title: "Manutenção" },
            ].map((service, idx) => (
              <div key={`m2-${idx}`} className="flex flex-col items-center group cursor-pointer w-40 md:w-56 flex-shrink-0" onClick={onBooking}>
                <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl shadow-primary/10 group-hover:scale-105 transition-transform duration-500">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-text-main group-hover:text-highlight transition-colors whitespace-normal text-center">{service.title}</h3>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <button onClick={onBooking} className="border border-highlight text-highlight px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-highlight hover:text-white transition-all duration-300">
            Ver todos os serviços
          </button>
        </div>
      </section>

      {/* PORTFOLIO GRID */}
      <section id="portfólio" className="py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-highlight uppercase tracking-[0.2em] text-sm block mb-4">Nossa Arte</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl">Portfólio</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 row-span-2 h-[600px] overflow-hidden rounded-[2rem] group shadow-sm">
              <img src="/portfolio-1.jpg" alt="Portfolio 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="h-[288px] overflow-hidden rounded-[2rem] group shadow-sm">
              <img src="/service-1.jpg" alt="Portfolio 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="h-[288px] overflow-hidden rounded-[2rem] group shadow-sm">
              <img src="/service-2.png" alt="Portfolio 3" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>
          <div className="text-center mt-12">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center text-sm uppercase tracking-widest hover:text-highlight transition-colors">
              Ver mais no Instagram <Camera size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* INFO & MAP */}
      <section id="localização" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h2 className="text-4xl font-serif mb-6">Visite Nosso Estúdio</h2>
                <p className="text-text-muted font-light leading-relaxed">
                  Um ambiente desenhado para o seu conforto, onde a sofisticação encontra o bem-estar.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-highlight mt-1 mr-4 shrink-0" size={20} />
                  <div>
                    <h4 className="font-medium text-text-main uppercase tracking-widest text-sm mb-1">Endereço</h4>
                    <p className="text-text-muted font-light">Av. ***, *** - ******<br />******, **</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="text-highlight mt-1 mr-4 shrink-0" size={20} />
                  <div>
                    <h4 className="font-medium text-text-main uppercase tracking-widest text-sm mb-1">Horário de Funcionamento</h4>
                    <p className="text-text-muted font-light">Segunda a Sexta: 09h às 19h<br />Sábado: 09h às 16h</p>
                  </div>
                </div>
              </div>

              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="inline-block bg-text-main text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-highlight transition-colors rounded-full">
                Abrir no Google Maps
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[500px] bg-secondary/50 rounded-[2rem] overflow-hidden shadow-xl shadow-primary/5"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d3657.197368565251!2d-46.65457222378875!3d-23.561332761596707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1718663849182!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-32 overflow-hidden text-center">
        <div className="absolute inset-0 z-0">
          <img src="/about.png" alt="Background" className="w-full h-full object-cover opacity-20 object-center" />
          <div className="absolute inset-0 bg-text-main/90 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-serif mb-6 max-w-3xl">
            Seu próximo alongamento começa aqui.
          </h2>
          <p className="text-white/80 font-light mb-10 max-w-2xl text-lg">
            Agende seu horário e viva uma experiência premium em Nail Design.
          </p>
          <button onClick={onBooking} className="bg-primary text-white px-10 py-5 rounded-full uppercase tracking-widest text-sm hover:bg-white hover:text-text-main transition-colors duration-300 shadow-xl shadow-primary/20">
            Agendar Meu Horário
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-text-main text-white/70 py-16 text-center md:text-left">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl tracking-widest text-white mb-6">TEMPLATE SITE</h3>
            <p className="font-light text-sm max-w-md">Elevando a arte do Nail Design com técnicas exclusivas, ambiente sofisticado e atendimento de alto padrão.</p>
          </div>
          <div>
            <h4 className="uppercase tracking-widest text-sm text-white mb-6">Links Rápidos</h4>
            <ul className="space-y-4 font-light text-sm">
              <li><a href="#início" className="hover:text-primary transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
              <li><button onClick={onBooking} className="hover:text-primary transition-colors">Serviços</button></li>
              <li><a href="#portfólio" className="hover:text-primary transition-colors">Portfólio</a></li>
            </ul>
          </div>
          <div>
            <h4 className="uppercase tracking-widest text-sm text-white mb-6">Contato</h4>
            <ul className="space-y-4 font-light text-sm">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start"><Camera size={16} className="mr-2" /> @....</a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start"><MessageCircle size={16} className="mr-2" /> (11) 99999-9999</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-xs font-light tracking-wide">
          <p>© 2026 TEMPLATE SITE. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </>
  );
}

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'booking'>('home');

  return (
    <div className="min-h-screen bg-base font-sans selection:bg-primary selection:text-white">
      <AnimatePresence mode="wait">
        {currentView === 'home' ? (
          <HomeView key="home" onBooking={() => setCurrentView('booking')} />
        ) : (
          <BookingView key="booking" onBack={() => setCurrentView('home')} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
