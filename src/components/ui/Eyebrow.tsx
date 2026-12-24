import { cn } from "@/lib/cn";

export default function Eyebrow({
  n,
  children,
  className,
  as: Tag = "p",
}: {
  n?: string;
  children: React.ReactNode;
  className?: string;
  /** Use a heading level where the eyebrow titles a section */
  as?: "p" | "h2";
}) {
  return (
    <Tag className={cn("eyebrow", className)}>
      {n && <span className="opacity-50">{n} / </span>}
      {children}
    </Tag>
  );
}
