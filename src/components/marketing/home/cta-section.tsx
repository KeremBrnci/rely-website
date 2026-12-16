import Link from "next/link";

import { Cluster } from "@/components/layout/cluster";
import { Stack } from "@/components/layout/stack";
import { CtaBand } from "@/components/sections/cta/cta-band";
import { buttonVariants } from "@/components/ui/button";
import { homeMarketingSectionShell } from "@/config/marketing/home-section-shell";
import { homeCta } from "@/content/marketing/home";
import { textRoleClassName } from "@/design-system/tokens";
import { cn } from "@/lib/utils";

export function CtaSection() {
  return (
    <CtaBand align="center" {...homeMarketingSectionShell.cta}>
      <Stack gap="md">
        <h2
          className={cn(
            textRoleClassName["heading-xl"],
            "text-white tracking-tight text-balance",
          )}
        >
          {homeCta.title}
        </h2>
        <p
          className={cn(
            textRoleClassName["body-lg"],
            "max-w-xl text-pretty text-white/72",
          )}
        >
          {homeCta.subtitle}
        </p>
        <Cluster gap="sm" justify="center" className="pt-stack-sm">
          <Link
            href={homeCta.primary.href}
            className={cn(
              buttonVariants({ size: "lg" }),
              "min-h-10 border-0 px-stack-md shadow-md transition-[filter]",
              "bg-[color:var(--marketing-cerulean)] text-[color:var(--marketing-stratos)] hover:bg-[color:var(--marketing-cerulean)]/92 hover:brightness-[1.02]",
            )}
          >
            {homeCta.primary.label}
          </Link>
          <Link
            href={homeCta.secondary.href}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "min-h-10 border-white/40 bg-transparent text-white hover:bg-white/10",
            )}
          >
            {homeCta.secondary.label}
          </Link>
        </Cluster>
      </Stack>
    </CtaBand>
  );
}
