"use client";

import { Globe, User, Briefcase, BarChart3 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cls } from "@/lib/utils";
import TextBox from "@/components/ui/TextBox";

interface KPIItem {
  number: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

const KPI_ITEMS: KPIItem[] = [
  {
    number: "5B",
    label: "views",
    description: "views driven through our tailored solutions and strategies.",
    icon: Globe,
  },
  {
    number: "10M",
    label: "unique visitors",
    description: "unique visitors engaging with the websites we build every month.",
    icon: User,
  },
  {
    number: "100+",
    label: "projects",
    description: "successfully delivered across multiple industries.",
    icon: Briefcase,
  },
];

const RESPONSIVE_GAP = "gap-3 xl:gap-4 2xl:gap-5";

const KPICard = ({ number, label, description, icon: Icon }: KPIItem) => (
  <div className="card rounded relative flex flex-col items-center justify-center flex-1 p-3 xl:p-4 2xl:p-5 min-h-70">
    <span
      className="text-9xl font-bold leading-none text-center"
      style={{
        backgroundImage: "linear-gradient(to bottom, var(--color-foreground) 0%, var(--color-foreground) 20%, transparent 72%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {number}
    </span>
    <span className="mt-[-0.75em] text-4xl font-semibold text-center bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">{label}</span>
    <p className="max-w-9/10 md:max-w-7/10 mt-2 text-base text-foreground/75 font-medium leading-tight text-center">{description}</p>
    <div className="absolute bottom-5 left-5 flex items-center justify-center size-10 primary-button rounded">
      <Icon className="h-2/5 w-2/5 text-secondary-cta-text" />
    </div>
    <div
      className="absolute inset-0 pointer-events-none rounded mask-fade-xy"
      style={{
        backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "20% 20%",
      }}
    />
  </div>
);

const KPI = () => {
  return (
    <section aria-label="KPI section" className="py-20">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <TextBox
          tag="Key Performance Indicators"
          tagIcon={BarChart3}
          title="Numbers That Just Make Sense"
          description="Relentlessly KPI-Driven, Driving Measurable Results."
        />

        <div className={cls("flex max-md:flex-col w-full", RESPONSIVE_GAP)}>
          {KPI_ITEMS.map((item) => (
            <KPICard key={item.number} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default KPI;
