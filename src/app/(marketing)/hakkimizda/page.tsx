import type { Metadata } from "next";

import { AboutPage } from "@/components/marketing/pages/about-page";
import { routes } from "@/config/routes";
import { aboutPageMeta } from "@/content/marketing/about-page";
import { createMetadataFromMeta } from "@/lib/seo";

export const metadata: Metadata = createMetadataFromMeta(
  aboutPageMeta,
  routes.about,
);

export default function HakkimizdaPage() {
  return <AboutPage />;
}
