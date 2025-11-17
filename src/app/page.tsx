import { Hero } from '@/components/sections/Hero';
import { WhyBulgaria } from '@/components/sections/WhyBulgaria';
import { UniversityList } from '@/components/sections/UniversityList';
import { Eligibility } from '@/components/sections/Eligibility';
import { CostCalculator } from '@/components/sections/CostCalculator';
import { Specializations } from '@/components/sections/Specializations';
import { FmgeInfo } from '@/components/sections/FmgeInfo';
import { Faq } from '@/components/sections/Faq';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <WhyBulgaria />
        <UniversityList />
        <Eligibility />
        <CostCalculator />
        <Specializations />
        <FmgeInfo />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
