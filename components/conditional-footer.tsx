"use client";

/**
 * Renders the shared footer on every page except the homepage.
 * The homepage draws its own V3 footer so the rest of the site stays as it is.
 */
import { usePathname } from "next/navigation";
import { Footer } from "@/components/footer";

export function ConditionalFooter() {
  const pathname = usePathname() || "/";
  if (pathname === "/") return null;
  return <Footer />;
}
