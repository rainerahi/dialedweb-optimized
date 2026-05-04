"use client";

import { Globe as GlobeIcon } from "lucide-react";
import { useCalendly } from "@/components/ui/CalendlyModal";
import TextAnimation from "@/components/ui/TextAnimation";
import Tag from "@/components/ui/Tag";

const TEAM_IMAGES = [
  "/images/lorenzo.webp",
  "/images/idan2.webp",
  "/images/matvey3.webp",
];

const Globe = () => {
  const { open } = useCalendly();

  return (
    <section aria-label="Globe section" className="py-20">
      <div className="w-content-width mx-auto">
        <div className="card rounded">
          <div className="bg-black rounded overflow-hidden relative flex max-md:flex-col items-center max-md:justify-center gap-8 xl:gap-10 2xl:gap-12 p-6 md:p-14 xl:p-18 2xl:p-22">
            <div className="absolute inset-0 rounded pointer-events-none z-1 inner-glow" />
            <div className="w-[45%] max-md:w-full flex items-center justify-center max-md:text-center">
              <div className="flex flex-col gap-4 max-md:items-center">
                <Tag icon={GlobeIcon} className="w-fit">Our Global Team</Tag>

                <TextAnimation
                  text="Bridging Cultures, Driving Innovation."
                  variant="slide-up"
                  gradientText={true}
                  tag="h2"
                  className="text-6xl font-bold text-balance"
                />

                <button onClick={open} className="group flex items-center justify-between gap-4 mt-2 px-4 py-2 primary-button rounded-full cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full active-dot" />
                    <span className="text-base truncate overflow-hidden">
                      {[..."Book a Call Today"].map((char, index) => (
                        <span
                          key={index}
                          className="inline-block transition-transform duration-400 ease-out md:group-hover:-translate-y-[1.25em]"
                          style={{ textShadow: "0 1.25em currentColor", transitionDelay: `${index * 0.01}s`, whiteSpace: char === " " ? "pre" : undefined }}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="flex items-center">
                    {TEAM_IMAGES.map((src, i) => (
                      <div
                        key={src}
                        className="size-10 rounded-full overflow-hidden bg-card border-2 border-background"
                        style={{ marginLeft: i > 0 ? "-0.75rem" : 0 }}
                      >
                        <img src={src} className="w-full h-full object-cover object-top" alt="" />
                      </div>
                    ))}
                  </div>
                </button>
              </div>
            </div>

            <div className="w-[55%] max-md:w-full flex items-center justify-center">
              <video
                src="/videos/planet4.mp4"
                className="w-full h-auto mask-fade-xy"
                autoPlay
                muted
                playsInline
                loop
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Globe;
