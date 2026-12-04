"use client";

import dynamic from "next/dynamic";
import { registrationOpen, registrationUrl } from "@/data/registration";
import { ArrowUpRight } from "@/components/ui/Icons";

const RegistrationStatusDialog = dynamic(
  () => import("./RegistrationStatusDialog"),
  { ssr: false }
);

interface RegistrationStatusProps {
  label?: string;
  variant?: "primary" | "nav" | "text";
  className?: string;
}

export function RegistrationStatus({
  label = "Register",
  variant = "primary",
  className = "",
}: RegistrationStatusProps) {
  const isDirect = registrationOpen && Boolean(registrationUrl.trim());

  if (isDirect) {
    return (
      <a
        href={registrationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={
          variant === "primary"
            ? `inline-flex items-center justify-between gap-4 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wide py-3.5 px-5 hover:brightness-105 transition-[filter,transform] hover:-translate-y-0.5 active:translate-y-0 ${className}`
            : variant === "nav"
            ? `inline-flex items-center justify-between gap-3 bg-lime text-[#171915] font-mono text-[11px] font-bold uppercase tracking-wider py-2.5 px-4 hover:brightness-105 transition-[filter] ${className}`
            : `font-mono text-[11px] font-bold uppercase tracking-wider text-lime underline underline-offset-4 hover:text-paper transition-colors ${className}`
        }
      >
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.4} />
      </a>
    );
  }

  return (
    <RegistrationStatusDialog
      label={label}
      variant={variant}
      className={className}
    />
  );
}

export default RegistrationStatus;
