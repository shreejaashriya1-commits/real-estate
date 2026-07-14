import type { Metadata } from "next";
import { getProperties } from "@/features/properties";
import { PropertyCard } from "@/features/properties/components/property-card";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Search Properties - Haven Estate",
  description: "Search luxury listings across our premium network.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function SearchPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  const type = typeof searchParams.type === 'string' ? searchParams.type : undefined;

  const supabase = await createClient();
  const properties = await getProperties(supabase, {
    city: q, // Map query to city search
    type: type,
  });

  return (
    <section className="bg-[#fffaf2] min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
        <div className="mb-12 border-b border-[#dcd4c1]/40 pb-8">
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[#2c2a24] mb-4">Search Results</h1>
          <p className="text-[#6b6658] text-lg">
            {q ? `Showing results for "${q}"` : "All luxury properties"} {type && `in category: ${type}`}
          </p>
        </div>

        {properties.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="text-2xl font-semibold font-heading mb-2 text-[#2c2a24]">No matches found.</h2>
            <p className="text-[#6b6658]">Please try adjusting your search filters.</p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
