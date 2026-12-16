import { MarketingInternalLinksSection } from "@/components/marketing/marketing-internal-links-section";
import { PricingPageFaq } from "@/components/marketing/pricing/pricing-page-faq";
import { SolutionFeatures } from "@/components/marketing/solutions/solution-features";
import { SolutionHero } from "@/components/marketing/solutions/solution-hero";
import { SolutionOutcome } from "@/components/marketing/solutions/solution-outcome";
import { SolutionSteps } from "@/components/marketing/solutions/solution-steps";
import { PageSeo } from "@/components/seo/page-seo";
import { routes } from "@/config/routes";
import {
  shopifySubscriptionMeta,
  shopifySubscriptionPage,
} from "@/content/marketing/shopify-subscription";
import { faqItemsToSchema, shopifySubscriptionBreadcrumbs } from "@/lib/seo";

export function ShopifySubscriptionPage() {
  const content = shopifySubscriptionPage;

  return (
    <>
      <PageSeo
        pathname={routes.shopifySubscription}
        titleSegment={shopifySubscriptionMeta.title}
        description={shopifySubscriptionMeta.description}
        breadcrumbs={shopifySubscriptionBreadcrumbs()}
        faq={faqItemsToSchema(content.faq.items)}
      />
      <SolutionHero hero={content.hero} glow="default" />
      <SolutionOutcome outcome={content.outcome} />
      <SolutionFeatures features={content.features} />
      <SolutionSteps steps={content.steps} />
      <PricingPageFaq title={content.faq.title} items={[...content.faq.items]} />
      <MarketingInternalLinksSection internalLinks={content.internalLinks} />
    </>
  );
}
