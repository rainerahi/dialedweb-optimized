"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { cls } from "@/lib/utils";
import LightRaysCornerBackground from "@/components/ui/LightRaysCornerBackground";
import TextBox from "@/components/ui/TextBox";
import ButtonBubble from "@/components/ui/ButtonBubble";

interface CarouselImage {
  src: string;
  alt: string;
  name: string;
  logo: string;
}

const CAROUSEL_IMAGES: CarouselImage[] = [
  { src: "/mockups/kinimaticmax.webp", alt: "Kinimatic project", name: "Kinimatic", logo: "/logos/kinimatic.webp" },
  { src: "/mockups/heavemax.webp", alt: "Heave project", name: "Heave Corp", logo: "/logos/heavecorp.webp" },
  { src: "/mockups/essentiamax.webp", alt: "Essentia project", name: "Essentia", logo: "/logos/essentia.webp" },
  { src: "/mockups/peakmax.webp", alt: "Peak project", name: "Peak Creations", logo: "/logos/peakcreations.webp" },
  { src: "/mockups/vitamax.webp", alt: "Vita Lenta project", name: "Vita Lenta", logo: "/logos/vitalenta.webp" },
];

const CAROUSEL_INTERVAL = 4000;
const RESPONSIVE_GAP = "gap-3 xl:gap-4 2xl:gap-5";
const RESPONSIVE_PADDING = "p-3 xl:p-4 2xl:p-5";
const CARD = "card rounded overflow-hidden relative";
const CARD_MOBILE = "card rounded-md overflow-hidden relative";

const SIZE_VARIANTS = {
  default: { logo: "h-[calc(var(--text-base)*2)]", text: "text-base", badge: "size-4", image: "" },
  mobile: { logo: "h-[calc(var(--text-sm)*2)]", text: "text-sm", badge: "size-5", image: "scale-150" },
} as const;

const Video = ({ src, className }: { src: string; className?: string }) => (
  <video src={src} className={cls("w-full h-full object-cover", className)} autoPlay muted playsInline loop />
);

const ClientBar = ({ logo, name, size = "default" }: { logo: string; name: string; size?: keyof typeof SIZE_VARIANTS }) => {
  const { logo: logoSize, text: textSize, badge: badgeSize } = SIZE_VARIANTS[size];
  return (
    <div className={cls("absolute bottom-0 left-0 w-full flex items-center gap-2 bg-linear-to-t from-background/70 to-transparent z-2", RESPONSIVE_PADDING)}>
      <img src={logo} className={cls(logoSize, "w-auto object-contain")} alt={name} />
      <span className={cls(textSize, "font-medium text-foreground")}>{name}</span>
      <img src="/svgs/verified-badge.webp" className={cls(badgeSize, "object-contain")} alt="Verified" />
    </div>
  );
};

const ShowreelOverlay = () => (
  <div className={cls("absolute bottom-0 left-0 w-full bg-linear-to-t from-background/80 to-transparent", RESPONSIVE_PADDING)}>
    <span className="text-lg text-foreground">Dialedweb Showreel</span>
  </div>
);

const CarouselCard = ({ selectedIndex, size = "default" }: { selectedIndex: number; size?: keyof typeof SIZE_VARIANTS }) => {
  const { image: imageClassName } = SIZE_VARIANTS[size];
  return (
    <>
      {CAROUSEL_IMAGES.map((img, index) => (
        <div
          key={img.name}
          className={cls("absolute inset-0 transition-opacity duration-1000", index === selectedIndex ? "opacity-100" : "opacity-0")}
        >
          <img src={img.src} className={cls("w-full h-full object-cover", imageClassName)} alt={img.alt} />
          <ClientBar logo={img.logo} name={img.name} size={size} />
        </div>
      ))}
    </>
  );
};

const Bento = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, CAROUSEL_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return (
    <section aria-label="Hero section" className="relative pt-25 pb-20 md:pt-30 xl:pt-35 2xl:pt-40">
      <LightRaysCornerBackground position="absolute" />

      <div className="flex flex-col gap-10 w-content-width mx-auto z-5">
        <TextBox
          tag="Web Design Agency"
          tagIcon={Sparkles}
          title="Premium Web & Motion That Makes Customers Want to Buy"
          description="Transforming startups, SMEs, and industry giants into digital leaders."
        />

        <div className={cls("flex h-120 xl:h-140 2xl:h-160 w-full max-md:hidden", RESPONSIVE_GAP)}>
          <div className={cls("flex flex-col w-1/4", RESPONSIVE_GAP)}>
            <div className={cls(CARD, "aspect-square")}>
              <CarouselCard selectedIndex={selectedIndex} />
            </div>
            <div className={cls(CARD, "flex-[1.2]")}>
              <Video src="/videos/websites1.mp4" />
            </div>
          </div>

          <div className={cls(CARD, "flex-1")}>
            <Video src="/videos/showreel.mp4" />
            <ShowreelOverlay />
          </div>

          <div className={cls("flex flex-col w-1/4", RESPONSIVE_GAP)}>
            <div className={cls(CARD, "flex-1 flex items-center justify-center")}>
              <ButtonBubble text="See All Work" variant="primary" href="/works" animate={false} />
            </div>
            <div className={cls(CARD, "flex-3")}>
              <Video src="/videos/brody.mp4" />
              <ClientBar logo="/logos/merydianlogofinal.webp" name="Merydian" />
            </div>
          </div>
        </div>

        <div className={cls("hidden max-md:grid grid-cols-10 w-full", RESPONSIVE_GAP)}>
          <div className={cls(CARD_MOBILE, "col-span-5 order-1 aspect-square")}>
            <Video src="/videos/websites1.mp4" />
          </div>

          <div className={cls(CARD_MOBILE, "col-span-5 order-2 aspect-square self-end")}>
            <CarouselCard selectedIndex={selectedIndex} size="mobile" />
          </div>

          <div className={cls(CARD_MOBILE, "col-span-10 order-3 aspect-16/12")}>
            <Video src="/videos/showreel.mp4" />
            <ShowreelOverlay />
          </div>

          <div className={cls(CARD_MOBILE, "col-span-5 order-4 aspect-4/5 flex items-center justify-center")}>
            <ButtonBubble text="See All Work" variant="primary" href="/works" animate={false} />
          </div>

          <div className={cls(CARD_MOBILE, "col-span-5 order-5 aspect-4/5")}>
            <Video src="/videos/brody.mp4" />
            <ClientBar logo="/logos/merydianlogofinal.webp" name="Merydian" size="mobile" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bento;
