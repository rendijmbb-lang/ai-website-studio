import { Background } from '@/components/Background';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { WhyLearn } from '@/components/sections/WhyLearn';
import { Testimonials } from '@/components/sections/Testimonials';
import { Portfolio } from '@/components/sections/Portfolio';
import { Pricing } from '@/components/sections/Pricing';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ui/ScrollProgress';

export default function Home() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <WhyLearn />
        <Testimonials />
        <Portfolio />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
