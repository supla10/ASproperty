import type { Metadata } from "next";
import { PropertiesClient } from "@/components/properties-client";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent | AS Properties",
  description:
    "Browse verified properties for sale and rent across Bangalore. Filter by budget, type and owner listings.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const pick = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v ?? "";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  return (
    <PropertiesClient
      initialQuery={pick(sp.q)}
      initialCategory={pick(sp.type)}
      initialOwner={pick(sp.owner) === "true"}
      initialPropertyType={pick(sp.ptype)}
      initialBudget={pick(sp.budget)}
    />
  );
}
