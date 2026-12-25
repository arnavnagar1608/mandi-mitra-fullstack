'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';
import { useAuth } from '@/context/AuthContext';
import { 
  Menu, 
  X, 
  Search,
  Bell,
  LogIn,
  UserPlus,
  LogOut,
  User,
  ShieldCheck
} from 'lucide-react';

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setFontSizeClass] = useState<'normal' | 'large' | 'small'>('normal');

  const navLinks = [
    { href: '/', label: language === 'hi' ? 'मुख्य पृष्ठ' : 'Home' },
    { href: '/login', label: language === 'hi' ? 'किसान पंजीकरण' : 'Farmer Registration' },
    { href: '/centers', label: language === 'hi' ? 'स्लॉट बुकिंग' : 'Slot Booking' },
    { href: '/queue', label: language === 'hi' ? 'कतार स्थिति' : 'Track Status' },
    { href: '/centers', label: language === 'hi' ? 'खरीद केंद्र' : 'Procurement Centers' },
    { href: '/guidelines', label: language === 'hi' ? 'दिशानिर्देश' : 'Guidelines' },
    { href: '/services', label: language === 'hi' ? 'सेवाएं ˅' : 'Services ˅' },
  ];

  return (
    <header className="w-full">
      
      {/* 1. TOP BAR */}
      <div className="bg-[#0f4a2b] text-white text-[11px] sm:text-xs py-1 px-4 sm:px-6 lg:px-8 border-b border-[#0a351f] flex flex-wrap justify-between items-center h-auto sm:h-8 gap-2">
        <div className="flex items-center space-x-2 sm:space-x-4 flex-wrap gap-1">
          <span className="font-medium hidden sm:inline">
            {language === 'hi' ? 'भारत सरकार' : 'Government of India'}
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="font-medium hidden sm:inline">
            {language === 'hi' ? 'कृषि एवं किसान कल्याण विभाग' : 'Department of Agriculture & Farmers Welfare'}
          </span>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4 mt-1 sm:mt-0 flex-wrap gap-2">
          <a href="#main-content" className="hover:underline touch-target px-2 py-1">
            {language === 'hi' ? 'मुख्य सामग्री' : 'Skip to Main Content'}
          </a>
          <span className="text-white/40 hidden sm:inline">|</span>
          
          <div className="flex items-center space-x-1 sm:space-x-2 font-medium">
            <button type="button" onClick={() => setFontSizeClass('small')} className="touch-target hover:text-gray-200 px-1.5 py-0.5">A-</button>
            <button type="button" onClick={() => setFontSizeClass('normal')} className="touch-target hover:text-gray-200 px-1 py-0.5">A</button>
            <button type="button" onClick={() => setFontSizeClass('large')} className="touch-target hover:text-gray-200 px-1.5 py-0.5">A+</button>
          </div>

          <span className="text-white/40 hidden sm:inline">|</span>

          <button
            onClick={toggleLanguage}
            type="button"
            className="touch-target flex items-center gap-1 hover:text-gray-200 px-2 py-1"
          >
            <GlobeIcon />
            <span className="hidden sm:inline">{language === 'en' ? 'हिन्दी' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* 2. MIDDLE BAR */}
      <div className="bg-white py-3 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <Image
              src="/emblem-of-india.svg"
              alt="State Emblem of India"
              width={32}
              height={44}
              className="h-8 sm:h-10 w-auto object-contain"
              priority
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-[#14532d] leading-tight font-sans">
                {language === 'hi' ? 'मंडी मित्र' : 'Mandi Mitra'}
              </span>
              <span className="text-xs sm:text-sm text-[#14532d] font-medium leading-tight">
                {language === 'hi' ? 'किसान पोर्टल' : 'Farmer Portal'}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-3 sm:gap-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder={language === 'hi' ? 'खोजें...' : 'Search...'} 
                className="pl-3 pr-8 py-1.5 border border-gray-300 rounded-sm text-sm focus:outline-none focus:border-[#14532d]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2" />
            </div>
            
            <button className="relative p-1 text-[#f97316]" title={language === 'hi' ? 'सूचनाएं' : 'Notifications'}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2 ml-2">
                <Link href="/dashboard" className="touch-target flex items-center gap-2 px-3 py-1.5 border border-[#14532d] text-[#14532d] hover:bg-gray-50 rounded-sm text-sm font-medium">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}</span>
                </Link>
                <button onClick={logout} className="touch-target flex items-center gap-2 px-3 py-1.5 bg-[#14532d] text-white hover:bg-[#0f3d21] rounded-sm text-sm font-medium">
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'hi' ? 'लॉगआउट' : 'Logout'}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <Link
                  href="/login"
                  className="touch-target flex items-center gap-2 px-3 py-1.5 border border-[#14532d] text-[#14532d] hover:bg-gray-50 rounded-sm text-sm font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'hi' ? 'लॉगिन' : 'Login'}</span>
                </Link>
                <Link
                  href="/login"
                  className="touch-target flex items-center gap-2 px-3 py-1.5 bg-[#14532d] text-white hover:bg-[#0f3d21] rounded-sm text-sm font-medium"
                >
                  <UserPlus className="w-4 h-4" />
                  <span className="hidden sm:inline">{language === 'hi' ? 'पंजीकरण' : 'Register'}</span>
                </Link>
              </div>
            )}

            {/* Quick Officer/Admin Desk Access */}
            <Link
              href="/admin"
              className="touch-target flex items-center gap-1 px-3 py-1.5 bg-[#fff7ed] hover:bg-[#ffedd5] text-[#c2410c] border border-[#ea580c]/50 rounded-sm text-xs font-bold uppercase transition"
              title={language === 'hi' ? 'अधिकारी लॉगिन / डैशबोर्ड' : 'Officer Login / Dashboard'}
            >
              <ShieldCheck className="w-4 h-4 text-[#ea580c]" />
              <span className="hidden sm:inline">{language === 'hi' ? 'एडमिन' : 'Admin'}</span>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="touch-target p-2 text-gray-600">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM NAVIGATION BAR */}
      <nav className="bg-[#115e32] text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between -mx-4">
            
            {/* Left Nav Links */}
            <div className="flex items-center">
              {navLinks.map((item) => {
                const isActive = pathname === item.href && item.href !== '/centers' && item.href !== '/queue' && item.href !== '/login';
                return (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className={`px-3.5 py-3 text-sm font-medium transition-colors border-r border-[#1a7841] first:border-l ${
                      isActive ? 'bg-[#0f4a2b]' : 'hover:bg-[#0f4a2b]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Rightmost Admin Dashboard Button */}
            <div className="flex items-center pr-3">
              <Link
                href="/admin"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xs font-bold text-xs uppercase tracking-wide transition shadow-sm border ${
                  pathname.startsWith('/admin')
                    ? 'bg-white text-[#115e32] border-white'
                    : 'bg-[#ea580c] hover:bg-[#c2410c] text-white border-[#9a3412]'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'hi' ? 'अधिकारी / एडमिन डैशबोर्ड' : 'Admin Dashboard'}</span>
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* 4. MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#115e32] text-white px-4 pt-3 pb-6 shadow-lg border-t border-[#0f4a2b] safe-area-bottom">
           <div className="flex flex-col space-y-0.5">
            {navLinks.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="touch-target block px-4 py-3.5 text-sm font-medium border-b border-[#0f4a2b]/30 last:border-0 hover:bg-[#0f4a2b]/50 transition"
              >
                {item.label}
              </Link>
            ))}
           </div>
           
           <div className="mt-5 pt-4 border-t border-[#0f4a2b] flex flex-col gap-2">
            {isAuthenticated && user ? (
              <>
                <Link href="/dashboard" className="touch-target block px-4 py-3 bg-white text-[#115e32] rounded-lg text-sm font-bold text-center border border-[#115e32]/20">
                  {language === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
                </Link>
                <button onClick={logout} className="touch-target block px-4 py-3 bg-red-600 text-white rounded-lg text-sm font-bold text-center">
                  {language === 'hi' ? 'लॉगआउट' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="touch-target block px-4 py-3 bg-white text-[#115e32] rounded-lg text-sm font-bold text-center border border-[#115e32]/20">
                  {language === 'hi' ? 'लॉगिन' : 'Login'}
                </Link>
                <Link href="/login" className="touch-target block px-4 py-3 bg-[#f97316] text-white rounded-lg text-sm font-bold text-center">
                  {language === 'hi' ? 'पंजीकरण' : 'Register'}
                </Link>
              </>
            )}
            <Link 
              href="/admin" 
              onClick={() => setMobileMenuOpen(false)}
              className="touch-target flex items-center justify-center gap-2 px-4 py-3 bg-[#ea580c] hover:bg-[#c2410c] text-white rounded-lg text-sm font-bold text-center mt-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{language === 'hi' ? 'अधिकारी / एडमिन डैशबोर्ड' : 'Admin Dashboard'}</span>
            </Link>
           </div>
        </div>
      )}

    </header>
  );
}

function GlobeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );
}
