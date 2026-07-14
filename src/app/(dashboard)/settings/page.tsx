import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl">Account Settings</h1>
      <p className="mt-4 text-muted-foreground">
        Profile and preference settings will be rendered here.
      </p>
    </div>
  );
}
