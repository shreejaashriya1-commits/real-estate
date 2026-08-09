import { Suspense } from "react";
export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { getProperties } from "@/features/properties";
import { createClient } from "@/lib/supabase/server";
import { ClientPropertyExplorer } from "@/features/properties/components/client-property-explorer";
import { RecentlyViewedCarousel } from "@/features/properties/components/recently-viewed-carousel";

export const metadata: Metadata = {
  title: "Properties - Haven Estate",
  description: "Browse curated luxury properties and estates.",
};


type SearchParams = {
  price?: string;
  beds?: string;
  baths?: string;
  type?: string;
  q?: string;
};


export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {

  const params = await searchParams;


  const filters = {
    maxPrice: params.price
      ? Number(params.price)
      : undefined,

    minBeds: params.beds
      ? Number(params.beds)
      : undefined,

    minBaths: params.baths
      ? Number(params.baths)
      : undefined,

    type:
      params.type && params.type !== "all"
        ? params.type
        : undefined,

    searchQuery:
      params.q || undefined,

    limit: 100,
  };


  let supabase;
  let properties: any[] = [];

  try {
    supabase = await createClient();

    properties = await getProperties(
      supabase,
      filters
    );


    console.log(
      "PROPERTY COUNT:",
      properties.length
    );


  } catch (error) {

    console.error(
      "PROPERTY LOAD ERROR:",
      error
    );

  }



  return (

    <section className="bg-black min-h-screen pt-[296px] pb-24 text-[#fffaf2] -mt-[168px]">

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">


        <div className="mb-10">

          <p className="uppercase tracking-[0.2em] font-bold text-xs text-white/50 mb-3">
            Exquisite Portfolio
          </p>


          <h1 className="font-heading text-5xl md:text-7xl font-medium text-white">
            Extraordinary Living Spaces
          </h1>


        </div>



        <Suspense fallback={
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mt-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={`inline-block w-full bg-white/5 animate-pulse rounded-3xl border border-white/10 ${i % 3 === 0 ? 'h-[500px]' : i % 2 === 0 ? 'h-[350px]' : 'h-[450px]'}`} />
            ))}
          </div>
        }>
          <ClientPropertyExplorer
            initialProperties={properties}
          />
        </Suspense>


      </div>



      <RecentlyViewedCarousel />


    </section>

  );

}