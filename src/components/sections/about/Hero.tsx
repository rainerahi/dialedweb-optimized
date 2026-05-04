"use client";

import { Users } from "lucide-react";
import { motion } from "motion/react";
import { cls } from "@/lib/utils";
import TextBox from "@/components/ui/TextBox";

const TEAM_MEMBERS = [
  { name: "Idan Zeidman", title: "Co-CEO & Co-Founder" },
  { name: "Lorenzo Noya", title: "Co-CEO & Co-Founder" },
  { name: "Matvey Vasilyev", title: "COO & Co-Founder" },
  { name: "Rainer Ahi", title: "CTO" },
  { name: "Romet Kriks", title: "Creative Director" },
];

const CARD = "card rounded overflow-hidden";

const Hero = () => {
  return (
    <section aria-label="About hero section" className="pt-25 pb-20 md:pt-30 xl:pt-35 2xl:pt-40">
      <div className="flex flex-col gap-10 w-content-width mx-auto">
        <TextBox
          tag="About Us"
          tagIcon={Users}
          title="A Global Network Of Talent"
          description="We've assembled a team of dedicated professionals from diverse backgrounds who share the same passion for your brand as you do."
        />

        <div className="flex flex-col gap-3 xl:gap-4 2xl:gap-5">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.name}
              className={cls(CARD, "p-4 xl:p-5 2xl:p-6 flex justify-between items-center")}
              initial={{ opacity: 0, y: 100, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 2, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-lg font-medium text-foreground">{member.name}</p>
              <p className="text-base text-foreground/75">{member.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
