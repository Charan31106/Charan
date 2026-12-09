import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { SystemsGrid } from "@/components/systems-grid";
import { EngineeringLab } from "@/components/engineering-lab";
import { Journey } from "@/components/journey";
import { BeyondBuilding } from "@/components/beyond-building";
import { CurrentlyBuilding } from "@/components/currently-building";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ECEEngineeringEnvironment } from "@/components/ece-engineering-environment";
import { ResumeModal } from "@/components/resume-modal";
import { CommandPalette } from "@/components/command-palette";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-white selection:bg-cyan-400 selection:text-[#030714] relative">
      <ECEEngineeringEnvironment />
      <Navigation />
      <Hero />
      <SystemsGrid />
      <EngineeringLab />
      <Journey />
      <BeyondBuilding />
      <CurrentlyBuilding />
      <Contact />
      <Footer />
      <ResumeModal />
      <CommandPalette />
    </main>
  );
}
