import type { Metadata } from "next";
import { WorkshopLanding } from "@/components/site/workshop-landing";
import { canonicalUrl } from "@/lib/metadata";
import { weekWorkshop } from "@/lib/workshop-pages";

const URL = canonicalUrl(weekWorkshop.path);

export const metadata: Metadata = {
  title: weekWorkshop.metaTitle,
  description: weekWorkshop.description,
  alternates: { canonical: URL },
  openGraph: {
    title: weekWorkshop.socialTitle,
    description: weekWorkshop.description,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: weekWorkshop.socialTitle,
    description: weekWorkshop.description,
  },
};

export default function MyWeekPage() {
  return <WorkshopLanding page={weekWorkshop} />;
}
