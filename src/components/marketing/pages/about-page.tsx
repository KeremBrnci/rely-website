import Link from "next/link";

import { Container } from "@/components/layout/container";
import { HeadlineEmphasis } from "@/components/marketing/headline-emphasis";
import { InfrastructureEyebrow } from "@/components/sections/headings/infrastructure-eyebrow";
import { MarketingSection } from "@/components/sections/shell/marketing-section";
import { PageSeo } from "@/components/seo/page-seo";
import { routes } from "@/config/routes";
import { aboutPageContent, aboutPageMeta } from "@/content/marketing/about-page";
import { aboutBreadcrumbs } from "@/lib/seo/breadcrumbs";
import { cn } from "@/lib/utils";

export function AboutPage() {
  const { hero, mission, expertise, company, links } = aboutPageContent;

  return (
    <>
      <PageSeo
        pathname={routes.about}
        titleSegment={aboutPageMeta.title}
        description={aboutPageMeta.description}
        breadcrumbs={aboutBreadcrumbs()}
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
            <p className="mt-5 max-w-[40rem] text-pretty text-[15px] leading-[1.7] text-[color:var(--marketing-body-muted)] md:text-base">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center rounded-shell bg-[color:var(--marketing-primary)] px-6 text-[15px] font-medium text-white hover:bg-[color:var(--marketing-primary-hover)]"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex h-11 items-center rounded-shell border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)] px-6 text-[15px] font-medium text-[color:var(--marketing-foreground-strong)]"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </MarketingSection>

      <MarketingSection
        id="mission"
        spacing="lg"
        background="default"
        className="border-b border-[color:var(--marketing-section-divider)]"
      >
        <Container className="max-w-3xl">
          <h2 className="font-heading text-[clamp(1.375rem,2vw,1.75rem)] font-semibold text-[color:var(--marketing-foreground-strong)]">
            {mission.title}
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-[1.7] text-[color:var(--marketing-body-muted)] md:text-base">
            {mission.body}
          </p>
        </Container>
      </MarketingSection>

      <MarketingSection
        id="expertise"
        spacing="lg"
        background="default"
        className="border-b border-[color:var(--marketing-section-divider)]"
      >
        <Container>
          <h2 className="font-heading text-[clamp(1.375rem,2vw,1.75rem)] font-semibold text-[color:var(--marketing-foreground-strong)]">
            {expertise.title}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {expertise.items.map((item) => (
              <li
                key={item.title}
                className="rounded-shell border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)] p-5"
              >
                <h3 className="font-sans text-[15px] font-semibold text-[color:var(--marketing-foreground-strong)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-pretty text-[13px] leading-[1.55] text-[color:var(--marketing-body-muted)]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </MarketingSection>

      <MarketingSection
        id="company"
        spacing="lg"
        background="default"
        className="border-b border-[color:var(--marketing-section-divider)]"
      >
        <Container className="max-w-3xl">
          <h2 className="font-heading text-[clamp(1.375rem,2vw,1.75rem)] font-semibold text-[color:var(--marketing-foreground-strong)]">
            {company.title}
          </h2>
          <dl className="mt-6 divide-y divide-[color:var(--marketing-border-subtle)] rounded-shell border border-[color:var(--marketing-border-subtle)] bg-[color:var(--marketing-surface-elevated)]">
            {company.rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-[13px] font-medium text-[color:var(--marketing-body-muted)]">
                  {row.label}
                </dt>
                <dd className="text-[14px] text-[color:var(--marketing-foreground-strong)]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </MarketingSection>

      <MarketingSection id="links" spacing="lg" background="default">
        <Container className="max-w-3xl">
          <h2 className="font-heading text-[clamp(1.375rem,2vw,1.75rem)] font-semibold text-[color:var(--marketing-foreground-strong)]">
            {links.title}
          </h2>
          <ul className="mt-5 flex flex-col gap-2">
            {links.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[15px] font-medium text-[color:var(--marketing-primary)] underline-offset-4 hover:underline"
                  {...("external" in item && item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </MarketingSection>
    </>
  );
}
