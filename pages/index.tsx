import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>SYO Energy Solutions - Solar & Backup Power Systems</title>
        <meta name="description" content="Fix your power problems permanently. Solar installation, backup power systems, electrical wiring & smart home integration. Book your free inspection today!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="SYO Energy Solutions - Reliable Energy Solutions" />
        <meta property="og:description" content="No fuel. No noise. Just stable, smart energy for your home or business." />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="solar installation, backup power, electrical systems, smart home, solar panels, energy solutions, Nigeria" />
      </Head>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <CTA />
      <Footer />
    </>
  );
}
