import type { Metadata } from "next";
import { WorkshopLanding } from "@/components/site/workshop-landing";
import { canonicalUrl } from "@/lib/metadata";
import { leadersWorkshop } from "@/lib/workshop-pages";

const URL = canonicalUrl(leadersWorkshop.path);

export const metadata: Metadata = {
  title: leadersWorkshop.metaTitle,
  description: leadersWorkshop.description,
  alternates: { canonical: URL },
  openGraph: {
    title: leadersWorkshop.socialTitle,
    description: leadersWorkshop.description,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: leadersWorkshop.socialTitle,
    description: leadersWorkshop.description,
  },
};

export default function TeamWorkshopPage() {
  return <WorkshopLanding page={leadersWorkshop} />;
}
