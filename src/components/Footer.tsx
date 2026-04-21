import Link from 'next/link';
import { Globe, Mail, Code } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#09090b] text-white mt-32">
      <div className="container mx-auto px-4 max-w-7xl py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-medium tracking-tight mb-4">Terracotta Threads</h2>
            <p className="text-gray-400 leading-relaxed max-w-sm text-sm">
              A modern approach to curated essentials, designed for a fluid lifestyle. 
              Bold foundations, effortless execution.
            </p>
            <div className="flex gap-4 mt-8">
              <a href="#" className="p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/40 transition-all duration-300"><Globe size={18} /></a>
              <a href="#" className="p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/40 transition-all duration-300"><Mail size={18} /></a>
              <a href="https://github.com/dekerlude/e_commerce" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-white/40 transition-all duration-300"><Code size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-sm uppercase tracking-widest text-gray-400 mb-6">Shop</h3>
            <ul className="space-y-4">
              {['Shirts', 'Pants', 'Accessories', 'New Arrivals'].map(item => (
                <li key={item}><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-sm uppercase tracking-widest text-gray-400 mb-6">Account</h3>
            <ul className="space-y-4">
              {[
                { label: 'My Dashboard', href: '/dashboard' },
                { label: 'Sign In', href: '/api/auth/login' },
                { label: 'Register', href: '/api/auth/register' },
              ].map(item => (
                <li key={item.label}><Link href={item.href} className="text-gray-400 hover:text-white transition-colors text-sm">{item.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs tracking-wide">
            © {new Date().getFullYear()} Terracotta Threads. Portfolio Demo Project.
          </p>
          <div className="flex gap-1 items-center">
            <span className="w-2 h-2 rounded-full bg-[#D94826] animate-pulse"></span>
            <span className="text-gray-600 text-xs tracking-widest uppercase ml-2">Demo Mode Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
