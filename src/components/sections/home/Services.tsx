"use client";

import { Layers } from "lucide-react";
import { useCalendly } from "@/components/ui/CalendlyModal";
import TextBox from "@/components/ui/TextBox";

const Services = () => {
  const { open } = useCalendly();

  return (
    <section aria-label="Services section" className="py-20">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <TextBox
          tag="Our Services"
          tagIcon={Layers}
          title="Your Digital Powerhouse"
          description="Providing end-to-end solutions for brands to thrive in the ever-evolving digital landscape."
          primaryButton={{ text: "Book a Call", onClick: open }}
        />

        <div className="card rounded">
          <div className="rounded overflow-hidden relative p-6 xl:p-8 2xl:p-10 bg-black">
            <div className="absolute inset-0 rounded pointer-events-none z-1 inner-glow" />
            <video
              src="/videos/servicesmax.mp4"
              className="w-full aspect-32/11 object-cover mask-fade-xy"
              autoPlay
              muted
              playsInline
              loop
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
