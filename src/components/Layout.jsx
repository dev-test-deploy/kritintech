import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { ChatWidget } from '@/components/ChatWidget';

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10] flex flex-col relative transition-colors duration-200">
      <Header />
      <main id="main-content" className="flex-grow">
        <Breadcrumb />
        {children || <Outlet />}
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default Layout;
