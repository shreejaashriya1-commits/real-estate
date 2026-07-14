export default function Loading() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-32 pb-24 animate-pulse px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-8">
         <div className="h-12 w-64 bg-gray-200 rounded" />
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="h-32 bg-white border border-gray-200 rounded-xl" />
             <div className="h-32 bg-white border border-gray-200 rounded-xl" />
             <div className="h-32 bg-white border border-gray-200 rounded-xl" />
         </div>
         
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <div className="h-[400px] bg-white border border-gray-200 rounded-xl" />
                <div className="h-[300px] bg-white border border-gray-200 rounded-xl" />
            </div>
            <div className="space-y-6">
                <div className="h-64 bg-white border border-gray-200 rounded-xl" />
                <div className="h-96 bg-white border border-gray-200 rounded-xl" />
            </div>
         </div>
      </div>
    </div>
  )
}
