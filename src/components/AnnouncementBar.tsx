import React from 'react';

const messages = [
  "Free shipping on orders over ₹1500",
  "New Collection: Spring Summer 2026",
  "Limited Edition Jewelry now available",
  "Sign up for 10% off your first order",
  "Free returns within 30 days"
];

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-primary text-background py-2 overflow-hidden border-b border-white/10">
      <div className="marquee-track flex gap-12 whitespace-nowrap" style={{ '--duration': '25s' } as React.CSSProperties}>
        {[...messages, ...messages].map((msg, i) => (
          <span key={i} className="text-[10px] uppercase tracking-[0.3em] font-medium px-4">
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};
