import React from "react";
import Link from "next/link";
import Image from "next/image";

interface WordmarkProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function Wordmark({
  href = "/",
  size = "md",
  className = "",
  onClick,
}: WordmarkProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-[21px] md:text-[22px]",
    lg: "text-2xl md:text-3xl",
  }[size];

  const logoSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8 md:w-9 md:h-9",
    lg: "w-11 h-11",
  }[size];

  const content = (
    <span
      className={`inline-flex items-center gap-2.5 font-display tracking-[-0.09em] leading-none whitespace-nowrap text-paper ${sizeClasses} ${className}`}
    >
      <span
        className={`relative inline-block rounded-full overflow-hidden bg-white ring-1 ring-line-strong shrink-0 ${logoSizes}`}
        aria-hidden="true"
      >
        <Image
          src="/scetathon_logo.jpeg"
          alt=""
          width={44}
          height={44}
          priority
          className="w-full h-full object-cover"
        />
      </span>
      <span className="flex items-start">
        SCETATHON
        <sup className="font-mono text-lime text-[9px] font-bold tracking-normal ml-0.5 mt-0.5">
          2.0
        </sup>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      onClick={onClick}
      className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-4"
      aria-label="SCETATHON 2.0 home"
    >
      {content}
    </Link>
  );
}

export default Wordmark;
