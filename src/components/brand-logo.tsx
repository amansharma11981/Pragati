import Link from "next/link";
import { cn } from "cn";

interface BrandLogoProps {
  href?: string;
  subtitle?: string;
  className?: string;
  badgeText?: string;
}

export function BrandLogo({
  href = "/",
  subtitle,
  className,
  badgeText,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4.5"
        >
          <path
            d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M10 8.8 15.5 12 10 15.2V8.8Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
          LearnTrack
          {badgeText ? (
            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              {badgeText}
            </span>
          ) : null}
        </span>
        {subtitle ? (
          <span className="mt-0.5 text-[11px] font-normal text-muted-foreground">{subtitle}</span>
        ) : null}
      </span>
    </Link>
  );
}
