import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, User, MapPin, Phone } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { useCart } from '../context/cart-context';
import { supabase } from '../lib/supabase';

const Cart: React.FC = () => {
  const { cartItems, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');

  const shipping = cartItems.length > 0 ? 25 : 0;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your bag is empty");
      return;
    }

    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address || !customerInfo.email || !customerInfo.city || !customerInfo.pincode) {
      toast.error("Missing Details", {
        description: "Please fill in all shipping and contact information."
      });
      return;
    }

    if (!/^\d{10}$/.test(customerInfo.phone)) {
      toast.error("Invalid Phone Number", {
        description: "Please enter a valid 10-digit mobile number."
      });
      return;
    }

    setCheckoutStep('payment');
  };

  const handleFinalOrder = async () => {
    const orderId = `MAI-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    setIsProcessing(true);
    
    try {
      // Save order to Supabase
      const { error } = await supabase
        .from('orders')
        .insert([{
          order_id: orderId,
          items: cartItems,
          total: total,
          status: 'pending',
          customer_details: {
            ...customerInfo,
            payment_method: paymentMethod
          }
        }]);

      if (error) throw error;
      
      toast.success("Order Placed Successfully!");
      setCheckoutStep('success');
      clearCart();
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast.error("Checkout Failed", {
        description: error.message || "Could not save your order. Please try again."
      });
    } finally {
      setIsProcessing(false);
    }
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
        <div className="w-32 hidden md:block" />
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-20">
          {/* Left Column: Cart Items and Details Form */}
          <div className="lg:col-span-2 space-y-16">
            <h1 className="text-4xl font-light tracking-tight">Your Shopping Bag</h1>
            
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-6 animate-fade-in">
                <div className="inline-flex p-6 bg-secondary/50 rounded-full text-muted-foreground/30">
                  <ShoppingBag size={48} />
                </div>
                <p className="text-muted-foreground font-light tracking-wide">Your bag is currently empty.</p>
                <Link to="/" className="inline-block text-[10px] uppercase tracking-[0.3em] font-bold border-b border-primary pb-1 hover:text-gold hover:border-gold transition-all">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-8">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex gap-8 py-8 border-t border-primary/5 group animate-fade-in">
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
                            <button onClick={() => updateQuantity(item.id, item.size, -1)} className="hover:text-gold transition-colors">
                              <Minus size={14} />
                            </button>
                            <span className="text-xs font-medium w-4 text-center">{item.qty}</span>
                            <button onClick={() => updateQuantity(item.id, item.size, 1)} className="hover:text-gold transition-colors">
                              <Plus size={14} />
                            </button>
                          </div>
                          <button onClick={() => removeItem(item.id, item.size)} className="text-muted-foreground hover:text-rose transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest">
                            <Trash2 size={14} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping Details Form */}
                <div className="bg-secondary/20 p-10 space-y-10 border border-primary/5 animate-slide-up">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-serif tracking-wide">Shipping Details</h2>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Where should we send your luxury pieces?</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                         Full Name
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        value={customerInfo.name}
                        onChange={handleInputChange}
                        placeholder="Jane Doe"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                         Email Address
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        value={customerInfo.email}
                        onChange={handleInputChange}
                        placeholder="jane@example.com"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                        <Phone size={12} /> Contact Number
                      </label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={customerInfo.phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          if (val.length <= 10) handleInputChange(e);
                        }}
                        placeholder="9876543210"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                        <MapPin size={12} /> City
                      </label>
                      <input 
                        type="text" 
                        name="city"
                        value={customerInfo.city}
                        onChange={handleInputChange}
                        placeholder="Mumbai"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                        State
                      </label>
                      <input 
                        type="text" 
                        name="state"
                        value={customerInfo.state}
                        onChange={handleInputChange}
                        placeholder="Maharashtra"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                        Pincode
                      </label>
                      <input 
                        type="text" 
                        name="pincode"
                        value={customerInfo.pincode}
                        onChange={handleInputChange}
                        placeholder="400001"
                        className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/60 flex items-center gap-2">
                      <MapPin size={12} /> Full Shipping Address
                    </label>
                    <textarea 
                      name="address"
                      value={customerInfo.address}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="Street, Apartment, Locality"
                      className="w-full bg-transparent border-b border-primary/20 py-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Summary */}
          {cartItems.length > 0 && checkoutStep === 'details' && (
            <div className="lg:col-span-1">
              <div className="bg-secondary/40 p-10 space-y-8 sticky top-32 animate-slide-up">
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
                </div>

                <div className="flex justify-between items-end pt-4 border-t border-primary/20">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold">Total</span>
                  <span className="text-2xl font-serif tracking-tight">₹{total}</span>
                </div>

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 shadow-soft"
                >
                  Proceed to Payment
                </button>
                
                <p className="text-[9px] text-center text-muted-foreground leading-relaxed uppercase tracking-widest">
                  Secure checkout processed via Maison <br /> Private Payment Gateway.
                </p>
              </div>
            </div>
          )}

          {checkoutStep === 'payment' && (
            <div className="lg:col-span-3 max-w-2xl mx-auto w-full space-y-12 py-10 animate-scale-in">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-serif tracking-wide">Secure Payment</h2>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Select your preferred payment method</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {(['upi', 'card', 'cod'] as const).map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`p-8 border flex flex-col items-center gap-4 transition-all duration-500 ${paymentMethod === method ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-primary/10 hover:border-primary/30'}`}
                  >
                    <div className={`p-4 rounded-full ${paymentMethod === method ? 'bg-gold text-white' : 'bg-secondary text-primary'}`}>
                      {method === 'upi' && <Phone size={20} />}
                      {method === 'card' && <User size={20} />}
                      {method === 'cod' && <ShoppingBag size={20} />}
                    </div>
                    <p className="text-[10px] uppercase tracking-widest font-bold">{method.toUpperCase()}</p>
                  </button>
                ))}
              </div>

              <div className="bg-secondary/30 p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Amount to Pay</span>
                  <span className="text-xl font-serif">₹{total}</span>
                </div>
                <button 
                  onClick={handleFinalOrder}
                  disabled={isProcessing}
                  className="w-full bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 disabled:opacity-50"
                >
                  {isProcessing ? 'Verifying...' : `Pay ₹${total} & Complete Order`}
                </button>
                <button 
                  onClick={() => setCheckoutStep('details')}
                  className="w-full text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors"
                >
                  Go Back to Details
                </button>
              </div>
            </div>
          )}

          {checkoutStep === 'success' && (
            <div className="lg:col-span-3 py-32 text-center space-y-10 animate-scale-in">
              <div className="inline-flex p-8 bg-emerald-50 text-emerald-500 rounded-full animate-bounce">
                <ShoppingBag size={48} />
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-serif">Thank You for Your Order</h2>
                <p className="text-muted-foreground font-light tracking-wide">Your luxury pieces are being prepared for delivery.</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-gold">Order ID: #{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
              </div>
              <div className="flex justify-center gap-6 pt-10">
                <Link to="/" className="px-10 py-4 bg-primary text-background text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all">
                  Return Home
                </Link>
                <button 
                  onClick={() => window.open(`https://wa.me/918714469891?text=${encodeURIComponent('Hi, I just placed an order on Maison. Please check.')}`, '_blank')}
                  className="px-10 py-4 border border-primary/20 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-background transition-all"
                >
                  Contact Support
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart;

