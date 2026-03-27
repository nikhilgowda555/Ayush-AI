import { NutritionistPortal } from "@/components/NutritionistPortal";
import { Navbar } from "@/components/Navbar";

export default function NutritionistPage() {
  return (
    <main className="min-h-screen bg-black relative">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.05)_0%,transparent_70%)] pointer-events-none" />
      <Navbar />
      <NutritionistPortal />
    </main>
  );
}
