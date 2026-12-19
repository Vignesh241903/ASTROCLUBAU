"use client";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CosmicBackdrop from "@/components/CosmicBackdrop";
import {
  PageTransition,
  ScrollProgressRail,
} from "@/components/MotionPrimitives";

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const isTheaterMode = pathname === "/eyes";

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen flex flex-col bg-[#05060f] text-[#9da7ba]">
        <CosmicBackdrop />
        <ScrollProgressRail />
        <Navbar />
        <main className="relative z-10 flex-1">
          <PageTransition routeKey={pathname}>{children}</PageTransition>
        </main>
        {!isTheaterMode && <Footer />}
      </div>
    </MotionConfig>
  );
}
