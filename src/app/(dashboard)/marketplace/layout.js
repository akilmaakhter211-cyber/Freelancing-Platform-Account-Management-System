import { createPublicMetadata } from "@/lib/seo";

export const metadata = createPublicMetadata({
  title: "Freelancer Marketplace",
  description:
    "Discover freelance talent by skills, availability, category, rates, and verified project reviews.",
  path: "/marketplace",
});

export default function MarketplaceLayout({ children }) {
  return children;
}
