import React from 'react';
import { LoginForm } from '../components/auth/LoginForm';

export const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900">
      {/* Top Header / Branding Bar */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20">
            R
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Rent<span className="text-blue-600">Ease</span>
          </span>
        </div>
        <a
          href="#help"
          onClick={(e) => e.preventDefault()}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded px-2 py-1 transition-colors"
        >
          Need help?
        </a>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
          {/* Subtle Decorative Side Panel for Large Screens */}
          <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 p-8 text-white flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-indigo-500/30 rounded-full blur-3xl" />

            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-xs font-medium rounded-full mb-6 text-blue-100">
                Property Management Platform
              </span>
              <h2 className="text-2xl font-bold tracking-tight leading-tight">
                Simplicity in renting and property management.
              </h2>
              <p className="text-blue-100 text-xs mt-3 leading-relaxed">
                Connect directly with tenants and property owners in a seamless, secure environment.
              </p>
            </div>

            <div className="relative z-10 border-t border-white/10 pt-6">
              <blockquote className="text-xs text-blue-100 italic">
                &ldquo;RentEase transformed how we handle leases and listings.&rdquo;
              </blockquote>
              <p className="text-[11px] font-semibold text-white mt-2">
                — Trusted by 10,000+ property managers
              </p>
            </div>
          </div>

          {/* Login Form Container */}
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h1>
              <p className="text-slate-500 text-xs mt-1">
                Select your account role and enter your credentials to continue.
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </main>

      {/* Accessible Footer */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} RentEase Inc. All rights reserved.</p>
      </footer>
    </div>
  );
};
