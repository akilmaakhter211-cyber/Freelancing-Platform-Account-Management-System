import { createPublicMetadata } from "@/lib/seo";

export const metadata = createPublicMetadata({
  title: "Freelance Services",
  description:
    "Browse fixed-price and hourly freelance services, compare offerings, and find the right help for your project.",
  path: "/services",
});

export default function ServicesLayout({ children }) {
  return children;
}
