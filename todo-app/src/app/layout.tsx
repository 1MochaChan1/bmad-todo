
import type { Metadata } from "next";
import "./globals.css";
import { ClientProvider } from './ClientProvider';
import { Fredoka } from 'next/font/google';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400','600'],
  variable: '--font-fredoka',
});

export const metadata: Metadata = {
  title: "✨ Pastel Tasks - Bubbly Todo App",
  description: "Organize your life with bubbly, delightful simplicity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&family=Quicksand:wght@400;600&display=swap" rel="stylesheet" />
      </head>
  <body className={`${fredoka.className} antialiased`}>
        <ClientProvider>
          {children}
        </ClientProvider>
      </body>
    </html>
  );
}
