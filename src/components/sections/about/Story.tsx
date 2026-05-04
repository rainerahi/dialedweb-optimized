"use client";

import TextAnimation from "@/components/ui/TextAnimation";

const Story = () => {
  return (
    <section aria-label="Story section" className="py-20">
      <div className="w-content-width mx-auto">
        <TextAnimation
          text="At Dialedweb, we embody the startup mindset. Dynamic, innovative, and hungry to make a difference. We don't just create amazing works, we partner with our clients to revolutionize their industries through groundbreaking digital experiences. From redefining brand engagement to boosting conversions, every project we take on is an opportunity to challenge the norm, deliver excellence, and leave an impact."
          variant="slide-up"
          gradientText={true}
          tag="p"
          className="text-6xl font-medium leading-snug"
        />
      </div>
    </section>
  );
};

export default Story;
