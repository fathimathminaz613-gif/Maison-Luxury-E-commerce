import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import pBlouse from '../assets/product-blouse.jpg';
import pNecklace from '../assets/product-necklace.jpg';

const cartItems = [
  { id: 1, name: "Silk Crepe Blouse", price: 295, img: pBlouse, size: "S", qty: 1 },
  { id: 4, name: "Gold Pendant Necklace", price: 1200, img: pNecklace, size: "One Size", qty: 1 }
];

const Cart: React.FC = () => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const shipping = 25;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    const phoneNumber = "918714469891";
    const message = encodeURIComponent(
      `Hello Maison, I would like to purchase:\n\n` +
      cartItems.map(item => `- ${item.name} (Size: ${item.size}, Qty: ${item.qty}) - ₹${item.price}`).join("\n") +
      `\n\nTotal: ₹${total}\n\nPlease let me know the next steps.`
    );
    
    toast.success("Redirecting to WhatsApp...", {
      description: "Opening a secure chat to finalize your order."
    });
    
    setTimeout(() => {
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors />
      
      {/* Navigation */}
      <nav className="p-8 flex justify-between items-center border-b border-primary/5">
        <Link to="/" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Continue Shopping
        </Link>
        <span className="text-xl font-serif tracking-[0.2em]">MAISON</span>
        <div className="w-32 hidden md:block" /> {/* spacer */}
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-20">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-12">
            <h1 className="text-4xl font-light tracking-tight">Your Shopping Bag</h1>
            
            <div className="space-y-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-8 py-8 border-t border-primary/5 group animate-fade-in">
                  <div className="w-32 aspect-[3/4] overflow-hidden bg-white">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-xl font-serif tracking-wide">{item.name}</h3>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Size: {item.size}</p>
                      </div>
                      <p className="font-medium tracking-tight text-lg">₹{item.price}</p>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center border border-primary/10 px-3 py-1 gap-4">
                        <button className="hover:text-gold transition-colors"><Minus size={14} /></button>
                        <span className="text-xs font-medium w-4 text-center">{item.qty}</span>
                        <button className="hover:text-gold transition-colors"><Plus size={14} /></button>
                      </div>
                      <button className="text-muted-foreground hover:text-rose transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest">
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/40 p-10 space-y-8 animate-slide-up">
              <h2 className="text-2xl font-serif tracking-wide">Summary</h2>
              
              <div className="space-y-4 pt-4 border-t border-primary/10">
                <div className="flex justify-between text-sm">
                  <span className="font-light text-muted-foreground">Subtotal</span>
                  <span className="font-medium tracking-tight">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-light text-muted-foreground">Shipping</span>
                  <span className="font-medium tracking-tight">₹{shipping}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-light text-muted-foreground">Estimated Tax</span>
                  <span className="font-medium tracking-tight">₹0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-4 border-t border-primary/20">
                <span className="text-xs uppercase tracking-[0.3em] font-bold">Total</span>
                <span className="text-2xl font-serif tracking-tight">₹{total}</span>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 shadow-soft"
              >
                Checkout
              </button>
              
              <p className="text-[9px] text-center text-muted-foreground leading-relaxed uppercase tracking-widest">
                Complimentary shipping on all <br /> orders over ₹5000.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
