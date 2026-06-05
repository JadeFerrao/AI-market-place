import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureGrid from '@/components/FeatureGrid';
import CreatorFeatures from '@/components/CreatorFeatures';
import MarketPreview from '@/components/MarketPreview';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureGrid />
        <CreatorFeatures />
        <MarketPreview />
      </main>
      <Footer />
    </>
  );
}

