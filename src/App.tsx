import { AboutSection } from './components/AboutSection';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { HeroStage } from './components/HeroStage';
import { InterviewSection } from './components/InterviewSection';
import { QuickCalculator } from './components/QuickCalculator';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <main className="min-h-screen bg-[#0F1A33] text-[#AEB6CF]">
      <HeroStage />
      <AboutSection />
      <FeaturesSection />
      <QuickCalculator />
      <InterviewSection />
      <DownloadSection />
      <FinalCtaSection />
    </main>
  );
}
