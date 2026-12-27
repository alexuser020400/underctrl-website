import type { StaticImageData } from "next/image";
import type { routing } from "@/i18n/routing";

export type Locale = (typeof routing.locales)[number];

export type Localized = Record<Locale, string>;

export type ProjectImage = {
  src: StaticImageData;
  alt: Localized;
};

/** A desktop screenshot (16:10) paired with a phone screenshot (390:844). */
export type DeviceImages = {
  desktop: ProjectImage;
  mobile: ProjectImage;
};

export type ProjectFeature = {
  title: Localized;
  body: Localized;
  desktop: ProjectImage;
  /** Second screenshot, layered over the first one. */
  overlay?: { device: "desktop" | "mobile"; image: ProjectImage };
};

export type Project = {
  slug: string;
  name: string;
  url: string;
  /** Hex colour from the client's own site, used to tint the image stages. */
  accent: string;
  industry: Localized;
  location: Localized;
  services: Localized[];
  summary: Localized;
  seo: { title: Localized; description: Localized };
  shareImage: ProjectImage;
  cover: DeviceImages;
  hero: DeviceImages;
  headline: Localized;
  about: Localized;
  goals: Localized[];
  features: ProjectFeature[];
  mobileScreens: ProjectImage[];
  deliverables: Localized[];
};
