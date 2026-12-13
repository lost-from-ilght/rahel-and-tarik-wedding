import { SmoothScrollProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DesktopSideMargins } from "@/components/DesktopSideMargins";
import { HeroSection } from "@/components/sections/HeroSection";
import { BlessingSection } from "@/components/sections/BlessingSection";
import { CoupleSection } from "@/components/sections/CoupleSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { DetailsSection } from "@/components/sections/DetailsSection";
import { OutroSection } from "@/components/sections/OutroSection";

export default function WeddingShowcasePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <ThemeToggle />
      <DesktopSideMargins />

      <div className="relative min-h-screen w-full">
        <main className="mx-auto w-full max-w-[580px] bg-[var(--bg-primary)] md:border-x md:border-[var(--tibeb-border)] md:shadow-[0_0_80px_rgba(0,0,0,0.08)] dark:md:shadow-[0_0_90px_rgba(0,0,0,0.65)]">
          <HeroSection />
          <BlessingSection />
          <CoupleSection />
          <GallerySection />
          <DetailsSection />
          <OutroSection />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
