import Image from "next/image";
import { cn } from "@/lib/cn";

/** Brand mark (the favicon artwork) with the wordmark beside it. Inherits text colour from its parent. */
export default function Logo({
  size = 32,
  showName = true,
  preload = false,
  className,
}: {
  size?: number;
  showName?: boolean;
  preload?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/images/logo-192.png"
        alt=""
        width={size}
        height={size}
        sizes={`${size}px`}
        preload={preload}
        className="shrink-0"
        style={{ width: size, height: size }}
      />
      {showName && (
        <span className="text-[0.8125rem] font-medium uppercase tracking-[0.22em]">Nasar Al Masa</span>
      )}
    </span>
  );
}
