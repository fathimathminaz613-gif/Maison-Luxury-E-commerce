import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const Login: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome back to Maison", {
      description: "You have successfully signed in to your account."
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <header className="p-8">
        <Link to="/" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Maison
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-12 animate-slide-up">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-serif tracking-[0.2em]">MAISON</h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-semibold">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/70">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-primary/20 py-3 text-sm tracking-widest focus:outline-none focus:border-gold transition-colors"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/70">Password</label>
                  <a href="#" className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors">Forgot?</a>
                </div>
                <input 
                  type="password" 
                  className="w-full bg-transparent border-b border-primary/20 py-3 text-sm tracking-widest focus:outline-none focus:border-gold transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 shadow-soft">
              Sign In
            </button>
          </form>

          <div className="text-center space-y-4">
            <p className="text-xs font-light text-muted-foreground">Don't have an account?</p>
            <button 
              onClick={() => toast.info("Registration is currently exclusive.", {
                description: "Join our waitlist via the newsletter to get an invitation."
              })}
              className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-primary pb-1 hover:border-gold hover:text-gold transition-all"
            >
              Create an account
            </button>
          </div>
        </div>
      </main>

      <footer className="p-8 text-center">
        <p className="text-[8px] uppercase tracking-[0.3em] text-muted-foreground">© 2026 Maison. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Login;
