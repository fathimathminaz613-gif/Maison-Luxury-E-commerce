import React from 'react';
import { useReveal } from '../hooks/use-reveal';
import heroImg from '../assets/hero.jpg';

export const BrandStory: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section className="py-32 px-8 lg:px-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Image */}
        <div ref={revealRef as any} className="relative reveal">
          <div className="aspect-[4/5] overflow-hidden">
            <img 
              src={heroImg} 
              alt="Maison Story" 
              className="w-full h-full object-cover img-zoom"
            />
          </div>
          
          {/* Circular Gold Badge */}
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-gold to-gold/40 rounded-full flex items-center justify-center text-background animate-float shadow-elegant">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Est.</p>
              <p className="font-serif text-2xl">2018</p>
            </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="space-y-10">
          <div className="space-y-6">
            <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold">Our Philosophy</p>
            <h2 className="text-5xl md:text-6xl font-light leading-tight">
              Crafted with intention, <br />
              <span className="italic font-serif">worn with love.</span>
            </h2>
          </div>

          <p className="text-muted-foreground text-lg font-light leading-relaxed max-w-xl">
            Maison was founded on the belief that luxury should be meaningful. We combine traditional craftsmanship with contemporary design to create pieces that tell a story — your story. 
          </p>

          <ul className="space-y-6 pt-4">
            {[
              "Ethically sourced materials and gems",
              "Small-batch production for minimal waste",
              "Timeless designs meant to be passed down",
              "A commitment to artisanal excellence"
            ].map((value, i) => (
              <li key={i} className="flex items-center gap-4 text-sm tracking-wide">
                <span className="w-8 h-[1px] bg-gold" />
                {value}
              </li>
            ))}
          </ul>

          <div className="pt-8">
            <a href="#" className="text-xs uppercase tracking-[0.3em] font-bold border-b border-primary pb-2 hover:border-gold hover:text-gold transition-colors inline-block">
              Read our story →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
