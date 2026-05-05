import React from 'react';
import { Toaster } from 'sonner';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Categories } from '../components/Categories';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { BrandStory } from '../components/BrandStory';
import { Testimonials } from '../components/Testimonials';
import { Newsletter } from '../components/Newsletter';
import { Footer } from '../components/Footer';

const Index: React.FC = () => {
  return (
    <main className="relative overflow-x-hidden">
      <Toaster position="top-center" richColors />
      <AnnouncementBar />
      <Navbar />
      <div id="hero"><Hero /></div>
      <div id="categories"><Categories /></div>
      <div id="shop"><FeaturedProducts /></div>
      <div id="about"><BrandStory /></div>
      <div id="testimonials"><Testimonials /></div>
      <div id="newsletter"><Newsletter /></div>
      <Footer />
    </main>
  );
};

export default Index;
