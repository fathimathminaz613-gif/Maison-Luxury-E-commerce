import React from 'react';
import { useReveal } from '../hooks/use-reveal';
import catClothing from '../assets/cat-clothing.jpg';
import catJewelry from '../assets/cat-jewelry.jpg';
import catAccessories from '../assets/cat-accessories.jpg';

const categories = [
  { name: "Clothing", eyebrow: "The Collection", img: catClothing, delay: 0 },
  { name: "Jewelry", eyebrow: "Fine Details", img: catJewelry, delay: 120 },
  { name: "Accessories", eyebrow: "The Essentials", img: catAccessories, delay: 240 },
];

export const Categories: React.FC = () => {
  return (
    <section className="py-32 px-8 lg:px-20 bg-background">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-muted-foreground">Browse our</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight">Shop by Category</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <CategoryCard key={cat.name} {...cat} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CategoryCard: React.FC<typeof categories[0]> = ({ name, eyebrow, img, delay }) => {
  const revealRef = useReveal();

  return (
    <div 
      ref={revealRef as any}
      onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
      className="group relative aspect-[3/4] overflow-hidden reveal cursor-pointer"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <img 
        src={img} 
        alt={name} 
        className="w-full h-full object-cover img-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
      
      <div className="absolute inset-x-0 bottom-0 p-10 text-white space-y-2">
        <p className="text-[9px] uppercase tracking-[0.3em] font-medium opacity-80">{eyebrow}</p>
        <h3 className="text-3xl font-serif tracking-wide">{name}</h3>
        <div className="pt-4 overflow-hidden">
          <p className="text-xs uppercase tracking-widest flex items-center gap-2 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-700 delay-100">
            Shop now <span className="text-lg">→</span>
          </p>
        </div>
      </div>
    </div>
  );
};
