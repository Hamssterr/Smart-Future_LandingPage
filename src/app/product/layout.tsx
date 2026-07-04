import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our complete catalog of premium smart technology devices, from cutting-edge smartphones to advanced wearables and smart home accessories.",
  openGraph: {
    title: "Products - SMARTFUTURE",
    description:
      "Browse our complete catalog of premium smart technology devices, from cutting-edge smartphones to advanced wearables and smart home accessories.",
    type: "website",
  },
};

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
