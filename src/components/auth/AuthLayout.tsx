import React, { ReactNode } from 'react';

export interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col lg:flex-row overflow-x-hidden">
      {/* Left Column: Visual Showcase Section */}
      <div className="relative hidden lg:flex lg:w-7/12 flex-col justify-between p-12 bg-slate-900 overflow-hidden border-r border-slate-800">
        {/* Background Image with Ambient Glow Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-10000 hover:scale-100"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-3xl rounded-full pointer-events-none animate-pulse-glow" />

        {/* Top Header Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white">Rent<span className="text-blue-500">Ease</span></span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block -mt-1">Property Marketplace</span>
          </div>
        </div>

        {/* Center Content / Hero Statement */}
        <div className="relative z-10 max-w-xl my-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            #1 Rated Rental Property Platform
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight tracking-tight">
            Find your dream rental home <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">effortlessly</span>.
          </h1>

          <p className="text-slate-300 text-base leading-relaxed">
            Connect directly with verified property owners, explore virtual tours, and lock in your next rental apartment with zero hassle.
          </p>

          {/* Quick Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
            <div>
              <div className="text-2xl font-bold text-white">10K+</div>
              <div className="text-xs text-slate-400 font-medium">Verified Homes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">99.4%</div>
              <div className="text-xs text-slate-400 font-medium">Satisfied Tenants</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">4.9 ★</div>
              <div className="text-xs text-slate-400 font-medium">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Bottom Testimonial Banner */}
        <div className="relative z-10 p-5 rounded-2xl glass-panel-light flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
            alt="Customer Testimonial"
            className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/50 shrink-0"
          />
          <div>
            <p className="text-xs text-slate-200 italic">
              "RentEase made finding an apartment in the city completely seamless. Signed my lease in less than 48 hours!"
            </p>
            <p className="text-[11px] font-semibold text-slate-400 mt-1">
              — Elena Rostova, Verified Tenant
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Form Container */}
      <div className="w-full lg:w-5/12 flex items-center justify-center p-6 sm:p-10 lg:p-12 relative">
        <div className="w-full max-w-md space-y-8 animate-fade-in">
          {/* Mobile Logo View */}
          <div className="lg:hidden flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-2xl font-extrabold text-white">Rent<span className="text-blue-500">Ease</span></span>
          </div>

          {/* Title Header */}
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-slate-400">
              Please enter your details to access your account.
            </p>
          </div>

          {/* Form Card Container */}
          <div className="bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-xl">
            {children}
          </div>

          {/* Footer Privacy & Terms */}
          <p className="text-center text-[11px] text-slate-500">
            Protected by reCAPTCHA & subject to RentEase{' '}
            <a href="#privacy" className="underline hover:text-slate-400">Privacy Policy</a> &{' '}
            <a href="#terms" className="underline hover:text-slate-400">Terms of Service</a>.
          </p>
        </div>
      </div>
    </div>
  );
};
