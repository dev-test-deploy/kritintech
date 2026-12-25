import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { ChatWidget } from '@/components/ChatWidget';

export function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white flex flex-col relative">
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
