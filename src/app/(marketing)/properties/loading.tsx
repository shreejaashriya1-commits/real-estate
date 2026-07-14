export default function PropertiesLoading() {
  return (
    <section className="bg-[#fffaf2] min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
        <div className="mb-12 animate-pulse">
          <div className="h-12 w-64 bg-[#dcd4c1] rounded mb-4"></div>
          <div className="h-6 w-96 max-w-full bg-[#f0ebe1] rounded"></div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="animate-pulse flex flex-col rounded-2xl overflow-hidden border border-[#dcd4c1] bg-white shadow-sm">
              <div className="h-[340px] bg-[#dcd4c1] w-full"></div>
              <div className="p-6 space-y-5">
                <div className="h-7 w-3/4 bg-[#e6ddc8] rounded"></div>
                <div className="h-5 w-1/2 bg-[#f0ebe1] rounded"></div>
                <div className="pt-4 border-t border-[#f0ebe1] flex justify-between">
                  <div className="h-4 w-12 bg-[#f0ebe1] rounded"></div>
                  <div className="h-4 w-12 bg-[#f0ebe1] rounded"></div>
                  <div className="h-4 w-16 bg-[#f0ebe1] rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
