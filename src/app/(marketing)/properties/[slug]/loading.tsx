export default function Loading() {
  return (
    <div className="bg-[#fffaf2] min-h-screen pb-24 animate-pulse">
       <div className="h-[70vh] bg-[#e4dfd4] w-full mt-20" />
       
       <div className="mx-auto max-w-7xl px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
             <div className="space-y-4">
                 <div className="h-12 bg-[#e4dfd4] rounded w-3/4" />
                 <div className="h-4 bg-[#e4dfd4] rounded w-1/2" />
             </div>
             <div className="h-32 bg-[#e4dfd4] rounded-xl" />
             <div className="space-y-3">
                 <div className="h-4 bg-[#e4dfd4] rounded w-full" />
                 <div className="h-4 bg-[#e4dfd4] rounded w-full" />
                 <div className="h-4 bg-[#e4dfd4] rounded w-2/3" />
             </div>
             
             <div className="h-64 bg-[#e4dfd4] rounded-xl" />
          </div>
          
          <div>
            <div className="h-96 bg-[#e4dfd4] rounded-2xl sticky top-24" />
          </div>
       </div>
    </div>
  )
}
