import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cls } from "@/lib/utils";

interface TagProps {
  children: ReactNode;
  icon?: LucideIcon;
  className?: string;
}

const Tag = ({ children, icon: Icon, className }: TagProps) => (
  <span className={cls("flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-foreground/75 card rounded", className)}>
    {Icon && <Icon className="h-[calc(var(--text-sm)*1.1)] w-auto" strokeWidth={2} />}
    {children}
  </span>
);

export default Tag;
