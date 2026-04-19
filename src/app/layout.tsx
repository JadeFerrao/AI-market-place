import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import StyledComponentsRegistry from '@/lib/registry';
import ThemeProvider from '@/styles/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aether — AI Marketplace for Creators',
  description:
    'Discover, build, and sell small AI tools, games, and experimental ideas on the Aether marketplace. The future of creator-powered intelligence.',
  keywords: ['AI', 'marketplace', 'tools', 'games', 'creators', 'machine learning'],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Aether — AI Marketplace for Creators',
    description:
      'Discover, build, and sell small AI tools, games, and experimental ideas.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>{children}</ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
