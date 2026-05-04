"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { MousePointer2 } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";

interface Project {
  name: string;
  image?: string;
  video?: string;
  hoverVideo?: string;
  service?: string;
  link?: string;
}

const ProjectCard = ({ project, className = "" }: { project: Project; className?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (project.hoverVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (project.hoverVideo && videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleClick = () => {
    if (project.link) {
      window.open(project.link, "_blank");
    }
  };

  return (
    <div
      className={`card rounded overflow-hidden relative cursor-pointer group ${className}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {project.image && (
        <img
          src={project.image}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          alt={`${project.name} project`}
        />
      )}
      {project.video && (
        <video
          src={project.video}
          className="w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          loop
        />
      )}
      {project.hoverVideo && (
        <video
          ref={videoRef}
          src={project.hoverVideo}
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          muted
          playsInline
          loop
        />
      )}
      {project.service && (
        <div className="absolute top-3 left-3 px-3 py-1.5 card rounded text-xs text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.service}
        </div>
      )}
      <div className="absolute bottom-0 left-0 w-full flex items-center gap-2 p-3 xl:p-4 2xl:p-5 bg-linear-to-t from-background/70 to-transparent z-2">
        <span className="text-base font-medium text-foreground">{project.name}</span>
        <img src="/svgs/verified-badge.webp" className="size-4 object-contain" alt="Verified" />
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section aria-label="Works hero section" className="pt-25 pb-20 md:pt-30 xl:pt-35 2xl:pt-40">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <div className="flex flex-col items-center text-center">
          <TextAnimation
            text="Tech that feels premium. Digital Footprint That People Can't Forget."
            variant="slide-up"
            gradientText={true}
            tag="h1"
            className="text-6xl font-bold text-balance"
          />
        </div>

        <motion.div
          className="flex flex-col gap-3 xl:gap-4 2xl:gap-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-[1fr_1.5fr_1fr] gap-3 xl:gap-4 2xl:gap-5 items-end">
            <ProjectCard
              project={{ name: "Kinimatic", image: "/mockups/kinimatic.webp", service: "Web & Motion", link: "https://www.kinimatic.com/" }}
              className="aspect-square"
            />
            <ProjectCard
              project={{ name: "Webild", video: "/videos/webild.mp4", service: "Web & Motion", link: "https://www.webild.io/" }}
              className="aspect-video md:aspect-auto md:h-full"
            />
            <ProjectCard
              project={{ name: "Vita Lenta", image: "/mockups/vitalenta.webp", hoverVideo: "/videos/vitalenta.mp4", service: "Web", link: "https://vita-lenta.com/" }}
              className="aspect-square max-md:col-span-2 max-md:aspect-video"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 xl:gap-4 2xl:gap-5">
            <ProjectCard
              project={{ name: "Heavecorp", image: "/mockups/heave.webp", hoverVideo: "/videos/heavecorp.mp4", service: "Web", link: "https://www.heavecorp.com/" }}
              className="aspect-video"
            />
            <ProjectCard
              project={{ name: "Essentia Safari", image: "/mockups/essentia.webp", service: "Web", link: "https://www.essentiasafari.com/" }}
              className="aspect-video"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-[1.78fr_0.8fr_1.78fr] gap-3 xl:gap-4 2xl:gap-5">
            <ProjectCard
              project={{ name: "NGPES", video: "/videos/glyde-cover.mp4", hoverVideo: "/videos/glyde.mp4", service: "Web & Motion" }}
              className="aspect-video max-md:col-span-2"
            />
            <ProjectCard
              project={{ name: "Merydian", video: "/videos/brody.mp4", service: "Web & Motion" }}
              className="aspect-4/5 row-span-2 max-md:hidden"
            />
            <ProjectCard
              project={{ name: "Rev Productions", image: "/mockups/rev.webp", service: "Web", link: "https://revvideoproductions.com/" }}
              className="aspect-video max-md:col-span-2"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-[1fr_1.78fr_0.8fr] gap-3 xl:gap-4 2xl:gap-5">
            <ProjectCard
              project={{ name: "Hydroflow", image: "/mockups/hydroflow.webp", link: "https://hydroflowdrink.com/" }}
              className="aspect-square"
            />
            <ProjectCard
              project={{ name: "Berco Inc", image: "/mockups/bercomock.webp", hoverVideo: "/videos/berco.mp4", service: "Web", link: "https://berco-inc.com/" }}
              className="aspect-video max-md:col-span-2"
            />
            <ProjectCard
              project={{ name: "Breathr", video: "/videos/login-screen.mp4", service: "Web & Motion", link: "https://www.breathr.io/" }}
              className="aspect-4/5 max-md:hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 xl:gap-4 2xl:gap-5">
            <ProjectCard
              project={{ name: "Glyde", video: "/videos/glyde.mp4", service: "Web & Motion", link: "https://www.glyde.gg/" }}
              className="aspect-video max-md:col-span-2"
            />
            <ProjectCard
              project={{ name: "Cryptik", image: "/mockups/cryptik.webp" }}
              className="aspect-video max-md:hidden"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 xl:gap-4 2xl:gap-5 md:hidden">
            <ProjectCard
              project={{ name: "Merydian", video: "/videos/brody.mp4", service: "Web & Motion" }}
              className="aspect-4/5"
            />
            <ProjectCard
              project={{ name: "Breathr", video: "/videos/login-screen.mp4", service: "Web & Motion", link: "https://www.breathr.io/" }}
              className="aspect-4/5"
            />
            <ProjectCard
              project={{ name: "Cryptik", image: "/mockups/cryptik.webp" }}
              className="aspect-square col-span-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 xl:gap-4 2xl:gap-5">
            <ProjectCard
              project={{ name: "Inclips", image: "/mockups/inclips.webp" }}
              className="aspect-video max-md:aspect-square"
            />
            <ProjectCard
              project={{ name: "Borg", image: "/mockups/borg.webp" }}
              className="aspect-video max-md:aspect-square max-md:col-span-2"
            />
          </div>
        </motion.div>

        <motion.div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 card rounded-full"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1, ease: [0.4, 0, 0.1, 1] }}
        >
          <span className="text-sm text-foreground">Hover on any project</span>
          <MousePointer2 className="size-4 text-foreground" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
