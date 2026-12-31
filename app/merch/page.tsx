// Collection route composing the fictional editorial lookbook.
import type { Metadata } from "next";
import { MerchPage } from "@/components/features/merch";
import { MERCH_CONFIG } from "@/lib/merch/config";

export const metadata: Metadata = {
  title: MERCH_CONFIG.title,
  description: MERCH_CONFIG.lead,
};

export default function Page() {
  return <MerchPage />;
}
