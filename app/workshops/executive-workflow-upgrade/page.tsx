import type { Metadata } from "next";
import { WorkshopLanding } from "@/components/site/workshop-landing";
import { canonicalUrl } from "@/lib/metadata";
import { ceoWorkshop } from "@/lib/workshop-pages";

const URL = canonicalUrl(ceoWorkshop.path);

export const metadata: Metadata = {
  title: ceoWorkshop.metaTitle,
  description: ceoWorkshop.description,
  alternates: { canonical: URL },
  openGraph: {
    title: ceoWorkshop.socialTitle,
    description: ceoWorkshop.description,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: ceoWorkshop.socialTitle,
    description: ceoWorkshop.description,
  },
};

export default function ExecutiveWorkshopPage() {
  return <WorkshopLanding page={ceoWorkshop} />;
}
