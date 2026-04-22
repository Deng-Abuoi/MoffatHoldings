import { notFound } from "next/navigation";
import { getPropertyById, properties } from "@/lib/properties";
import PropertyDetail from "@/components/PropertyDetail";

export async function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  return <PropertyDetail property={property} />;
}
