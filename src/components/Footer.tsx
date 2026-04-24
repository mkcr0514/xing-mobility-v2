import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Youtube, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-xing-dark border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
        {/* Brand & HQ Column */}
        <div className="space-y-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-xing-blue flex items-center justify-center">
                <span className="text-white font-bold text-xl">X</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tighter uppercase">XING MOBILITY</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-8">
              The world's most advanced immersion-cooled battery platform. Engineered in Taiwan, trusted worldwide.
            </p>
          </div>

          <div className="space-y-4 text-xs font-medium uppercase tracking-[0.1em] text-gray-400">
            <div className="flex items-start gap-3 group">
              <MapPin size={16} className="text-xing-blue shrink-0 mt-0.5" />
              <span className="leading-relaxed group-hover:text-white transition-colors">
                No. 48, Huaya 1st Rd., Guishan Dist., Taoyuan City 333411, Taiwan
              </span>
            </div>
            <div className="flex items-center gap-3 group">
              <Phone size={16} className="text-xing-blue shrink-0" />
              <span className="group-hover:text-white transition-colors">+886-3-318-7813</span>
            </div>
            <div className="flex items-center gap-3 group">
              <Mail size={16} className="text-xing-blue shrink-0" />
              <span className="group-hover:text-white transition-colors">sales@xingmobility.com</span>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="lg:pl-12">
          <h4 className="font-display font-bold uppercase text-xs tracking-[0.2em] mb-8 text-white/40">Technology</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link to="/technology" className="hover:text-xing-blue transition-colors">IMMERSIO™ Architecture</Link></li>
            <li><Link to="/platforms" className="hover:text-xing-blue transition-colors">CTP & CTC Platforms</Link></li>
            <li><Link to="/technology" className="hover:text-xing-blue transition-colors">Safety & Testing</Link></li>
            <li><Link to="/technology" className="hover:text-xing-blue transition-colors">Whitepapers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold uppercase text-xs tracking-[0.2em] mb-8 text-white/40">Company</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link to="/company" className="hover:text-xing-blue transition-colors">About Us</Link></li>
            <li><Link to="/company" className="hover:text-xing-blue transition-colors">Paradigm Factory</Link></li>
            <li><Link to="/join-us" className="hover:text-xing-blue transition-colors">Careers</Link></li>
            <li><Link to="/company" className="hover:text-xing-blue transition-colors">Newsroom</Link></li>
          </ul>
        </div>

        {/* EDM Subscription */}
        <div>
          <h4 className="font-display font-bold uppercase text-xs tracking-[0.2em] mb-8 text-white/40">Subscribe EDM</h4>
          <p className="text-gray-500 text-xs mb-6 leading-relaxed">
            Stay updated with our latest innovations in immersion cooling technology.
          </p>
          <form className="relative group" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="w-full bg-xing-gray/50 border border-white/10 px-4 py-3 text-[10px] text-white focus:outline-none focus:border-xing-blue transition-all uppercase tracking-widest"
            />
            <button className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-xing-blue transition-colors">
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
        <div className="flex flex-col md:flex-row items-center gap-8 text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} XING MOBILITY ALL RIGHTS RESERVED</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Website Usage Statement</a>
          </div>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-xing-blue hover:text-xing-blue transition-all duration-300">
            <Linkedin size={16} />
          </a>
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-xing-blue hover:text-xing-blue transition-all duration-300">
            <Facebook size={16} />
          </a>
          <a href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-xing-blue hover:text-xing-blue transition-all duration-300">
            <Youtube size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
