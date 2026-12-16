import type { Metadata } from "next";

import { DirectoryHubPage } from "@/components/marketing/pages/directory-hub-page";
import { routes } from "@/config/routes";
import {
  featuresHubContent,
  featuresHubMeta,
  getFeaturesHubLinks,
} from "@/content/marketing/hub-pages";
import { createMetadataFromMeta, featuresHubBreadcrumbs } from "@/lib/seo";

export const metadata: Metadata = createMetadataFromMeta(
  featuresHubMeta,
  routes.featuresHub,
);

export default function FeaturesHubPage() {
  return (
    <DirectoryHubPage
      pathname={routes.featuresHub}
      meta={featuresHubMeta}
      hero={featuresHubContent.hero}
      links={getFeaturesHubLinks()}
      breadcrumbs={featuresHubBreadcrumbs()}
      listHeading="Tüm özellik sayfaları"
    />
  );
}
