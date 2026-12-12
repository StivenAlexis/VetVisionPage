import { useId } from "react";
import { cn } from "@/lib/utils";

function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${name}-${uid}`;

  return (
    <svg
      viewBox="0 0 512 512"
      className={cn("h-8 w-8 shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={id("bg")} cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#070D18" />
        </radialGradient>
        <linearGradient id={id("cy")} gradientUnits="userSpaceOnUse" x1="60" y1="200" x2="450" y2="420">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#00F0FF" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>

      <circle cx="256" cy="256" r="256" fill={`url(#${id("bg")})`} />

      {/* Orejas */}
      <path d="M96 262 L120 92 L212 190" fill="none" stroke="#fff" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M416 262 L392 92 L300 190" fill="none" stroke="#fff" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />

      {/* Ojo */}
      <path
        d="M56 328 C 120 210, 392 210, 456 328 C 392 446, 120 446, 56 328 Z"
        fill="#0b1424"
        stroke={`url(#${id("cy")})`}
        strokeWidth="32"
        strokeLinejoin="round"
      />
      <circle cx="256" cy="328" r="62" fill="#34D399" />
      <circle cx="256" cy="328" r="26" fill="#fff" />
    </svg>
  );
}

export function Logo({
  className,
  showTagline = true,
}: {
  className?: string;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[15px] font-semibold tracking-tight">
          <span className="text-foreground">VET</span>
          <span className="text-primary">VISION</span>
        </span>
        {showTagline ? (
          <span className="mt-0.5 text-[9px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
            AI Diagnostics
          </span>
        ) : null}
      </span>
    </span>
  );
}
