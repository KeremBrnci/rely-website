import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { HeadlineEmphasis } from "@/components/marketing/headline-emphasis";
import { InfrastructureEyebrow } from "@/components/sections/headings/infrastructure-eyebrow";
import { MarketingSection } from "@/components/sections/shell/marketing-section";
import { PageSeo } from "@/components/seo/page-seo";
import type { HubLinkItem } from "@/content/marketing/hub-pages";
import type { BreadcrumbItem } from "@/lib/seo/breadcrumbs";
import { cn } from "@/lib/utils";

type HubHero = {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

type DirectoryHubPageProps = {
  pathname: string;
  meta: { title: string; description: string };
  hero: HubHero;
  links: HubLinkItem[];
  breadcrumbs: BreadcrumbItem[];
  listHeading: string;
};

export function DirectoryHubPage({
  pathname,
  meta,
  hero,
  links,
  breadcrumbs,
  listHeading,
}: DirectoryHubPageProps) {
  return (
    <>
      <PageSeo
        pathname={pathname}
        titleSegment={meta.title}
        description={meta.description}
        breadcrumbs={breadcrumbs}
      />

      <MarketingSection
        id="hero"
        spacing="lg"
        background="default"
        className="border-b border-[color:var(--marketing-section-divider)]"
      >
        <Container className="flex flex-col py-[clamp(3.5rem,8vh,6rem)]">
          <div className="max-w-[46rem]">
            <InfrastructureEyebrow>{hero.eyebrow}</InfrastructureEyebrow>
            <h1
              className={cn(
                "mt-5 max-w-[22ch] text-balance font-heading font-bold tracking-[-0.035em]",
                "text-[clamp(2rem,4.2vw,3.125rem)] leading-[1.1]",
                "text-[color:var(--marketing-foreground-strong)]",
              )}
            >
              <HeadlineEmphasis text={hero.title} phrase={hero.titleEmphasis} />
            </h1>
            <p className="mt-5 max-w-[40rem] text-pretty text-[15px] leading-[1.7] tracking-[-0.01em] text-[color:var(--marketing-body-muted)] md:text-base">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={hero.primaryCta.href}
                scroll={!hero.primaryCta.href.includes("#")}
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-shell px-6",
                  "font-sans text-[15px] font-medium text-white",
                  "bg-[color:var(--marketing-primary)] hover:bg-[color:var(--marketing-primary-hover)]",
                )}
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-shell border px-6",
                  "font-sans text-[15px] font-medium",
                  "border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)]",
                  "text-[color:var(--marketing-foreground-strong)]",
                )}
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </MarketingSection>

      <MarketingSection
        id="directory"
        spacing="lg"
        background="default"
        className="border-b border-[color:var(--marketing-section-divider)]"
      >
        <Container>
          <h2 className="max-w-[28ch] font-heading text-[clamp(1.375rem,2vw,1.75rem)] font-semibold leading-snug tracking-[var(--tracking-editorial)] text-[color:var(--marketing-foreground-strong)]">
            {listHeading}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex h-full flex-col rounded-shell border border-[color:var(--marketing-border-subtle)]",
                    "bg-[color:var(--marketing-surface-elevated)] p-5",
                    "transition-colors hover:border-[color:color-mix(in_oklab,var(--marketing-primary)_35%,var(--marketing-border-subtle))]",
                  )}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-sans text-[15px] font-semibold leading-snug text-[color:var(--marketing-foreground-strong)] group-hover:text-[color:var(--marketing-primary)]">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-[color:var(--marketing-body-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-2 line-clamp-3 text-pretty text-[13px] leading-[1.55] text-[color:var(--marketing-body-muted)]">
                    {item.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </MarketingSection>
    </>
  );
}
