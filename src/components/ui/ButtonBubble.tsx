"use client";

import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { useButtonClick } from "@/hooks/useButtonClick";
import { cls } from "@/lib/utils";

interface ButtonBubbleProps {
  text: string;
  variant?: "primary" | "secondary";
  href?: string;
  onClick?: () => void;
  animate?: boolean;
  animationDelay?: number;
  className?: string;
}

const ButtonBubble = ({ text, variant = "primary", href = "#", onClick, animate = true, animationDelay = 0, className = "" }: ButtonBubbleProps) => {
  const handleClick = useButtonClick(href, onClick);

  const variantClasses = {
    "primary": "primary-button text-primary-cta-text",
    "secondary": "secondary-button text-secondary-cta-text",
  }[variant];

  const dotClasses = {
    "primary": "primary-button-dot text-primary-cta-text",
    "secondary": "secondary-button text-secondary-cta-text",
  }[variant];

  const button = (
    <a
      href={href}
      onClick={handleClick}
      className={cls("group relative flex items-center justify-center min-w-0 w-fit max-w-full text-base rounded cursor-pointer", className)}
    >
      <div className={cls("flex items-center justify-center size-9 xl:size-10 2xl:size-11 rounded relative scale-0 md:transition-transform md:duration-500 md:ease-out md:origin-left md:group-hover:scale-100", dotClasses)}>
        <ArrowDownRight className="size-3.5 xl:size-4 2xl:size-4.5 md:transition-transform md:duration-500 md:group-hover:-rotate-45" />
      </div>
      <div className={cls("flex items-center justify-center h-9 xl:h-10 2xl:h-11 px-4 xl:px-5 2xl:px-6 min-w-0 w-fit max-w-full rounded relative -translate-x-9 xl:-translate-x-10 2xl:-translate-x-11 md:transition-transform md:duration-500 md:ease-out md:group-hover:translate-x-0", variantClasses)}>
        <span className="truncate">{text}</span>
      </div>
      <div className={cls("flex items-center justify-center size-9 xl:size-10 2xl:size-11 rounded absolute right-0 z-20 scale-100 md:transition-transform md:duration-500 md:ease-out md:origin-right md:group-hover:scale-0", dotClasses)}>
        <ArrowDownRight className="size-3.5 xl:size-4 2xl:size-4.5 md:transition-transform md:duration-500 md:group-hover:-rotate-45" />
      </div>
    </a>
  );

  if (!animate) return button;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: animationDelay, ease: "easeOut" }}
    >
      {button}
    </motion.div>
  );
};

export default ButtonBubble;
