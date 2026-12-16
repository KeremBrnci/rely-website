import type { Metadata } from "next";

import { FeaturePage } from "@/components/marketing/pages/feature-page";
import { featurePageMetadata } from "@/lib/seo";

export const metadata: Metadata = featurePageMetadata("mobileApp");

export default function MobileAppFeaturePage() {
  return <FeaturePage feature="mobileApp" />;
}
