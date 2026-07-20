"use client";

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <SmoothScroll>
        <LoadingScreen />
        <AnimatedBackground />
        <ScrollProgress />
        <CustomCursor />
        {children}
        <BackToTop />
      </SmoothScroll>
    </TooltipProvider>
  );
}
