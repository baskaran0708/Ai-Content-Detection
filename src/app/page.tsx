import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import AIDetectionFeature from './components/AIDetectionFeature';
import PlagiarismFeature from './components/PlagiarismFeature';
import ReadabilityFeature from './components/ReadabilityFeature';

export default function Home() {
  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      <Header />
      <main>
        <Hero />
        <Features />
        <AIDetectionFeature />
        <PlagiarismFeature />
        <ReadabilityFeature />
        <HowItWorks />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
