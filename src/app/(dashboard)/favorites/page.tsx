import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Favorites",
  robots: { index: false, follow: false },
};

export default function FavoritesPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl">Saved Properties</h1>
      <p className="mt-4 text-muted-foreground">
        Favorited listings will be rendered here.
      </p>
    </div>
  );
}
