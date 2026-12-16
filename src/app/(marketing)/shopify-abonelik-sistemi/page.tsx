import type { Metadata } from "next";

import { ShopifySubscriptionPage } from "@/components/marketing/pages/shopify-subscription-page";
import { routes } from "@/config/routes";
import { shopifySubscriptionMeta } from "@/content/marketing/shopify-subscription";
import { createMetadataFromMeta } from "@/lib/seo";

export const metadata: Metadata = createMetadataFromMeta(
  shopifySubscriptionMeta,
  routes.shopifySubscription,
);

export default function ShopifyAbonelikSistemiPage() {
  return <ShopifySubscriptionPage />;
}
