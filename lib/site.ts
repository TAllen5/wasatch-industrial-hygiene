import type { Metadata } from "next";

// The apex domain permanently redirects to www. Keep all discovery URLs on the final host.
export const origin = "https://www.wasatchsafetyih.com";
export const siteName = "Wasatch Industrial Hygiene & Safety";
export const serviceArea = [
  { "@type": "City", name: "Salt Lake City, Utah" },
  { "@type": "City", name: "Tooele, Utah" },
  { "@type": "State", name: "Utah" },
  "Western United States",
];

export function siteUrl(path: string) {
  return new URL(path, origin).href;
}

const businessImage = siteUrl("/industrial-hygiene-hero.webp");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl(path);
  const image = {
    url: businessImage,
    width: 1672,
    height: 941,
    alt: "Industrial hygiene professionals in a manufacturing facility",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName, title, description, url, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const organization = {
  "@type": "Organization",
  "@id": siteUrl("/#organization"),
  name: siteName,
  legalName: "Wasatch Industrial Hygiene and Safety, LLC",
  url: siteUrl("/"),
  logo: siteUrl("/logo.svg"),
  image: businessImage,
  telephone: "+14358304444",
  email: "wasatch.ihandsafety@gmail.com",
  areaServed: serviceArea,
};
