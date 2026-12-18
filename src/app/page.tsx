import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import Cases from '@/components/Cases';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Highlights />
        <Cases />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
