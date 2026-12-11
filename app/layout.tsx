import type { Metadata } from 'next';
import '@/app/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.greatlark.com'),
  title: 'Greatlark Finserve — Capital Markets & Wealth Management | Delhi NCR',
  description:
    'Greatlark Finserve connects investors with Capital Markets and Wealth Management — offering Equity & Stock Trading, Demat Services, Algo Trading, Investor Education, Fixed Income, PMS, AIF, and tailored Investment Solutions across Delhi NCR.',
  keywords:
    'Greatlark Finserve, Capital Markets, Wealth Management, Equity Stock Trading, Demat Services, Algo Trading, Investor Education, Fixed Income Investments, PMS, AIF, Investment Solutions, Delhi NCR',
  openGraph: {
    title: 'Greatlark Finserve — Capital Markets & Wealth Management Advisory',
    description:
      'Beyond Investing. Towards Wealth Creation. Explore Equity & Stock Trading, Demat Services, Algo Trading, Fixed Income Investments, PMS, AIF, and bespoke Investment Solutions with Greatlark Finserve.',
    url: 'https://www.greatlark.com',
    siteName: 'Greatlark',
    type: 'website',
    images: [
      {
        url: '/images/logo.png',
        width: 429,
        height: 117,
        alt: 'Greatlark Finserve LLP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Greatlark Finserve — Capital Markets & Wealth Management',
    description:
      'Explore Equity & Stock Trading, Demat Services, Algo Trading, Investor Education, Fixed Income, PMS, AIF, and Investment Solutions at Greatlark Finserve.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.greatlark.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
