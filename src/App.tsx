/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  useScroll, 
  useTransform, 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Github, 
  Youtube, 
  Facebook, 
  Mail, 
  ExternalLink, 
  Code2, 
  Smartphone, 
  Globe, 
  Zap, 
  Shield, 
  Users, 
  Layers, 
  Cpu, 
  BarChart3, 
  ChevronRight,
  Menu,
  X,
  Terminal,
  Focus,
  Palette
} from 'lucide-react';
import { cn } from './utils';

const GraphBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base Grid */}
      <div className="absolute inset-0 bg-grid-emerald opacity-[0.03]" />
      
      {/* Animated Scanning Line */}
      <motion.div 
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent z-0"
      />

      {/* Floating Data Points */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: 0 
          }}
          animate={{ 
            y: [null, (Math.random() * 100) + "%"],
            opacity: [0, 0.2, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 5
          }}
          className="absolute w-1 h-1 bg-emerald-500 rounded-full"
        />
      ))}

      {/* Radial Gradient for Depth */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-zinc-950/50 to-zinc-950" />
    </div>
  );
};

const Reveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
};

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Smooth scroll-linked animations
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(24, 24, 27, 0.4)", "rgba(9, 9, 11, 0.9)"]
  );

  const backdropFilter = useTransform(
    scrollY,
    [0, 100],
    ["blur(16px)", "blur(0px)"] // Fade-out effect for background blur
  );

  const padding = useTransform(
    scrollY,
    [0, 100],
    ["1rem 1.5rem", "0.75rem 1.5rem"]
  );

  const borderColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(39, 39, 42, 0.3)", "rgba(16, 185, 129, 0.2)"]
  );

  const logoColor = useTransform(
    scrollY,
    [0, 100],
    ["#f4f4f5", "#10b981"] // zinc-100 to emerald-500
  );

  const logoRotation = useTransform(scrollY, [0, 100], [0, 360]);
  
  const navWidth = useTransform(
    scrollY,
    [0, 100],
    ["95%", "92%"]
  );

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Media', href: '#media' },
    { name: 'Agency', href: '#business' },
  ];

  return (
    <motion.nav 
      style={{ 
        backgroundColor, 
        backdropFilter, 
        padding, 
        borderColor,
        width: navWidth
      }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 max-w-7xl rounded-2xl border shadow-2xl shadow-emerald-500/5"
    >
      <div className="px-6 flex items-center justify-between">
        <a href="#" className="group text-xl font-display font-bold tracking-tighter flex items-center gap-2">
          <motion.div 
            style={{ rotate: logoRotation }}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 shadow-[0_0_15px_rgba(45,212,191,0.2)]"
          >
            <span className="text-zinc-950 font-black">N</span>
          </motion.div>
          <motion.span 
            style={{ color: logoColor }}
            className="font-bold"
          >
            Novus
          </motion.span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-semibold text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="mailto:contact@novus.com" 
            className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 text-sm font-bold rounded-full hover:from-emerald-400 hover:to-teal-400 transition-all transform hover:scale-105 active:scale-95"
          >
            Let's Work
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-zinc-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-zinc-900 border-b border-zinc-800 p-6 md:hidden rounded-b-2xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-zinc-400"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="mailto:contact@novus.com" 
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 text-center font-bold rounded-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Let's Work
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section id="about" className="pt-32 pb-20 px-6 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Zap size={14} />
            Tech Founder • Software Engineer • Graphic Designer
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight text-zinc-100 mb-6 leading-[1.05]"
          >
            Building the Future of <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">Digital Wellbeing.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl font-sans text-zinc-400 mb-8 max-w-xl leading-relaxed"
          >
            I'm Muhiuddin Ahmed Nafis. I design systems that solve real problems. Currently building <span className="text-zinc-100 font-medium underline decoration-emerald-500/50">Social Shield</span> to fight digital addiction and reclaim human focus.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="#products" 
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-bold rounded-2xl flex items-center gap-2 hover:from-emerald-400 hover:to-teal-400 transition-all group"
            >
              Explore Products
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-4 bg-zinc-900 text-zinc-100 font-bold rounded-2xl border border-zinc-800 hover:bg-zinc-800 transition-all"
            >
              View Portfolio
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
              <div className="ml-4 text-xs font-mono text-zinc-500">mission_control.ts</div>
            </div>
            <pre className="font-mono text-sm md:text-base text-emerald-400 leading-relaxed overflow-x-auto">
              <code>{`const mission = "impact";

function buildFuture() {
  return execute(mission);
}

// Initializing...
buildFuture();`}</code>
            </pre>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-3xl rounded-full group-hover:bg-emerald-500/20 transition-all" />
          </div>

          {/* Floating Stats Card */}
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-xl flex items-center gap-4 z-10"
          >
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
              <Users size={20} />
            </div>
            <div>
              <div className="text-lg font-bold text-zinc-100">22k+</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">App Users</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Repositories', value: '57+', icon: Github },
    { label: 'App Users', value: '22k+', icon: Smartphone },
    { label: 'Community', value: '80k+', icon: Youtube },
  ];

  return (
    <Reveal>
      <section className="py-20 px-6 border-y border-zinc-900 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 mb-4 group-hover:text-emerald-500 group-hover:border-emerald-500/30 transition-all shadow-sm">
                <stat.icon size={24} />
              </div>
              <div className="text-4xl font-black text-zinc-100 mb-1">{stat.value}</div>
              <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>
    </Reveal>
  );
};

