import type { LucideIcon } from "lucide-react";
import { cls } from "@/lib/utils";
import TextAnimation from "./TextAnimation";
import ButtonBubble from "./ButtonBubble";
import Tag from "./Tag";

interface TextBoxProps {
  tag?: string;
  tagIcon?: LucideIcon;
  title: string;
  description?: string;
  primaryButton?: { text: string; href?: string; onClick?: () => void };
  secondaryButton?: { text: string; href?: string; onClick?: () => void };
  className?: string;
}

const TextBox = ({
  tag,
  tagIcon,
  title,
  description,
  primaryButton,
  secondaryButton,
  className,
}: TextBoxProps) => (
  <div className={cls("flex flex-col items-center text-center gap-4", className)}>
    {tag && <Tag icon={tagIcon}>{tag}</Tag>}

    <TextAnimation
      text={title}
      variant="slide-up"
      gradientText={true}
      tag="h1"
      className="text-6xl font-bold text-balance"
    />

    {description && (
      <TextAnimation
        text={description}
        variant="fade-blur"
        gradientText={false}
        tag="p"
        className="text-lg md:text-xl text-foreground/75 leading-tight font-medium text-balance"
      />
    )}

    {(primaryButton || secondaryButton) && (
      <div className="flex flex-wrap gap-3">
        {primaryButton && <ButtonBubble text={primaryButton.text} href={primaryButton.href} onClick={primaryButton.onClick} variant="primary" />}
        {secondaryButton && <ButtonBubble text={secondaryButton.text} href={secondaryButton.href} onClick={secondaryButton.onClick} variant="secondary" />}
      </div>
    )}
  </div>
);

export default TextBox;
