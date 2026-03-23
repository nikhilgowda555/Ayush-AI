import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between">
        
        <div className="mb-8 md:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold font-heading tracking-tight text-white">Ayush AI</span>
          </div>
          <p className="text-white/40 text-sm max-w-sm">
            The future of healthcare intelligence. Designed to empower, not replace, clinical professionals.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-sm text-white/50">
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-white mb-2">Product</h4>
            <Link href="/" className="hover:text-white transition-colors">Diagnostics</Link>
            <Link href="/telemedicine" className="hover:text-white transition-colors">Telemedicine</Link>
            <Link href="/vault" className="hover:text-white transition-colors">Health Vault</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-bold text-white mb-2">Company</h4>
            <Link href="#" className="hover:text-white transition-colors">About</Link>
            <Link href="#" className="hover:text-white transition-colors">Careers</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>

      </div>
      <div className="mt-12 text-center text-xs text-white/30 border-t border-white/10 pt-8 max-w-[1400px] mx-auto">
        &copy; 2026 Ayush AI Inc. All rights reserved. Do not use as a substitute for professional medical advice.
      </div>
    </footer>
  );
}
