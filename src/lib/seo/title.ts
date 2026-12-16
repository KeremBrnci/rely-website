import { SEO_BRAND } from "@/lib/seo/constants";

const SEO_TITLE_BRAND_SUFFIX = ` | ${SEO_BRAND}`;

/**
 * Tam tarayıcı başlığı: `{segment} | Rely Subs`
 * Anasayfa örneği: buildSeoTitle("E-ticaret Abonelik Altyapısı")
 */
export function buildSeoTitle(titleSegment: string): string {
  const segment = titleSegment.trim();
  if (!segment) return SEO_BRAND;
  if (segment.endsWith(SEO_TITLE_BRAND_SUFFIX)) return segment;
  return `${segment}${SEO_TITLE_BRAND_SUFFIX}`;
}

/** İçerik dosyalarındaki uzun başlıklardan sayfa segmenti çıkarır. */
export function normalizeTitleSegment(rawTitle: string): string {
  return rawTitle
    .replace(/\s*\|\s*Rely Subs\s*$/i, "")
    .replace(/^Rely Subs\s*\|\s*/i, "")
    .replace(/\s*\|\s*RELY Subs\s*$/i, "")
    .replace(/^RELY Subs\s*\|\s*/i, "")
    .replace(/\s*—\s*RELY Subs.*$/i, "")
    .replace(/\s*—\s*Rely Subs.*$/i, "")
    .replace(/\s*·\s*Rely Subs.*$/i, "")
    .replace(/\s*·\s*Rely.*$/i, "")
    .replace(/^Rely\s*—\s*/i, "")
    .replace(/^RELY Subs\s*—\s*/i, "")
    .trim();
}
