import type { Metadata } from "next";

import { DirectoryHubPage } from "@/components/marketing/pages/directory-hub-page";
import { routes } from "@/config/routes";
import {
  getSectorsHubLinks,
  sectorsHubContent,
  sectorsHubMeta,
} from "@/content/marketing/hub-pages";
import { createMetadataFromMeta, sectorsHubBreadcrumbs } from "@/lib/seo";

export const metadata: Metadata = createMetadataFromMeta(
  sectorsHubMeta,
  routes.sectorsHub,
);

export default function SectorsHubPage() {
  return (
    <DirectoryHubPage
      pathname={routes.sectorsHub}
      meta={sectorsHubMeta}
      hero={sectorsHubContent.hero}
      links={getSectorsHubLinks()}
      breadcrumbs={sectorsHubBreadcrumbs()}
      listHeading="Tüm sektör sayfaları"
    />
  );
}
