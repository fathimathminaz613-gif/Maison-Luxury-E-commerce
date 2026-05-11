import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background pt-32 pb-12 px-8 lg:px-20 border-t border-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-8 pb-20">
          {/* Brand Block */}
          <div className="lg:col-span-2 space-y-8">
            <a href="/" className="text-3xl font-serif tracking-[0.4em] font-medium">MAISON</a>
            <p className="text-muted-foreground font-light text-sm leading-relaxed max-w-xs">
              A refined boutique for the modern woman, offering a curated selection of timeless fashion and fine jewelry.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-background transition-all duration-500"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Shop</h4>
            <ul className="space-y-4 text-sm font-light text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">New In</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Clothing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Jewelry</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Accessories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Sale</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Help</h4>
            <ul className="space-y-4 text-sm font-light text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Shipping</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Sizing Guide</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">FAQ</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">About</h4>
            <ul className="space-y-4 text-sm font-light text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Journal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Careers</a></li>
              <li><a href="/admin" className="hover:text-primary transition-colors underline-grow inline-block font-bold">Admin Portal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors underline-grow inline-block">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2026 Maison. All rights reserved.
          </p>
          <div className="flex gap-8 text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
