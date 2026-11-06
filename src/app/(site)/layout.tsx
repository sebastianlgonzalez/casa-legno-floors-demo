import "./styles.css";

import Header from '@/src/components/header/Header';

import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-background">
        <div className="absolute inset-0 -z-10 bg-[url('/AdobeStock_231617178.jpeg')] bg-size-[2000px_auto] bg-repeat opacity-10" />
        <Header />
        {children}
      </body>
    </html>
  );
}