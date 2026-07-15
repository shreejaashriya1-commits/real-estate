export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl py-24 px-4 sm:px-8">
      <h1 className="text-4xl font-heading font-bold text-[#2c2a24] mb-8">Privacy Policy</h1>
      <div className="prose prose-stone max-w-none text-[#6b6658]">
        <p className="lead text-lg mb-6">At Haven Estate, protecting your privacy and confidential data is the foundational core of our exclusive advisory services.</p>
        <section className="space-y-4 mb-8">
          <h2 className="text-2xl font-semibold text-[#2c2a24]">Information Collection</h2>
          <p>We restrict data gathering to strictly necessary operational parameters designed to enhance your curated luxury acquisition experience. This covers voluntarily submitted inquiries, property interests, and communication histories encrypted at rest via our Supabase architecture.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-[#2c2a24]">Third-Party Sharing</h2>
          <p>Your details are never syndicated. Pertinent data is shared exclusively with verified internal partners executing legal closures on your behalf securely.</p>
        </section>
        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-semibold text-[#2c2a24]">Digital Footprinting & Telemetry</h2>
          <p>Interactions natively triggered within the Haven Estate SPA, inclusive of property favorite mappings, virtual tour completions, and agent direct messages, are tracked in our immutable Vercel Edge caches solely to streamline proprietary curation logic serving your user account.</p>
        </section>
        <section className="space-y-4 pt-4">
          <h2 className="text-2xl font-semibold text-[#2c2a24]">Data Sovereignty & Deletion</h2>
          <p>Under strict compliance with global jurisdictional parameters covering luxury estates, any active directory account can trigger an explicit &quot;Right to be Forgotten&quot; protocol from the admin dashboard which hard-purges all associative database metadata across our Supabase nodes instantly.</p>
        </section>
      </div>
    </div>
  );
}
