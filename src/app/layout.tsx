import { siteUrl } from '@/content/url';
import './globals.css';
import type { Metadata } from 'next';
import { Archivo, Montserrat } from 'next/font/google';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const title = 'GM Desenvolvimento | Software sob medida e resgate de projetos';
const description = 'Criamos aplicativos, sistemas web e APIs e retomamos projetos de software parados. De Fortaleza para todo o Brasil.';
const image = { url: new URL('/gm-social.png', siteUrl).href, width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'GM Desenvolvimento', locale: 'pt_BR', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
