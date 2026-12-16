/**
 * Sektör sayfaları ve nav menüsü — ortak ikon ve görsel yolları.
 */

import type { HomeVerticalIcon } from "@/content/marketing/home-verticals";

export type SubscriptionVerticalKey =
  | "coffee"
  | "beauty"
  | "supplements"
  | "petFood"
  | "mealKits"
  | "wellness"
  | "subscriptionBoxes"
  | "healthySnacks"
  | "grocery"
  | "specialtyPantry"
  | "householdEssentials"
  | "functionalBeverages"
  | "protein";

export type VerticalImage = {
  src: string;
  alt: string;
};

export type VerticalPackagePreview = {
  planName: string;
  frequency: string;
  nextDelivery: string;
  badge?: string;
  note?: string;
  /** Kart üst şerit ve vurgu rengi */
  accentVar: string;
};

export type VerticalAssets = {
  icon: HomeVerticalIcon;
  heroImage: VerticalImage;
  /** Paket önizleme kartında kullanılan görsel (hero’dan farklı açı). */
  packageImage: VerticalImage;
  packagePreview: VerticalPackagePreview;
};

export const verticalAssetsByKey: Record<SubscriptionVerticalKey, VerticalAssets> = {
  coffee: {
    icon: "coffee",
    heroImage: {
      src: "/images/verticals/editorial/coffee.webp",
      alt: "Kahve aboneliği — çekirdek kahve ve demleme",
    },
    packageImage: {
      src: "/images/verticals/editorial/coffee-package.webp",
      alt: "Kahve abonelik paketi — çekirdek ve öğütülmüş kahve teslimatı",
    },
    packagePreview: {
      planName: "Aylık filtre kahve",
      frequency: "2 haftada bir",
      nextDelivery: "12 Haziran",
      badge: "Aktif",
      accentVar: "var(--marketing-accent-amber)",
      note: "Öğütme tercihi plan ve varyant seçenekleriyle sunulur.",
    },
  },
  beauty: {
    icon: "beauty",
    heroImage: {
      src: "/images/verticals/editorial/beauty.webp",
      alt: "Güzellik abonelik kutusu — cilt bakımı ürünleri unboxing",
    },
    packageImage: {
      src: "/images/verticals/editorial/beauty-package.webp",
      alt: "Güzellik abonelik paketi — serum, krem ve maske minileri",
    },
    packagePreview: {
      planName: "Aylık güzellik kutusu",
      frequency: "Her ay",
      nextDelivery: "8 Temmuz",
      badge: "Premium",
      accentVar: "var(--marketing-accent-rose)",
      note: "Kutu içeriği plana göre abonelik sitesinde seçilir.",
    },
  },
  supplements: {
    icon: "supplements",
    heroImage: {
      src: "/images/verticals/editorial/supplements.webp",
      alt: "Takviye aboneliği — vitamin şişeleri ve abonelik kutusu",
    },
    packageImage: {
      src: "/images/verticals/editorial/supplements-package.webp",
      alt: "Takviye abonelik paketi — vitamin şişeleri ve kargo kutusu",
    },
    packagePreview: {
      planName: "60 günlük vitamin aboneliği",
      frequency: "Aylık",
      nextDelivery: "21 Haziran",
      badge: "Program",
      accentVar: "var(--marketing-accent-teal)",
      note: "Dozaj ve süre plan tanımında sabitlenir.",
    },
  },
  petFood: {
    icon: "petFood",
    heroImage: {
      src: "/images/verticals/editorial/pet-food.webp",
      alt: "Pet mama aboneliği — mama paketi ve abonelik kutusu",
    },
    packageImage: {
      src: "/images/verticals/editorial/pet-food-package.webp",
      alt: "Pet mama abonelik paketi — mama torbası ve ödül poşetleri",
    },
    packagePreview: {
      planName: "Aylık kuru mama",
      frequency: "4 haftada bir",
      nextDelivery: "5 Haziran",
      badge: "Aktif",
      accentVar: "var(--marketing-accent-amber)",
      note: "Farklı ambalaj seçenekleri ayrı planlarla sunulabilir.",
    },
  },
  mealKits: {
    icon: "food",
    heroImage: {
      src: "/images/verticals/editorial/food.webp",
      alt: "Yemek kiti aboneliği — taze malzemeler ve haftalık menü",
    },
    packageImage: {
      src: "/images/verticals/editorial/food-package.webp",
      alt: "Yemek kiti abonelik paketi — malzemeler ve tarif kartı",
    },
    packagePreview: {
      planName: "Haftalık menü kutusu",
      frequency: "Her hafta",
      nextDelivery: "Pazartesi",
      badge: "2 kişilik",
      accentVar: "var(--marketing-accent-amber)",
      note: "Menü ve teslimat günü plana bağlıdır.",
    },
  },
  wellness: {
    icon: "wellness",
    heroImage: {
      src: "/images/verticals/editorial/wellness.webp",
      alt: "Wellness aboneliği — rutin ürünleri ve abonelik kutusu",
    },
    packageImage: {
      src: "/images/verticals/editorial/wellness-package.webp",
      alt: "Wellness abonelik paketi — matcha, bitki çayı ve rutin ürünleri",
    },
    packagePreview: {
      planName: "Aylık wellness kutusu",
      frequency: "Aylık",
      nextDelivery: "14 Temmuz",
      badge: "Rutin",
      accentVar: "var(--marketing-accent-indigo)",
      note: "Program paketleri tek abonelikte birleştirilir.",
    },
  },
  subscriptionBoxes: {
    icon: "wellness",
    heroImage: {
      src: "/images/verticals/editorial/subscription-boxes.webp",
      alt: "Abonelik kutusu — aylık keşif ve sürpriz ürün unboxing",
    },
    packageImage: {
      src: "/images/verticals/editorial/subscription-boxes-package.webp",
      alt: "Abonelik kutusu paketi — kurdeleli hediye kutusu teslimatı",
    },
    packagePreview: {
      planName: "Aylık keşif kutusu",
      frequency: "Her ay",
      nextDelivery: "5 Temmuz",
      badge: "Keşif",
      accentVar: "var(--marketing-accent-rose)",
      note: "Kutu içeriği plana göre abonelik sitesinde seçilir.",
    },
  },
  healthySnacks: {
    icon: "snacks",
    heroImage: {
      src: "/images/verticals/editorial/healthy-snacks.webp",
      alt: "Sağlıklı atıştırmalık aboneliği — protein bar, krokan bar ve granola",
    },
    packageImage: {
      src: "/images/verticals/editorial/healthy-snacks-package.webp",
      alt: "Atıştırmalık abonelik paketi — protein bar, krokan bar ve kuruyemiş",
    },
    packagePreview: {
      planName: "Aylık protein bar kutusu",
      frequency: "Her ay",
      nextDelivery: "18 Haziran",
      badge: "Protein",
      accentVar: "var(--marketing-accent-teal)",
      note: "Protein bar, krokan bar ve kuruyemiş plana göre değişir.",
    },
  },
  grocery: {
    icon: "grocery",
    heroImage: {
      src: "/images/verticals/editorial/grocery.webp",
      alt: "Market aboneliği — temel gıda ve ev ihtiyaçları sepeti",
    },
    packageImage: {
      src: "/images/verticals/editorial/grocery-package.webp",
      alt: "Market abonelik paketi — temel gıda ve kiler ürünleri",
    },
    packagePreview: {
      planName: "Temel market sepeti",
      frequency: "4 haftada bir",
      nextDelivery: "Cuma",
      badge: "Yenileme",
      accentVar: "var(--marketing-accent-amber)",
      note: "Sepet içeriği paket tanımı üzerinden yönetilir.",
    },
  },
  specialtyPantry: {
    icon: "snacks",
    heroImage: {
      src: "/images/verticals/editorial/specialty-pantry.webp",
      alt: "Özel tüketim ürünleri — tahin, pekmez ve kuruyemiş aboneliği",
    },
    packageImage: {
      src: "/images/verticals/editorial/specialty-pantry-package.webp",
      alt: "Özel tüketim abonelik paketi — tahin, pekmez ve kuruyemiş seti",
    },
    packagePreview: {
      planName: "Aylık kiler paketi",
      frequency: "Her ay",
      nextDelivery: "12 Haziran",
      badge: "Gurme",
      accentVar: "var(--marketing-accent-amber)",
      note: "Ürün çeşitleri plana göre rotasyonla güncellenir.",
    },
  },
  householdEssentials: {
    icon: "grocery",
    heroImage: {
      src: "/images/verticals/editorial/household-essentials.webp",
      alt: "Ev tüketim aboneliği — temizlik ürünleri kutusu",
    },
    packageImage: {
      src: "/images/verticals/editorial/household-essentials-package.webp",
      alt: "Ev tüketim abonelik paketi — deterjan ve temizlik ürünleri",
    },
    packagePreview: {
      planName: "Aylık temizlik paketi",
      frequency: "4 haftada bir",
      nextDelivery: "Perşembe",
      badge: "Ev bakımı",
      accentVar: "var(--marketing-accent-indigo)",
      note: "Ürün seçenekleri plan ve paket tanımında belirlenir.",
    },
  },
  functionalBeverages: {
    icon: "beverage",
    heroImage: {
      src: "/images/verticals/editorial/functional-beverages.webp",
      alt: "Sağlıklı içecek aboneliği — bitki çayı, kombucha ve soğuk içecekler",
    },
    packageImage: {
      src: "/images/verticals/editorial/functional-beverages-package.webp",
      alt: "İçecek abonelik paketi — cam şişelerde fonksiyonel içecekler",
    },
    packagePreview: {
      planName: "Aylık bitki çayı paketi",
      frequency: "Aylık",
      nextDelivery: "9 Haziran",
      badge: "İçecek",
      accentVar: "var(--marketing-accent-indigo)",
      note: "Çeşit ve paket hacmi plan tanımında sabitlenir.",
    },
  },
  protein: {
    icon: "protein",
    heroImage: {
      src: "/images/verticals/editorial/protein.webp",
      alt: "Protein aboneliği — protein tozu poşetleri ve shaker",
    },
    packageImage: {
      src: "/images/verticals/editorial/protein-package.webp",
      alt: "Protein abonelik paketi — protein poşetleri ve ölçü kaşığı",
    },
    packagePreview: {
      planName: "Aylık protein tozu",
      frequency: "Aylık",
      nextDelivery: "25 Haziran",
      badge: "Spor",
      accentVar: "var(--marketing-accent-teal)",
      note: "Aroma ve gramaj seçenekleri plan varyantlarıyla sunulur.",
    },
  },
};
