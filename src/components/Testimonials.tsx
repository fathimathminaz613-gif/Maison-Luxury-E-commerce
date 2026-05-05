import React from 'react';
import { useReveal } from '../hooks/use-reveal';

const testimonials = [
  {
    quote: "The attention to detail in the silk blouse I purchased is simply unmatched. It feels like a piece of art.",
    author: "Elena Rossi",
    location: "Milan, Italy"
  },
  {
    quote: "Maison has become my go-to for jewelry. Each piece carries a subtle elegance that elevates any outfit.",
    author: "Sophie Chen",
    location: "Paris, France"
  },
  {
    quote: "From the packaging to the product, everything screams luxury and intentionality. A truly refined experience.",
    author: "Isabella Thorne",
    location: "London, UK"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-8 lg:px-20 bg-[var(--gradient-blush)]">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-muted-foreground">Whispers of love</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight">From Our Community</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<typeof testimonials[0] & { delay: number }> = ({ quote, author, location, delay }) => {
  const revealRef = useReveal();

  return (
    <div 
      ref={revealRef as any}
      className="bg-background/70 backdrop-blur-md p-12 space-y-8 reveal border border-white/20 shadow-soft hover:-translate-y-2 hover:shadow-elegant transition-all duration-700"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-gold text-5xl font-serif leading-none">“</div>
      <p className="font-serif italic text-xl leading-relaxed text-foreground/90">
        {quote}
      </p>
      <div className="pt-4 border-t border-primary/5">
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold">{author}</p>
        <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{location}</p>
      </div>
    </div>
  );
};
