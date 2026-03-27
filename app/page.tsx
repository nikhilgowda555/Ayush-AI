import { HeroSection } from "@/components/HeroSection";
import { DoctorValidation } from "@/components/DoctorValidation";
import { InvestorStory } from "@/components/InvestorStory";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <InvestorStory />
      <div className="relative border-t border-white/10">
        <DoctorValidation />
      </div>
    </div>
  );
}
