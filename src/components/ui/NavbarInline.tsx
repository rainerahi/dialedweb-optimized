"use client";

import { motion } from "motion/react";
import { Link } from "react-router-dom";
import ButtonBubble from "./ButtonBubble";

const MotionLink = motion.create(Link);

interface NavbarInlineProps {
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href?: string; onClick?: () => void };
}


const NavbarInline = ({ navItems, ctaButton }: NavbarInlineProps) => {
  return (
    <nav className="fixed z-1000 top-5 left-1/2 -translate-x-1/2 w-content-width">
      <motion.div
        className="flex items-center justify-between p-2 xl:p-3 2xl:p-4 rounded-full backdrop-blur-sm card-navigation mx-auto"
        initial={{ opacity: 0, y: -20, width: "35%" }}
        animate={{ opacity: 1, y: 0, width: "100%" }}
        transition={{
          opacity: { duration: 0.75, delay: 0.75 },
          y: { duration: 0.75, delay: 0.75 },
          width: { duration: 0.75, delay: 1.5 },
        }}
      >
        <Link to="/" className="pl-2 shrink-0">
          <img src="/images/dwlogonew2.webp" alt="Logo" className="h-6 w-auto" />
        </Link>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
          {navItems.map((item, index) => (
            <MotionLink
              key={item.name}
              to={item.href}
              className="relative text-base text-foreground whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-current after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.75 + index * 0.1 }}
            >
              {item.name}
            </MotionLink>
          ))}
        </div>

        <div className="shrink-0">
          <ButtonBubble text={ctaButton.text} href={ctaButton.href} onClick={ctaButton.onClick} variant="primary" animate={false} />
        </div>
      </motion.div>
    </nav>
  );
};

export default NavbarInline;
