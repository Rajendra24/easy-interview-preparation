import type {Metadata} from 'next';
import {Inter, JetBrains_Mono} from 'next/font/google';
import type {ReactNode} from 'react';
import {AuthProvider} from '@/components/auth/AuthProvider';
import {PublicShell} from '@/components/PublicShell';
import {ThemeProvider} from '@/components/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Interview Preparation',
  description:
    'A clean, focused interview preparation web application with light and dark mode support.',
  openGraph: {
    title: 'Interview Preparation',
    description:
      'A clean, focused interview preparation web application with light and dark mode support.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interview Preparation',
    description:
      'A clean, focused interview preparation web application with light and dark mode support.',
  },
};

const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || (!stored && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: themeInitScript}} />
      </head>
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-brand selection:text-brand-foreground transition-colors duration-200 ease-out">
        <ThemeProvider>
          <AuthProvider>
            <PublicShell>{children}</PublicShell>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
