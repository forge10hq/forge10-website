import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Ticker } from '@/components/Ticker';
import { HowItWorks } from '@/components/HowItWorks';
import { OldVsForge } from '@/components/OldVsForge';
import { Builders } from '@/components/Builders';
import { Startups } from '@/components/Startups';
import { Season } from '@/components/Season';
import { Faq } from '@/components/Faq';
import { Join } from '@/components/Join';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <HowItWorks />
        <OldVsForge />
        <Builders />
        <Startups />
        <Season />
        <Faq />
        <Join />
      </main>
      <Footer />
    </div>
  );
}
