import type { ElementType, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
  "aria-label"?: string;
};

export default function Reveal({ as: Tag = "div", className = "", children, ...rest }: Props) {
  const reveal = useReveal<HTMLElement>();
  return (
    <Tag ref={reveal.ref} className={`${reveal.className} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
