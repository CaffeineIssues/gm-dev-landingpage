import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import ProjectLogos from '@/components/ProjectLogos';
import Highlights from '@/components/Highlights';
import Cases from '@/components/Cases';
import Services from '@/components/Services';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import PageEffects from '@/components/PageEffects';
import { company, contact, services } from '@/content/site';
import { siteUrl } from '@/content/url';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  legalName: company.legalName,
  url: siteUrl.href,
  logo: new URL('/logo/white.png', siteUrl).href,
  email: contact.email,
  telephone: '+5585996104200',
  address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
  founder: { '@type': 'Person', name: 'Gabriel', sameAs: 'https://www.linkedin.com/in/gmdoas-dev/' },
  areaServed: 'BR',
  makesOffer: services.map(({ label }) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: label } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }} />
      <PageEffects />
      <Nav />
      <main>
        <Hero />
        <div className="border-t border-line"><ProjectLogos /></div>
        <Highlights />
        <div className="bg-mist pb-5"><Cases /></div>
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
