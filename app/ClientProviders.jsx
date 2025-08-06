// app/ClientProviders.jsx
'use client';

import { SessionProvider } from 'next-auth/react';
import { CartProvider } from '../context/CartContext';
import Header from '../components/Header';
import { useEffect } from 'react';
import Footer from '../components/layout/Footer'



export default function ClientProviders({ children }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('preline/dist/preline').then(() => {
        if (window.HSStaticMethods) {
          window.HSStaticMethods.autoInit();
        }
      });
    }
  }, []);
  return (
    <SessionProvider>
      <CartProvider>
        <Header />
        {children}
        <Footer />
      </CartProvider>
    </SessionProvider>
  );
}
