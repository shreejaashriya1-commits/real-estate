import Image from "next/image";
import { notFound } from "next/navigation";
import insightsData from "@/data/insights.json";
import Link from "next/link";
import { Clock, Tag, ArrowLeft } from "lucide-react";

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = insightsData.find((a: { slug: string; title: string; category: string; read_time: string; published_at: string; image: string; excerpt: string; content: string; tags: string[]; author: { name: string; avatar: string }; related: string[] }) => a.slug === resolvedParams.slug);

  if (!article) return notFound();

  const relatedArticles = insightsData.filter((a: { slug: string; title: string; category: string; image: string }) => article.related.includes(a.slug));

  return (
    <div className="bg-[#fffaf2] min-h-screen pt-32 pb-24">
       <div className="max-w-4xl mx-auto px-6 lg:px-8">
           <Link href="/insights" className="text-sm font-bold uppercase tracking-widest text-[#818263] hover:text-[#2c2a24] transition flex items-center gap-2 mb-8">
              <ArrowLeft size={16} /> Portfolio Intelligence
           </Link>

           <div className="flex gap-3 mb-6">
              <span className="bg-[#2c2a24] text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">{article.category}</span>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#818263]"><Clock size={14} /> {article.read_time}</span>
           </div>

           <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-medium text-[#2c2a24] leading-tight mb-8">
              {article.title}
           </h1>
           
           <div className="flex items-center gap-4 mb-12 border-y border-[#dcd4c1] py-6">
               <Image src={article.author.avatar} alt={article.author.name} width={48} height={48} className="rounded-full" />
               <div>
                  <p className="font-bold text-[#2c2a24] text-sm uppercase tracking-widest">By {article.author.name}</p>
                  <p className="text-xs text-[#818263] font-medium mt-0.5">{new Date(article.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric'})}</p>
               </div>
           </div>

           <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl mb-12">
               <Image src={article.image} alt={article.title} fill sizes="100vw" className="object-cover" priority />
           </div>

           <article className="prose prose-xl prose-stone max-w-none prose-headings:font-heading prose-headings:font-medium prose-p:leading-relaxed text-[#4a473f]">
               <p className="text-2xl italic font-medium text-[#2c2a24] border-l-4 border-[#818263] pl-6 mb-12">{article.excerpt}</p>
               {article.content.split('\n\n').map((para: string, idx: number) => {
                   if (idx === 2) return <h2 key={idx}>Market Dynamics & Strategic Shifts</h2>
                   if (idx === 5) return <h2 key={idx}>Future Outlook</h2>
                   return <p key={idx}>{para}</p>
               })}
           </article>

           <div className="mt-16 pt-8 border-t border-[#dcd4c1] flex flex-wrap gap-3">
               <Tag className="w-5 h-5 text-[#818263] mr-2" />
               {article.tags.map((tag: string) => (
                   <span key={tag} className="bg-[#e4dfd4] px-3 py-1 rounded text-xs font-bold uppercase tracking-widest text-[#6b6658] hover:bg-[#2c2a24] hover:text-white transition cursor-pointer">{tag}</span>
               ))}
           </div>
       </div>

       {relatedArticles.length > 0 && (
          <div className="mt-24 bg-white py-24 border-y border-[#dcd4c1]/40">
             <div className="max-w-7xl mx-auto px-6 lg:px-12">
                 <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#818263] mb-12 border-b border-[#dcd4c1]/40 pb-4">Curated Related Intelligence</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                     {relatedArticles.map((rel: { slug: string; image: string; category: string; title: string }) => (
                        <Link key={rel.slug} href={`/insights/${rel.slug}`} className="group cursor-pointer">
                           <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6">
                              <Image src={rel.image} alt={rel.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition duration-700" />
                           </div>
                           <p className="text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-3">{rel.category}</p>
                           <h4 className="font-heading text-xl font-medium text-[#2c2a24] group-hover:text-[#818263] transition line-clamp-2">{rel.title}</h4>
                        </Link>
                     ))}
                 </div>
             </div>
          </div>
       )}
    </div>
  )
}
