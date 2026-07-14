import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inquiries",
  robots: { index: false, follow: false },
};

export default function InquiriesPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl">Inquiries</h1>
      <p className="mt-4 text-muted-foreground">
        Property inquiries will be rendered here.
      </p>
    </div>
  );
}
