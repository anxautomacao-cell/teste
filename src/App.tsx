/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Thermometer, 
  Music, 
  Blinds, 
  Activity, 
  Lock, 
  Smartphone, 
  Cpu, 
  Wifi, 
  Eye, 
  CheckCircle2,
  Instagram,
  MessageCircle,
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  Network,
  Mic,
  Home,
  Info,
  Layout,
  Settings
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ANX_WHATSAPP = "https://api.whatsapp.com/message/7TLUDJCD2LWJK1?autoload=1&app_absent=0";
const ANX_INSTAGRAM = "https://www.instagram.com/anxtecnologia/";

const PROTOCOLS = [
  {
    id: 'cabeado',
    name: 'Cabeado',
    icon: Network,
    desc: 'Máxima estabilidade e velocidade. Ideal para infraestrutura crítica e dispositivos que exigem alta largura de banda sem interferências.'
  },
  {
    id: 'matter',
    name: 'Matter',
    icon: Zap,
    desc: 'O novo padrão universal. Garante que dispositivos de diferentes marcas funcionem juntos localmente, com segurança e simplicidade.'
  },
  {
    id: 'zigbee',
    name: 'Zigbee',
    icon: Cpu,
    desc: 'Baixo consumo e rede mesh. Perfeito para sensores e interruptores, criando uma rede robusta que se expande por toda a casa.'
  },
  {
    id: 'voz',
    name: 'Sistema de Voz',
    icon: Mic,
    desc: 'Controle natural e intuitivo. Integramos Alexa, Google Home ou Siri para que sua casa responda aos seus comandos de voz.'
  },
  {
    id: 'ha',
    name: 'Home Assistant',
    icon: Home,
    desc: 'O cérebro da sua casa. Processamento 100% local, privacidade absoluta e automações complexas que funcionam mesmo sem internet.'
  }
];

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [selectedProtocol, setSelectedProtocol] = React.useState<string | null>(null);

  useEffect(() => {
    // Global GSAP Config for Safari Mobile
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Hero Entrance Animation
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.2,
        force3D: true
      });

      gsap.from('.hero-sub', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.8,
        ease: 'power3.out',
        force3D: true
      });

      gsap.from('.hero-cta', {
        opacity: 0,
        scale: 0.9,
        duration: 1,
        delay: 1.2,
        ease: 'back.out(1.7)',
        force3D: true
      });

      // Section Reveals
      gsap.utils.toArray('.reveal').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'all',
          force3D: true
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-none bg-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="/logotipo.png" 
              alt="ANX Tecnologia & Automação" 
              className="h-10 md:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
            <a href="#diferenciais" className="hover:text-brand-accent transition-colors">Diferenciais</a>
            <a href="#servicos" className="hover:text-brand-accent transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-brand-accent transition-colors">Sobre</a>
            <a href={ANX_WHATSAPP} target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 bg-white text-black rounded-full hover:bg-brand-accent hover:text-white transition-all duration-300 flex items-center gap-2">
              Consultoria <ArrowUpRight size={16} />
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-brand-bg border-b border-white/10 p-6 flex flex-col gap-4"
          >
            <a href="#diferenciais" onClick={() => setIsMenuOpen(false)}>Diferenciais</a>
            <a href="#servicos" onClick={() => setIsMenuOpen(false)}>Serviços</a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)}>Sobre</a>
            <a href={ANX_WHATSAPP} className="bg-white text-black p-3 rounded-xl text-center font-bold">Falar com Especialista</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Home Automation" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-transparent to-brand-bg" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-semibold tracking-widest uppercase text-brand-accent"
          >
            <Zap size={14} /> O Futuro do Morar é Agora
          </motion.div>
          
          <h1 className="hero-title text-4xl md:text-8xl lg:text-9xl font-bold leading-[1.1] md:leading-[0.9] mb-8 text-gradient tracking-tighter">
            Mais Inteligência <br />
            <span className="text-brand-accent">Para o seu Lar.</span>
          </h1>
          
          <p className="hero-sub max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10 font-light leading-relaxed">
            Projetamos lares que respiram inovação. Automação invisível, robusta e personalizada para elevar sua qualidade de vida.
          </p>
          
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={ANX_WHATSAPP} 
              className="group relative px-10 py-5 bg-brand-accent text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(56,182,255,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Iniciar Projeto <ChevronRight size={20} />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a 
              href="#servicos" 
              className="px-10 py-5 glass rounded-full font-bold text-lg hover:bg-white/10 transition-all"
            >
              Ver Soluções
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-px h-12 bg-gradient-to-b from-brand-accent to-transparent" />
        </motion.div>
      </section>

      {/* Authority Marquee */}
      <section className="py-8 md:py-12 border-y border-white/5 bg-white/[0.02] overflow-hidden">
        <div className="marquee-track flex gap-10 md:gap-20 items-center whitespace-nowrap">
          {[
            "ZIGBEE CERTIFIED", "MATTER READY", "APPLE HOMEKIT", "GOOGLE HOME", "ALEXA INTEGRATED", 
            "HOME ASSISTANT", "Z-WAVE", "WI-FI 6", "KNX SOLUTIONS", "CONTROL4 COMPATIBLE"
          ].map((tech, i) => (
            <span key={i} className="text-lg md:text-2xl font-mono font-medium text-white/20 uppercase tracking-[0.3em]">
              {tech}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {[
            "ZIGBEE CERTIFIED", "MATTER READY", "APPLE HOMEKIT", "GOOGLE HOME", "ALEXA INTEGRATED", 
            "HOME ASSISTANT", "Z-WAVE", "WI-FI 6", "KNX SOLUTIONS", "CONTROL4 COMPATIBLE"
          ].map((tech, i) => (
            <span key={`dup-${i}`} className="text-lg md:text-2xl font-mono font-medium text-white/20 uppercase tracking-[0.3em]">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Diferenciais (Bento Grid) */}
      <section id="diferenciais" className="py-20 md:py-32 px-6 max-w-7xl mx-auto" ref={bentoRef}>
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-6xl font-bold mb-6">Por que a ANX?</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">Tecnologia de ponta sem as amarras de fabricantes tradicionais.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Liberdade Total */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bento-item md:col-span-2 bento-card flex flex-col justify-between group will-change-transform"
          >
            <div>
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-14 h-14 rounded-2xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform"
              >
                <Cpu size={28} />
              </motion.div>
              <h3 className="text-3xl font-bold mb-4">Liberdade Total</h3>
              <p className="text-white/60 leading-relaxed max-w-xl">
                Integre dispositivos de qualquer marca (Zigbee, Matter, Apple, Google) em um único ecossistema, sem ficar preso a fabricantes tradicionais.
              </p>
            </div>
            <div className="mt-12 flex gap-4 overflow-hidden">
              <div className="px-4 py-2 glass rounded-full text-[10px] font-mono tracking-widest">ZIGBEE</div>
              <div className="px-4 py-2 glass rounded-full text-[10px] font-mono tracking-widest">MATTER</div>
              <div className="px-4 py-2 glass rounded-full text-[10px] font-mono tracking-widest">Z-WAVE</div>
            </div>
          </motion.div>

          {/* Card 2: Privacidade */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bento-item bento-card group will-change-transform"
          >
            <motion.div 
              animate={{ rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6 group-hover:rotate-12 transition-transform"
            >
              <ShieldCheck size={24} />
            </motion.div>
            <h3 className="text-xl font-bold mb-3">Privacidade & Offline</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Processamento 100% local. Sua casa funciona sem internet e seus dados nunca saem da sua rede.
            </p>
          </motion.div>

          {/* Card 3: Resposta Instantânea */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bento-item bento-card group will-change-transform"
          >
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6 group-hover:scale-110 transition-transform"
            >
              <Zap size={24} />
            </motion.div>
            <h3 className="text-xl font-bold mb-3">Resposta Instantânea</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Sem atraso de nuvem. O acionamento de luzes e cenas é imediato, garantindo uma experiência fluida e premium.
            </p>
          </motion.div>

          {/* Card 4: Interfaces */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bento-item bento-card group will-change-transform"
          >
            <motion.div 
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6 group-hover:translate-x-1 transition-transform"
            >
              <Layout size={24} />
            </motion.div>
            <h3 className="text-xl font-bold mb-3">Interfaces Exclusivas</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Dashboards sob medida com plantas 3D e controles simplificados para toda a família e funcionários.
            </p>
          </motion.div>

          {/* Card 5: Automações */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="bento-item bento-card group will-change-transform"
          >
            <motion.div 
              animate={{ rotate: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-6 group-hover:rotate-[-12deg] transition-transform"
            >
              <Settings size={24} />
            </motion.div>
            <h3 className="text-xl font-bold mb-3">Automações Profundas</h3>
            <p className="text-sm text-white/50 leading-relaxed">
              Regras avançadas que integram sensores críticos para ações automáticas e preventivas em tempo real.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 text-center">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {PROTOCOLS.map((proto) => (
              <button
                key={proto.id}
                onClick={() => setSelectedProtocol(selectedProtocol === proto.id ? null : proto.id)}
                className={`flex items-center gap-2 px-5 py-3 glass rounded-2xl border-white/5 transition-all duration-300 ${
                  selectedProtocol === proto.id 
                    ? 'bg-brand-accent/20 border-brand-accent/40 scale-105 opacity-100' 
                    : 'opacity-60 hover:opacity-100 hover:bg-white/5'
                }`}
              >
                <proto.icon size={20} className={selectedProtocol === proto.id ? 'text-brand-accent' : 'text-white/60'} />
                <span className="text-xs font-bold tracking-widest uppercase">{proto.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[6rem] max-w-2xl mx-auto relative">
            <AnimatePresence mode="wait">
              {selectedProtocol ? (
                <motion.div
                  key={selectedProtocol}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass p-6 rounded-2xl border-brand-accent/30 flex items-start gap-4 text-left shadow-lg shadow-brand-accent/5"
                >
                  <div className="mt-1 text-brand-accent shrink-0">
                    <Info size={20} />
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {PROTOCOLS.find(p => p.id === selectedProtocol)?.desc}
                  </p>
                </motion.div>
              ) : (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-white/30 uppercase tracking-[0.2em] mt-4"
                >
                  Clique nos sistemas para saber mais
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Serviços / Soluções */}
      <section id="servicos" className="py-20 md:py-32 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-6xl font-bold mb-6">Soluções Integradas</h2>
              <p className="text-white/50">A tecnologia trabalhando nos bastidores para elevar sua qualidade de vida.</p>
            </div>
            <a href={ANX_WHATSAPP} className="mt-6 md:mt-0 flex items-center gap-2 text-brand-accent font-bold hover:gap-4 transition-all">
              Ver todos os serviços <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: <Zap />, 
                title: "Iluminação Inteligente", 
                desc: "Criação de cenários cinematográficos e automação baseada em horários para máxima economia." 
              },
              { 
                icon: <ShieldCheck />, 
                title: "Segurança Avançada", 
                desc: "Fechaduras biométricas, videoporteiros e monitoramento inteligente acessível de qualquer lugar." 
              },
              { 
                icon: <Thermometer />, 
                title: "Climatização Remota", 
                desc: "Sua casa na temperatura ideal antes mesmo de você chegar. Controle total de ar e aquecedores." 
              },
              { 
                icon: <Music />, 
                title: "Áudio & Entretenimento", 
                desc: "Home Theater de alta fidelidade e som ambiente multi-room sincronizado em toda a casa." 
              },
              { 
                icon: <Blinds />, 
                title: "Cortinas Motorizadas", 
                desc: "Abertura automática baseada na luz solar ou comandos de voz. Conforto e proteção UV." 
              },
              { 
                icon: <Activity />, 
                title: "Gestão de Recursos", 
                desc: "Monitoramento em tempo real de energia e água. Identifique desperdícios e otimize gastos." 
              }
            ].map((serv, i) => (
              <div key={i} className="reveal group p-8 rounded-3xl border border-white/5 hover:bg-white/[0.03] transition-all">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-accent group-hover:text-white transition-all">
                  {serv.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{serv.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{serv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-20 md:py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="reveal relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000" 
                alt="ANX Tecnologia" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl hidden md:block max-w-[200px]">
              <p className="text-brand-accent font-bold text-3xl mb-1">100%</p>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-white/50">Foco em Privacidade e Performance Local</p>
            </div>
          </div>
          
          <div className="reveal">
            <span className="text-brand-accent font-mono font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Sobre a ANX</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight tracking-tighter">Antecipando o futuro do morar.</h2>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              "Na ANX, nosso propósito é projetar lares que respiram inovação e eficiência. Criamos espaços que se adaptam perfeitamente às necessidades humanas através de uma automação invisível, robusta e inteligente."
            </p>
            <p className="text-white/50 text-sm md:text-base mb-10 leading-relaxed">
              Mais do que instalar equipamentos, nós integramos soluções de segurança avançada e gestão inteligente de energia e água, promovendo um estilo de vida sustentável onde a tecnologia trabalha nos bastidores.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold">Mogi Guaçu</span>
                <span className="text-[10px] text-white/40 uppercase tracking-tighter">Sede Principal</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold">Premium</span>
                <span className="text-[10px] text-white/40 uppercase tracking-tighter">Padrão de Entrega</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa Equipe */}
      <section className="py-20 md:py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-brand-accent font-mono font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Liderança Técnica</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">Especialistas por trás da ANX</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
            {[
              {
                name: "Vittor Assunção",
                role: "Engenheiro de Automação",
                image: "/Vittor Assunção Engenheiro de Automação.png",
                desc: "Especialista em integração de sistemas complexos e protocolos de comunicação de baixa latência."
              },
              {
                name: "Leonardo Nepomuceno",
                role: "Engenheiro de Automação",
                image: "/Leonardo Nepomuceno Engenheiro de Autmação.png",
                desc: "Expert em infraestrutura crítica, segurança cibernética residencial e processamento local."
              }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group relative will-change-transform"
              >
                <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 glass border-white/10">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-60" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-brand-accent font-mono text-[10px] uppercase tracking-widest mb-4">{member.role}</p>
                  <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                    {member.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[2rem] md:rounded-[3rem] p-8 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-accent/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-6xl font-bold mb-8">Pronto para transformar sua casa?</h2>
            <p className="text-white/60 text-base md:text-xl mb-12 max-w-2xl mx-auto">
              Agende uma consultoria exclusiva e descubra como a ANX pode trazer mais inteligência e tempo para sua vida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              <a 
                href={ANX_WHATSAPP} 
                className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 bg-brand-accent text-white rounded-full font-bold text-lg md:text-xl hover:shadow-[0_0_40px_rgba(56,182,255,0.5)] transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle size={24} /> Falar no WhatsApp
              </a>
              <a 
                href={ANX_INSTAGRAM} 
                className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-6 glass rounded-full font-bold text-lg md:text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
              >
                <Instagram size={24} /> Seguir no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos / Prova Social */}
      <section className="py-20 md:py-24 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-brand-accent font-mono font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Experiências Reais</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">O que dizem nossos clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ricardo Mendes",
                role: "Empresário",
                comment: "A segurança que a ANX trouxe para minha casa é incomparável. O controle de acesso biométrico e o monitoramento local me dão total tranquilidade.",
                rating: 5
              },
              {
                name: "Ana Paula Silveira",
                role: "Arquiteta",
                comment: "Como arquiteta, prezo pela estética. A ANX conseguiu integrar toda a tecnologia de forma invisível, valorizando cada detalhe do meu projeto de iluminação.",
                rating: 5
              },
              {
                name: "Marcelo Guimarães",
                role: "Residente",
                comment: "A automação de climatização e cortinas mudou nossa rotina. Chegar em casa com a temperatura ideal e tudo pronto é um luxo que hoje não abro mão.",
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass p-8 rounded-3xl border-white/5 flex flex-col justify-between hover:bg-white/[0.04] transition-all will-change-transform"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <CheckCircle2 key={i} size={14} className="text-brand-accent" />
                    ))}
                  </div>
                  <p className="text-white/70 italic leading-relaxed mb-8">
                    "{testimonial.comment}"
                  </p>
                </div>
                <div>
                  <p className="font-bold text-lg tracking-tight">{testimonial.name}</p>
                  <p className="text-xs font-mono text-white/30 uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <img 
              src="/logotipo.png" 
              alt="ANX Tecnologia & Automação" 
              className="h-12 md:h-16 w-auto object-contain mb-6"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/40 max-w-sm mb-8">
              Mais tempo para você, mais inteligência para o seu lar. Especialistas em automação residencial de alto padrão.
            </p>
            <div className="flex gap-4">
              <a href={ANX_INSTAGRAM} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href={ANX_WHATSAPP} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-brand-accent transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/30">Navegação</h5>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href={ANX_WHATSAPP} className="hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/30">Contato</h5>
            <ul className="space-y-4 text-sm text-white/60">
              <li>Mogi Guaçu - SP</li>
              <li>+55 (19) 98224-2445</li>
              <li>contato@anxautomacao.com</li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/20 uppercase tracking-widest">
          <p>© 2026 ANX Tecnologia & Automação. Todos os direitos reservados.</p>
          <p>Design & Tecnologia de Elite</p>
        </div>
      </footer>
    </div>
  );
}
