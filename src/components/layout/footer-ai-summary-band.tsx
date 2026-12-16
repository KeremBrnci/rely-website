import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { footerAiSummary } from "@/config/marketing/footer-ai-summary";
import { cn } from "@/lib/utils";

import { FooterAiProviderIcon } from "./footer-ai-provider-icons";

export type FooterAiSummaryBandProps = {
  className?: string;
};

export function FooterAiSummaryBand({ className }: FooterAiSummaryBandProps) {
  return (
    <div
      data-slot="footer-ai-summary"
      className={cn(
        "flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10",
        className,
      )}
    >
      <div className="min-w-0 max-w-[22rem] lg:max-w-none lg:flex-1">
        <p className="font-heading text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] text-[color:var(--marketing-foreground-strong)] sm:text-[1.125rem]">
          {footerAiSummary.title}
        </p>
        <p className="mt-1.5 text-pretty text-[13px] leading-[1.55] text-[color:var(--marketing-body-muted)] sm:text-[14px]">
          {footerAiSummary.description}
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:shrink-0 lg:justify-end">
        {footerAiSummary.providers.map((provider) => (
          <li key={provider.id} className="min-w-0">
            <Link
              href={provider.href}
              target="_blank"
              rel="noopener noreferrer"
              title={provider.title}
              className={cn(
                "group inline-flex h-10 w-full items-center gap-2 rounded-[10px] px-3.5",
                "border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)]",
                "text-[13px] font-medium text-[color:var(--marketing-foreground-strong)]",
                "transition-[border-color,color,box-shadow] duration-300 ease-out",
                "hover:border-[color:color-mix(in_oklab,var(--marketing-primary)_28%,var(--marketing-border-subtle))]",
                "hover:text-[color:var(--marketing-primary)] hover:shadow-elevation-surface",
              )}
            >
              <FooterAiProviderIcon id={provider.id} className="size-4 shrink-0" />
              <span className="truncate">{provider.label}</span>
              <ArrowUpRight
                aria-hidden
                className="ml-auto size-3.5 shrink-0 text-[color:var(--marketing-body-muted)] transition-colors group-hover:text-[color:var(--marketing-primary)] sm:ml-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
