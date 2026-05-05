import React from 'react';
import { toast } from 'sonner';
import { useReveal } from '../hooks/use-reveal';

export const Newsletter: React.FC = () => {
  const revealRef = useReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for joining Maison!", {
      description: "You'll receive our next editorial update soon."
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="py-32 px-8 lg:px-20 bg-primary text-background overflow-hidden">
      <div 
        ref={revealRef as any}
        className="max-w-4xl mx-auto text-center space-y-12 reveal"
      >
        <div className="space-y-6">
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-gold/80">Stay Connected</p>
          <h2 className="text-5xl md:text-7xl font-light leading-tight">
            Be the first to <br />
            <span className="italic font-serif text-gold">know.</span>
          </h2>
        </div>

        <p className="text-background/60 text-lg font-light max-w-xl mx-auto leading-relaxed">
          Join our exclusive community and receive updates on new arrivals, editorial features, and special invitations.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="flex-1 bg-transparent border-b border-background/20 py-4 text-sm tracking-widest focus:outline-none focus:border-gold transition-colors placeholder:text-background/30"
            required
          />
          <button type="submit" className="bg-background text-primary px-10 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-background transition-all duration-500">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};
