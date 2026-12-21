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

export const metadata: Metadata = {
  title: 'GM Desenvolvimento | Software sob medida e resgate de projetos',
  description:
    'Software house enxuta em Fortaleza. Criamos software sob medida e resgatamos projetos travados: web, mobile e APIs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
