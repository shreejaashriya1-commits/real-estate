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
          <p>Your details are never syndicated. Pertinent data is shared exclusively with verified internal partners executing legal closures on your behalf.</p>
        </section>
      </div>
    </div>
  );
}
