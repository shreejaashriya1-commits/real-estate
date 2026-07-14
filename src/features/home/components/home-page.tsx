import { MockupHomePage, type PropertyItem } from "./mockup-homepage";

export function HomePage({ featuredListings }: { featuredListings?: PropertyItem[] }) {
  return (
    <main className="flex-1 w-full bg-white">
      <MockupHomePage fetchedProperties={featuredListings} />
    </main>
  );
}
