"use client";

import { Settings } from "lucide-react";
import { cls } from "@/lib/utils";
import TextBox from "@/components/ui/TextBox";
import ScrollReveal from "@/components/ui/ScrollReveal";

const SERVICES = [
  {
    title: "Web Development",
    description: "Your website should be more than functional—it should resonate. We craft bespoke digital experiences that merge innovation with creativity, delivering intuitive, visually stunning platforms that captivate audiences, reflect your brand's essence, and adapt to future opportunities.",
    videoSrc: "/videos/aboutvideo1.mp4",
  },
  {
    title: "Marketing",
    description: "Impactful marketing goes beyond visibility—it creates connections. We fuse creativity with analytics to craft adaptive strategies that engage your audience authentically, keeping your brand relevant and resonant while delivering measurable results in an ever-evolving digital world.",
    videoSrc: "/videos/aboutvideo2.mp4",
  },
  {
    title: "Design",
    description: "Design is your brand's voice. We craft visuals and layouts that communicate purpose, inspire trust, and connect emotionally. By harmonizing artistry with intent, our designs transform user interactions into meaningful, memorable experiences that align with your identity.",
    videoSrc: "/videos/aboutvideo3.mp4",
  },
  {
    title: "Software Development",
    description: "We build custom software that evolves with your business. By addressing unique challenges, our tailored solutions streamline workflows, eliminate inefficiencies, and foster innovation—empowering you to scale, adapt, and maintain a competitive edge in an ever-changing landscape.",
    videoSrc: "/videos/aboutvideo4.mp4",
  },
];

const Services = () => {
  return (
    <section aria-label="Services section" className="py-20">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <TextBox
          tag="Our Services"
          tagIcon={Settings}
          title="Accelerate Growth with Our End-to-End Solutions"
          description="Eliminate disconnected systems and scattered efforts with our unified approach."
        />

        <div className="flex flex-col gap-5">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.title} variant="slide-up" className="card rounded">
              <div
                className={cls(
                  "bg-black rounded overflow-hidden relative flex flex-col gap-5 md:gap-12 p-5 md:p-12",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                <div className="absolute inset-0 rounded pointer-events-none z-1 inner-glow" />
                <div className="flex flex-col justify-center w-full md:w-1/2 gap-3 z-2">
                  <span className="flex items-center justify-center size-8 mb-1 text-sm rounded primary-button text-primary-cta-text">
                    {index + 1}
                  </span>
                  <h3 className="text-6xl font-semibold leading-tight text-balance bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">{service.title}</h3>
                  <p className="text-base leading-snug text-foreground/75 text-balance">{service.description}</p>
                </div>
                <div className="w-full md:w-1/2 aspect-square rounded overflow-hidden z-2">
                  <video
                    src={service.videoSrc}
                    className="w-full h-full object-cover mask-fade-xy"
                    autoPlay
                    muted
                    playsInline
                    loop
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
