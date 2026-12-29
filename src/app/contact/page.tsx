import { Metadata } from "next";
import { ContactPageClient } from "./contact-client";
import { BreadcrumbJsonLd, FAQJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/data/site";
import { ogDefaults, twitterDefaults } from "@/lib/seo";

const desc =
  "Speak with a senior architect about enterprise architecture, modernization, systems integration or a new platform. Book a free 15-minute consultation online.";

export const metadata: Metadata = {
  title: "Contact a Senior Software Architect",
  description: desc,
  keywords: [
    "hire software development company",
    "software architecture consultation",
    "software development India",
    "remote senior engineers",
  ],
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: { ...ogDefaults,
    title: `Contact a Senior Software Architect · ${siteConfig.name}`,
    description: desc,
    url: `${siteConfig.url}/contact`,
  },
  twitter: { ...twitterDefaults,
    title: `Contact a Senior Software Architect · ${siteConfig.name}`,
    description: desc,
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <FAQJsonLd />
      <ContactPageClient />
    </>
  );
}
