import {FeaturesSection} from '@/components/landing/FeaturesSection';
import {FinalCtaSection} from '@/components/landing/FinalCtaSection';
import {HeroSection} from '@/components/landing/HeroSection';
import {HowItWorksSection} from '@/components/landing/HowItWorksSection';
import {WhyChooseSection} from '@/components/landing/WhyChooseSection';
import {WorkspacePreviewSection} from '@/components/landing/WorkspacePreviewSection';

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <WorkspacePreviewSection />
      <WhyChooseSection />
      <FinalCtaSection />
    </div>
  );
}
