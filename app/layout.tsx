import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css'; 

// Import Navbar và Footer vào file Layout tổng
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'TienPortfolio — Data Engineer & Analyst',
  description: 'CS student at HCMUT building ETL pipelines, Kafka streaming systems, ML models, and NLP tools.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <head>
        <link 
          rel="stylesheet" 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        />
      </head>
      
      <body className={`${plusJakartaSans.className} bg-slate-50 text-slate-800 antialiased`}>
        {/* Navbar nằm cố định ở đây */}
        <Navbar />

        {/* Nội dung trang web */}
        <main>
          {children}
        </main>

        <Footer />
        
        {/* Script tracking giữ nguyên */}
      </body>
    </html>
  );
}