const ProductSection = () => {
  const features = [
    { title: "11-Tier Rank System", icon: Layers },
    { title: "Accessibility Engine", icon: Cpu },
    { title: "Cloud Sync", icon: Globe },
    { title: "AI Issue Reporting", icon: Shield },
  ];

  return (
    <section id="products" className="py-32 px-6">
      <Reveal>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-display font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent uppercase tracking-[0.3em] mb-4">Flagship Product</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold text-zinc-100 tracking-tight">Reclaim Your Focus</h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Focus size={32} className="text-zinc-950" />
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-zinc-100">Social Shield</h4>
                  <p className="text-emerald-500 font-medium">Digital Wellbeing Ecosystem</p>
                </div>
              </div>
              <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                A comprehensive tool designed to combat digital addiction. Protecting 22,000+ users with strict reels/shorts blocking, scroll limits, and an AI-driven issue reporting system.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                {features.map((f) => (
                  <div key={f.title} className="flex items-center gap-3 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl shadow-sm">
                    <f.icon size={18} className="text-emerald-500" />
                    <span className="text-sm font-medium text-zinc-300">{f.title}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-bold rounded-2xl hover:from-emerald-400 hover:to-teal-400 transition-all">
                  Get App
                </button>
                <button className="px-8 py-4 bg-zinc-900 text-zinc-100 font-bold rounded-2xl border border-zinc-800 hover:bg-zinc-800 transition-all">
                  Case Study
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-zinc-900 border border-zinc-800 rounded-[3rem] overflow-hidden relative group shadow-xl">
                <img 
                  src="https://picsum.photos/seed/app/800/800" 
                  alt="Social Shield Dashboard" 
                  className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="p-6 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">Live Dashboard</span>
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                      </div>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full mb-2">
                      <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase">
                      <span>Focus Level</span>
                      <span>75%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

const PortfolioSection = () => {
  const projects = [
    {
      title: "MyTube / NouTube",
      desc: "Ad-free media applications built with Jetpack Compose.",
      tags: ["Kotlin", "Compose", "Android"],
      icon: Smartphone
    },
    {
      title: "Productivity Suite",
      desc: "Chrome extensions for distraction-free browsing.",
      tags: ["JS", "Extension", "Web"],
      icon: Globe
    },
    {
      title: "Web & Server Infra",
      desc: "Cloud-sync backends on VPS with Supabase.",
      tags: ["Node.js", "Supabase", "Docker"],
      icon: Terminal
    }
  ];

  return (
    <section id="portfolio" className="py-32 px-6 bg-zinc-950">
      <Reveal>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-sm font-display font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent uppercase tracking-[0.3em] mb-4">Portfolio</h2>
              <h3 className="text-4xl font-display font-bold text-zinc-100 tracking-tight">Open Source & Projects</h3>
            </div>
            <a href="https://github.com/Nafis70-swe" className="inline-flex items-center gap-2 text-zinc-400 hover:text-emerald-400 font-bold transition-colors">
              View All 57+ Repositories <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-zinc-900 border border-zinc-800 rounded-[2.5rem] hover:border-emerald-500/30 transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-14 h-14 bg-zinc-950 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:text-emerald-500 transition-colors mb-6">
                  <project.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-zinc-100 mb-3">{project.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-zinc-950 text-zinc-500 text-[10px] font-black uppercase tracking-widest rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

const MediaSection = () => {
  const socialStats = [
    { platform: "YouTube", value: "28.4K+", color: "text-red-500" },
    { platform: "Facebook", value: "50K+", color: "text-blue-500" },
    { platform: "Community", value: "171K+", color: "text-emerald-500" },
  ];

  return (
    <section id="media" className="py-32 px-6">
      <Reveal>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-display font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent uppercase tracking-[0.3em] mb-4">Content Creator</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold text-zinc-100 tracking-tight mb-8 leading-tight">Building in Public.</h3>
            <p className="text-lg font-sans text-zinc-400 mb-10 leading-relaxed">
              Over 80k+ people follow my journey. I share insights on software engineering, productivity, and digital wellbeing—documenting everything from tutorials to deep-dives.
            </p>
            
            <div className="grid grid-cols-3 gap-6">
              {socialStats.map(stat => (
                <div key={stat.platform}>
                  <div className={cn("text-3xl font-black mb-1", stat.color)}>{stat.value}</div>
                  <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{stat.platform}</div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a 
                href="https://www.youtube.com/@muhiuddinahmednafis" 
                className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-900 text-zinc-100 font-bold rounded-2xl border border-zinc-800 hover:bg-zinc-800 transition-all shadow-sm"
              >
                <Youtube size={20} className="text-red-500" />
                Visit YouTube Channel
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video bg-zinc-900 border border-zinc-800 rounded-[2.5rem] overflow-hidden group shadow-xl"
          >
            <img 
              src="https://picsum.photos/seed/youtube/1280/720" 
              alt="Latest Devlog" 
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-zinc-950 shadow-2xl shadow-emerald-500/20 group-hover:scale-110 transition-transform cursor-pointer">
                <Youtube size={32} fill="currentColor" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-lg">
              <div className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-1">Latest Devlog</div>
              <div className="text-sm font-bold text-zinc-100">Building Social Shield: The Journey</div>
            </div>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
};

const AgencySection = () => {
  const services = [
    { title: "App & Web Dev", icon: Code2, desc: "Native mobile apps and modern web platforms." },
    { title: "Graphic Design", icon: Palette, desc: "Premium UI/UX and brand identity design." },
    { title: "AI Automation", icon: Zap, desc: "Custom AI agents and n8n workflows." },
    { title: "Digital Marketing", icon: BarChart3, desc: "Strategic growth and scaling partner." },
  ];

  return (
    <section id="business" className="py-32 px-6 bg-zinc-950 relative overflow-hidden">
      <Reveal>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-display font-black bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent uppercase tracking-[0.3em] mb-4">Agency Partnership</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold text-zinc-100 tracking-tight">A4U Solution</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-zinc-900 border border-zinc-800 rounded-[3rem] text-center group hover:bg-zinc-900/50 transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-16 h-16 bg-zinc-950 rounded-3xl flex items-center justify-center text-zinc-400 group-hover:text-emerald-500 transition-colors mx-auto mb-8 shadow-sm">
                  <service.icon size={32} />
                </div>
                <h4 className="text-2xl font-bold text-zinc-100 mb-4">{service.title}</h4>
                <p className="text-zinc-400 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="mailto:business@novus.com" 
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-zinc-950 font-black rounded-2xl hover:from-emerald-400 hover:to-teal-400 transition-all shadow-xl shadow-emerald-500/10"
            >
              Hire Us For Your Next Project
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-zinc-900 bg-zinc-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div>
          <a href="#" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-zinc-950 font-black">N</span>
            </div>
            <span className="text-zinc-100">Novus</span>
          </a>
          <p className="text-zinc-500 text-sm font-sans font-medium">
            Building the Future. Solving real problems.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {[
            { icon: Github, href: "https://github.com/Nafis70-swe" },
            { icon: Youtube, href: "https://www.youtube.com/@muhiuddinahmednafis" },
            { icon: Facebook, href: "https://www.facebook.com/muhiddenahamednafis" },
            { icon: Mail, href: "mailto:contact@novus.com" },
          ].map((social, i) => (
            <a 
              key={i} 
              href={social.href} 
              className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400 hover:text-emerald-500 hover:border-emerald-500/30 transition-all shadow-sm"
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>

        <div className="text-zinc-500 text-sm font-bold uppercase tracking-widest">
          © 2026 Novus.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950">
      <GraphBackground />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ProductSection />
        <PortfolioSection />
        <MediaSection />
        <AgencySection />
      </main>
      <Footer />
    </div>
  );
}

