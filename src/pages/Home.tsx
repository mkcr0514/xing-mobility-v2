import { motion } from 'motion/react';
import { ChevronRight, ArrowRight, Shield, Zap, Globe, Cpu, Calendar, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../components/Section';

const pillars = [
  {
    title: "Intrinsic Safety",
    headline: "Safety by Design.",
    copy: "Conventional systems react to fire; our first-principles architecture suppresses it at the cell level.",
    icon: <Shield className="text-xing-blue" size={32} />
  },
  {
    title: "Out-of-China Resilience",
    headline: "Trusted Supply.",
    copy: "De-risk your programs with high-performance tech engineered and manufactured in Taiwan's secure ecosystem.",
    icon: <Globe className="text-xing-blue" size={32} />
  },
  {
    title: "Strategic Optionality",
    headline: "Future-Proof Choice.",
    copy: "Our cell-agnostic design allows you to plug in future chemistries without a total system redesign.",
    icon: <Cpu className="text-xing-blue" size={32} />
  },
  {
    title: "High-Power Pedigree",
    headline: "A Decade of Extremes.",
    copy: "For over 10 years, we've mastered the toughest high-voltage (800V+) systems—born on the track and proven in the field.",
    icon: <Zap className="text-xing-blue" size={32} />
  }
];

const news = [
  {
    title: "Official Launch of IMMERSIO™ Cell-to-Pack Battery System",
    category: "NEWS",
    date: "OCT 24, 2023",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    title: "Strategic Cooperation with ENEOS for Commercializing Immersion Cooling",
    category: "PARTNERSHIP",
    date: "SEP 12, 2023",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
    link: "#"
  },
  {
    title: "XING Mobility Secures Series B Investment Led by Kubota",
    category: "FINANCIAL",
    date: "AUG 05, 2023",
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=800&auto=format&fit=crop",
    link: "#"
  }
];

const partners = [
  { name: "Castrol ON", color: "text-green-500" },
  { name: "CATERHAM", color: "text-white" },
  { name: "ENEOS", color: "text-red-600" },
  { name: "HKS", color: "text-white" },
  { name: "Kastro Contracting", color: "text-yellow-500" },
  { name: "Nordic Booster", color: "text-blue-400" },
  { name: "VT HOLDINGS", color: "text-gray-300" }
];

const markets = [
  {
    name: "Mobility",
    desc: "Power without the ceiling. Purpose-built for 800V platforms.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "AI Data Centers",
    desc: "Backup for the liquid-cooled era. Delivering 1.2 MW per rack.",
    image: "https://images.unsplash.com/photo-1558494949-ef010924915e?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "ESS & Marine",
    desc: "Safety without compromise. The only BESS 'intrinsically safe' for hospitals.",
    image: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?q=80&w=800&auto=format&fit=crop"
  },
  {
    name: "Defense & UAV",
    desc: "Secure tactical energy. Trusted, 'Out-of-China' high-power density.",
    image: "https://images.unsplash.com/photo-1506941433945-99a2aa4bd50a?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Home() {
  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558444479-c84825d2cf50?q=80&w=1920&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-xing-dark/60 via-transparent to-xing-dark"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1 border border-xing-blue text-xing-blue text-xs font-bold tracking-[0.3em] uppercase mb-8">
              Systems Revolution
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight">
              This is Not a <br />
              <span className="text-gradient">Chemistry Problem.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Today's high-power apps are throttled by a structural flaw. <br className="hidden md:block" />
              We returned to the First Principle.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Link to="/technology" className="xing-button flex items-center gap-2 group">
                Explore Technology <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="xing-button-outline">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Why XING - Four Pillars */}
      <Section className="bg-xing-dark">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">The Strategic Edge</h2>
          <div className="w-20 h-1 bg-xing-blue mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-xing-gray border border-white/5 hover:border-xing-blue/50 transition-all duration-500 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                {pillar.icon}
              </div>
              <h3 className="text-xs font-bold text-xing-blue uppercase tracking-widest mb-2">{pillar.title}</h3>
              <h4 className="text-xl font-bold mb-4">{pillar.headline}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{pillar.copy}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Markets Section */}
      <Section className="bg-xing-dark border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Markets & Applications</h2>
            <p className="text-gray-400 text-lg">
              XING doesn't need to win the entire battery market; we dominate the hardest, highest-value segments—a $100B+ annual opportunity.
            </p>
          </div>
          <Link to="/markets" className="text-xing-blue font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Markets <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {markets.map((market, idx) => (
            <motion.div
              key={market.name}
              whileHover={{ y: -10 }}
              className="relative h-[400px] overflow-hidden group cursor-pointer"
            >
              <img 
                src={market.image} 
                alt={market.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-xing-dark via-xing-dark/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 w-full">
                <h3 className="text-2xl font-bold mb-2">{market.name}</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{market.desc}</p>
                <div className="w-10 h-1 bg-xing-blue group-hover:w-full transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Platforms Section (Replaces Stats and moves above Newsroom) */}
      <Section className="bg-xing-dark border-t border-white/5">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display">Platforms</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-white/5">
          {[
            {
              id: "ctp",
              product: "IMMERSIO™ CTP",
              title: "High Performance EV.",
              detail: "3,000 W/KG TODAY",
              link: "/platforms"
            },
            {
              id: "ctc",
              product: "IMMERSIO™ CTC",
              title: "Automotive OEM",
              detail: "VEHICLE INTEGRATED CHASSIS",
              link: "/platforms"
            },
            {
              id: "bbu",
              product: "IMMERSIO™ BBU SERIES",
              title: "AI Data Center Backup",
              detail: "800V HVDC / 48V LVDC",
              link: "/platforms"
            },
            {
              id: "xbe",
              product: "IMMERSIO™ XBE SERIES",
              title: "ESS & Marine.",
              detail: "INDOOR & URBAN SAFE",
              link: "/platforms"
            }
          ].map((platform, idx) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative p-10 border-r border-b border-white/5 hover:bg-xing-gray/40 transition-all duration-500 min-h-[400px] flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-8">
                  {platform.product}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 font-display leading-tight">
                  {platform.title}
                </h3>
                <p className="text-[11px] text-gray-500 font-medium tracking-widest uppercase">
                  {platform.detail}
                </p>
              </div>
              
              <Link 
                to={platform.link}
                className="flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
              >
                Explore <ArrowRight size={14} className="text-xing-blue" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* News & Whitepapers Section */}
      <Section className="bg-xing-dark border-t border-white/5">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display">Newsroom</h2>
            <p className="text-gray-400 text-lg">Insights and updates from the forefront of battery technology.</p>
          </div>
          <Link to="/company" className="hidden md:flex items-center gap-2 text-xing-blue uppercase tracking-widest font-bold hover:gap-4 transition-all">
            See All News <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-xing-gray/30 border border-white/5 hover:border-xing-blue/30 transition-all duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-xing-blue text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                  {item.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4 uppercase tracking-widest">
                  <Calendar size={14} className="text-xing-blue" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold mb-6 leading-tight group-hover:text-xing-blue transition-colors duration-300">
                  {item.title}
                </h3>
                <a href={item.link} className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-2 w-fit group-hover:border-xing-blue group-hover:text-xing-blue transition-all">
                  Read More <ChevronRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Partners Section */}
      <Section className="bg-xing-dark border-t border-white/5 overflow-hidden">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold uppercase tracking-[0.3em] text-gray-500 mb-4 font-display">Trusted Partners</h2>
          <div className="w-12 h-1 bg-xing-blue mx-auto opacity-50"></div>
        </div>
        
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-24 whitespace-nowrap py-4">
            {partners.concat(partners).map((partner, idx) => (
              <div 
                key={idx} 
                className={`text-2xl md:text-3xl font-display font-bold uppercase tracking-tighter opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default ${partner.color}`}
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </Section>

    </div>
  );
}

