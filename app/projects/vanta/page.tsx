import type { Metadata } from "next";
import VantaStorefront from "@/components/vanta-storefront";

export const metadata: Metadata = {
  title: "VANTA — Fictional Streetwear Concept | ARCFORM DIGITAL",
  description:
    "Explore VANTA, a fictional premium streetwear capsule concept with six product pages, illustrative photography, a working sample cart and simulated checkout.",
};

export default function VantaPage() {
  return <VantaStorefront />;
}
