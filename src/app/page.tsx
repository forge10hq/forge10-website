import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Problem } from '@/components/Problem';
import { HowItWorks } from '@/components/HowItWorks';
import { Scoring } from '@/components/Scoring';
import { Audience } from '@/components/Audience';
import { Pilot } from '@/components/Pilot';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/fx/SmoothScroll';
import { Cursor } from '@/components/fx/Cursor';

export default function Home() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SmoothScroll />
      <Cursor />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Problem />
        <HowItWorks />
        <Scoring />
        <Audience />
        <Pilot />
      </main>
      <Footer />
    </div>
  );
}
