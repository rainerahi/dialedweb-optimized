"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { Flower as FlowerIcon, MonitorSmartphone } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";

const FRAME_COUNT = 300;

const ImageSequence = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const currentFrameRef = useRef(-1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    if (canvasRef.current) {
      ctxRef.current = canvasRef.current.getContext("2d", { alpha: false });
    }

    const drawFrame = (index: number) => {
      if (cancelled || !ctxRef.current || currentFrameRef.current === index) return;
      const img = images[index];
      if (img?.complete && img.naturalWidth > 0 && canvasRef.current) {
        ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        ctxRef.current.drawImage(img, 0, 0, canvasRef.current.width, canvasRef.current.height);
        currentFrameRef.current = index;
      }
    };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        loadedCount++;
        if (i === 1) drawFrame(0);
      };
      img.src = `/imageSequence/image${i}.webp`;
      images.push(img);
    }

    imagesRef.current = images;

    const unsubscribe = frameIndex.on("change", (latest) => {
      if (cancelled || loadedCount < FRAME_COUNT) return;
      const index = Math.max(0, Math.min(Math.round(latest), FRAME_COUNT - 1));
      drawFrame(index);
    });

    return () => {
      cancelled = true;
      unsubscribe();
      images.forEach((img) => {
        img.onload = null;
        img.src = "";
      });
      imagesRef.current = [];
      ctxRef.current = null;
      currentFrameRef.current = -1;
    };
  }, [frameIndex]);

  return (
    <div ref={containerRef} className="absolute inset-0 flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        className="w-full h-full object-cover mask-fade-xy"
      />
    </div>
  );
};

const TEXT_CLASS = "text-6xl font-bold";

const IconBox = ({ icon: Icon }: { icon: typeof FlowerIcon }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.25 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.25 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center size-[calc(var(--text-6xl)*1.2)] primary-button rounded"
    >
      <Icon className="size-1/2 text-secondary-cta-text" strokeWidth={1.5} />
    </motion.div>
  );
};

const Flower = () => {
  return (
    <section aria-label="Flower section" className="relative h-screen overflow-hidden">
      <ImageSequence />

      <div className="absolute inset-0 flex items-end justify-start pb-20 md:pb-32">
        <div className="w-content-width mx-auto flex flex-col gap-2 md:gap-4">
          <div className="flex flex-wrap items-center gap-x-3 md:gap-x-4">
            <TextAnimation text="Grow Your Digital" variant="slide-up" gradientText={true} tag="span" className={TEXT_CLASS} />
            <IconBox icon={MonitorSmartphone} />
          </div>

          <div className="flex flex-wrap items-center gap-x-3 md:gap-x-4">
            <TextAnimation text="Presence, Let Your" variant="slide-up" gradientText={true} tag="span" className={TEXT_CLASS} />
          </div>

          <div className="flex flex-wrap items-center gap-x-3 md:gap-x-4">
            <TextAnimation text="Vision" variant="slide-up" gradientText={true} tag="span" className={TEXT_CLASS} />
            <IconBox icon={FlowerIcon} />
            <TextAnimation text="Bloom" variant="slide-up" gradientText={true} tag="span" className={TEXT_CLASS} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Flower;
