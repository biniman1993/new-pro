import { ArrowLeft, ArrowRight, BookOpen, Home } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import articles from "./blogData.js";
import blogImages from "./blogImages.js";

export default function BlogArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const article = articles.find((item) => item.slug === slug);

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | Proactive Trading`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = article.excerpt;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://www.proactivetradinget.com${location.pathname}`;
  }, [article, location.pathname]);

  if (!article) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Guide not found</h1>
        <p className="mt-3 text-slate-600">This article may have moved. Browse the available technology guides.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2a5da5] px-5 py-3 font-semibold text-white"><Home size={17} /> Back to home</Link>
      </main>
    );
  }

  const related = articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <header className="bg-gradient-to-br from-[#143057] via-[#2a5da5] to-[#143057] px-4 pb-14 pt-32 text-white sm:pb-20">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-blue-100">
            <Link to="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><a href="/#blog-heading" className="hover:text-white">Guides</a><span aria-hidden="true">/</span><span className="text-white">{article.title}</span>
          </nav>
          <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">{article.category}</span>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-blue-100">{article.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 font-semibold text-white transition hover:bg-white/10"><ArrowLeft size={17} /> Back</button>
            <Link to="/" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-[#143057] transition hover:bg-blue-50"><Home size={17} /> Back to home</Link>
            <a href="#article-content" className="inline-flex items-center gap-2 rounded-lg bg-[#e67817] px-4 py-2.5 font-semibold text-white transition hover:bg-orange-600"><BookOpen size={17} /> Jump to guide</a>
          </div>
        </div>
      </header>

      <div id="article-content" className="mx-auto grid max-w-7xl gap-8 px-4 pt-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
        <article className="rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          <p className="border-l-4 border-[#e67817] pl-4 text-lg leading-relaxed text-slate-700">Start with the job the equipment needs to do. Compare complete configurations, compatibility, support and total ownership needs before making a purchase. Product specifications and local availability can vary, so confirm current details with the supplier.</p>
          <div className="mt-9 space-y-8">
            {article.topics.map((topic, index) => (
              <section id={`topic-${index}`} key={topic}>
                <h2 className="text-2xl font-bold text-slate-900">{topic}</h2>
                <p className="mt-3 leading-7 text-slate-600">{topic} should be evaluated against your organization’s actual requirements. List the users, applications, workload and environment first, then compare the specifications and support offered for each specific model. Ask for written confirmation when a configuration detail affects compatibility, performance or ongoing costs.</p>
                {index === 0 && <p className="mt-3 leading-7 text-slate-600">For Ethiopian businesses, schools, universities and public organizations, delivery, installation, warranty and after-sales support can also be part of the decision. Request a current quotation for the configuration that fits your needs.</p>}
              </section>
            ))}
          </div>
          <section className="mt-10 border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
            <h3 className="mt-5 font-bold text-slate-800">How do I choose the right option?</h3>
            <p className="mt-2 leading-7 text-slate-600">Write down your required applications, workload, budget and support needs. Compare current model specifications and ask for a quotation based on that list.</p>
            <h3 className="mt-5 font-bold text-slate-800">Are prices and availability listed here?</h3>
            <p className="mt-2 leading-7 text-slate-600">No. Prices and availability can change. Contact Proactive Trading for current options and a quotation.</p>
          </section>
          <div className="mt-10 rounded-2xl bg-blue-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">Need help choosing equipment?</h2>
            <p className="mt-2 text-slate-600">Share your requirements with the Proactive Trading team and request a quotation.</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#e67817] px-5 py-3 font-semibold text-white transition hover:bg-orange-600">{article.product === "/contact" ? "Request a server quote" : "Contact our team"} <ArrowRight size={17} /></Link>
            {article.product !== "/contact" && <Link to={article.product} className="ml-3 mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2a5da5] px-5 py-3 font-semibold text-white transition hover:bg-[#143057]">Browse products <ArrowRight size={17} /></Link>}
          </div>
        </article>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">In this guide</h2>
          <ol className="mt-4 space-y-3">
            {article.topics.map((topic, index) => <li key={topic}><a className="text-sm leading-relaxed text-slate-600 hover:text-[#2a5da5]" href={`#topic-${index}`}>{index + 1}. {topic}</a></li>)}
          </ol>
          <Link to="/" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#2a5da5]"><Home size={16} /> Return to home</Link>
        </aside>
      </div>

      {related.length > 0 && <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8"><h2 className="mb-5 text-2xl font-bold text-slate-900">Related guides</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <Link key={item.slug} to={`/blog/${item.slug}`} className="group overflow-hidden rounded-xl bg-white font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:text-[#2a5da5] hover:shadow-lg"><div className="h-40 overflow-hidden bg-slate-200"><img src={blogImages[item.slug]} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="p-5">{item.title}<span className="mt-2 flex items-center gap-2 text-sm text-[#2a5da5]">Read guide <ArrowRight size={15} /></span></div></Link>)}</div></section>}
    </main>
  );
}
