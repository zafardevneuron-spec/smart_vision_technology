import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * Crisp architectural brand lockup combining the Smart Technologies circuit-palm-dune emblem
 * with sharp vector typography tailored for both crisp white headers ("light") and deep
 * Prussian #003751 / #021622 surfaces ("dark").
 */
export function BrandLogo({
  variant = "light",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLightSurface = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <div className="relative h-11 w-11 shrink-0">
        <Image
          src={
            isLightSurface
              ? "/brand/logo-emblem.png"
              : "/brand/logo-emblem-darkbg.png"
          }
          alt="Smart Technologies Emblem"
          width={88}
          height={88}
          priority
          className="h-full w-full object-contain"
        />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-[21px] font-extrabold tracking-[0.06em] ${
              isLightSurface ? "text-[#003751]" : "text-white"
            }`}
          >
            SMART
          </span>
          <span
            className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.26em] ${
              isLightSurface ? "text-[#42885d]" : "text-[#dfb870]"
            }`}
          >
            TECHNOLOGIES
          </span>
        </div>
      )}
    </div>
  );
}

