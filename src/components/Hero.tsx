import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/use-reveal';
import heroImg from '../assets/hero.jpg';

export const Hero: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section 
      ref={revealRef as any}
      className="min-h-[100svh] bg-[var(--gradient-hero)] flex items-center px-8 lg:px-20 pt-20 overflow-hidden reveal"
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        {/* Text Content */}
        <div className="space-y-8 max-w-xl animate-slide-up">
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold">
            Spring · Summer 2026
          </p>
          <h1 className="text-6xl md:text-8xl leading-[1.1] font-light">
            Effortless <br />
            <span className="italic text-gradient-gold">elegance</span>, <br />
            redefined.
          </h1>
          <p className="text-muted-foreground font-light text-lg max-w-md leading-relaxed">
            Discover a curated selection of refined pieces designed for the modern woman who values timeless style and quality craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <button 
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary text-background px-10 py-5 text-xs uppercase tracking-widest flex items-center gap-3 hover:gap-5 transition-all duration-500 group"
            >
              Shop Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('newsletter')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-primary text-primary px-10 py-5 text-xs uppercase tracking-widest hover:bg-primary hover:text-background transition-all duration-500"
            >
              Read Journal
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-primary/5">
            <div>
              <p className="text-2xl font-serif">15K+</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mt-1">Orders</p>
            </div>
            <div>
              <p className="text-2xl font-serif">4.9★</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mt-1">Rated</p>
            </div>
            <div>
              <p className="text-2xl font-serif">50+</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mt-1">Countries</p>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="relative animate-fade-in-slow">
          {/* Floating Blob Background */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-accent/20 blur-[100px] rounded-full animate-float" />
          
          <div className="relative z-10 aspect-[3/4] overflow-hidden">
            <img 
              src={heroImg} 
              alt="Maison Hero" 
              className="w-full h-full object-cover img-zoom"
            />
          </div>
          
          {/* Vogue style card overlay */}
          <div className="absolute bottom-10 -left-10 bg-background p-8 max-w-[240px] shadow-elegant reveal in z-20" style={{ transitionDelay: '0.8s' }}>
            <p className="font-serif italic text-lg leading-snug">
              "Style is a way to say who you are without having to speak."
            </p>
            <p className="text-[9px] uppercase tracking-widest mt-4 font-semibold">— Rachel Zoe</p>
          </div>
        </div>
      </div>
    </section>
  );
};
