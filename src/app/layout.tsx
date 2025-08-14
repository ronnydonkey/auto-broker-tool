import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { TOOL_CONFIG } from '@/config/tool-config';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${TOOL_CONFIG.name} - ${TOOL_CONFIG.tagline}`,
  description: TOOL_CONFIG.description,
  keywords: TOOL_CONFIG.seo?.keywords || [],
  openGraph: {
    title: TOOL_CONFIG.name,
    description: TOOL_CONFIG.tagline,
    images: [TOOL_CONFIG.seo?.ogImage || '/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TOOL_CONFIG.name,
    description: TOOL_CONFIG.tagline,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <nav className="border-b border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">
                  {TOOL_CONFIG.name}
                </h1>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}