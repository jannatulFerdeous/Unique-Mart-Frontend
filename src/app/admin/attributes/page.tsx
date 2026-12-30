import type { Metadata } from "next";
import { AttributesScreen } from "@/modules/AdminPortal";

export const metadata: Metadata = { title: "Attributes" };

export default async function AdminAttributesPage({ searchParams }: PageProps<"/admin/attributes">) {
  const { group } = await searchParams;
  return <AttributesScreen initialGroup={typeof group === "string" ? group : ""} />;
}
