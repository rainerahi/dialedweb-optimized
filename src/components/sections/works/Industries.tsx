"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Waypoints, Bot, House, CloudUpload, Ship, Plane } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import TextBox from "@/components/ui/TextBox";

interface Industry {
  icon: LucideIcon;
  title: string;
  videoSrc: string;
}

const INDUSTRIES: Industry[] = [
  { icon: Bot, title: "Technology & AI", videoSrc: "/videos/AIAnimation.mp4" },
  { icon: House, title: "Real Estate & Development", videoSrc: "/videos/RealAnimation.mp4" },
  { icon: CloudUpload, title: "SaaS", videoSrc: "/videos/SaasAnimation.mp4" },
  { icon: Ship, title: "Supply Chain & Logistics", videoSrc: "/videos/SupplyAnimation.mp4" },
  { icon: Plane, title: "Luxury Travel & Hospitality", videoSrc: "/videos/LuxuryAnimation.mp4" },
];

const IndustryItem = ({ industry }: { industry: Industry }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const Icon = industry.icon;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 p-3 xl:p-4 2xl:p-5">
      <div className="flex items-center gap-3 md:w-1/3">
        <div className="flex items-center justify-center size-10 rounded card">
          <Icon className="size-5 text-foreground" />
        </div>
        <h3 className="text-xl md:text-2xl font-medium text-foreground">{industry.title}</h3>
      </div>
      <div className="w-full md:w-2/3 aspect-video relative overflow-hidden rounded">
        <motion.div style={{ width }} className="absolute inset-y-0 left-0 overflow-hidden">
          <video
            src={industry.videoSrc}
            className="h-full w-auto min-w-full object-cover rounded"
            autoPlay
            muted
            playsInline
            loop
          />
        </motion.div>
      </div>
    </div>
  );
};

const Industries = () => {
  return (
    <section aria-label="Industries section" className="py-20">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <TextBox
          tag="Industries"
          tagIcon={Waypoints}
          title="Driving Innovation Across Diverse Industries"
          description="Our experience fuels tailored solutions for every unique challenge."
        />

        <div className="flex flex-col gap-3 xl:gap-4 2xl:gap-5">
          {INDUSTRIES.map((industry) => (
            <div key={industry.title} className="card rounded">
              <IndustryItem industry={industry} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
