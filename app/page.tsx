import { HeroSection } from "@/components/HeroSection";
import { DoctorValidation } from "@/components/DoctorValidation";

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <div className="relative border-t border-white/10">
        <DoctorValidation />
      </div>
    </div>
  );
}
