import { ArrowRight, BookOpen, CalendarDays, ChevronLeft, ChevronRight, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import articles from "./blogData.js";
import blogImages from "./blogImages.js";

export default function BlogHome({ showAll = false }) {
  const [page, setPage] = useState(0);
  const pageSize = 4;
  const pageCount = Math.ceil(articles.length / pageSize);
  const visibleArticles = showAll ? articles : articles.slice(page * pageSize, (page + 1) * pageSize);
  return (
    <section className="bg-[#f4f7fb] py-16 sm:py-20" aria-labelledby="blog-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mb-10 text-center">
          <p className="mb-3 text-lg font-bold text-[#e67817]">Our Guides</p>
          <h2 id="blog-heading" className="inline-block bg-gradient-to-r from-[#2a5da5] via-[#687080] to-[#ff7b16] bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">Latest News &amp; Insights</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">Technology tips, buying guides, and helpful insights for your business.</p>
          <div className="mx-auto mt-5 h-1 w-36 rounded-full bg-gradient-to-r from-[#2a5da5] via-[#e67817] to-[#2a5da5]" />
          {!showAll && <div className="mt-5 flex items-center justify-center gap-3 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2">
            <span aria-live="polite" className="mr-1 text-sm font-semibold tabular-nums text-slate-500">{page + 1} / {pageCount}</span>
            <button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0} aria-label="Show previous blog cards" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#2a5da5] shadow-sm transition hover:border-[#2a5da5] hover:bg-[#2a5da5] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-[#2a5da5]"><ChevronLeft size={21} /></button>
            <button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page === pageCount - 1} aria-label="Show next blog cards" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2a5da5] text-white shadow-md transition hover:bg-[#e67817] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#2a5da5]"><ChevronRight size={21} /></button>
          </div>}
        </div>
        <div key={showAll ? "all" : page} className="grid gap-5 animate-[blogCardsEnter_300ms_ease-out] sm:grid-cols-2 lg:grid-cols-4">
          {visibleArticles.map((article) => (
            <article key={article.slug} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_28px_rgba(20,43,77,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(20,43,77,0.14)]">
              <Link to={`/blog/${article.slug}`} aria-label={`Read ${article.title}`} className="block h-40 overflow-hidden bg-slate-200">
                <img src={blogImages[article.slug]} alt={article.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-md bg-[#e67817] px-3 py-1.5 text-xs font-bold text-white"><BookOpen size={14} />{article.category}</span>
                <h3 className="min-h-[3.5rem] text-lg font-extrabold leading-snug text-[#17345d]">{article.title}</h3>
                <div className="my-4 border-t border-slate-200" />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><UserRound size={14} className="text-[#e67817]" /> Proactive Trading</span>
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-[#e67817]" /> 2027 Guide</span>
                </div>
                <Link to={`/blog/${article.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#e67817] hover:text-[#2a5da5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  Read Article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        {!showAll && <div className="mt-9 text-center"><Link to="/blog" className="inline-flex items-center gap-2 rounded-lg bg-[#2a5da5] px-6 py-3 font-bold text-white shadow-md transition hover:bg-[#e67817]">Explore all guides <ArrowRight size={17} /></Link></div>}
      </div>
    </section>
  );
}
