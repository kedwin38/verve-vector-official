import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, Search, Filter, Tag, Calendar, Clock } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insights",
  description: "Technical knowledge and industry insights from VerveVector — retail technology, AI, software engineering, enterprise systems, digital transformation, and business automation.",
};

const categories = [
  "All",
  "Retail Technology",
  "Artificial Intelligence",
  "Software Engineering",
  "Enterprise Systems",
  "Digital Transformation",
  "Business Automation",
];

const sampleArticles = [
  {
    id: "1",
    title: "Building Scalable E-commerce Architecture: Lessons from the Field",
    excerpt: "Key architectural decisions that enable e-commerce platforms to handle traffic spikes, maintain consistency, and evolve without rewrites.",
    category: "Retail Technology",
    coverImage: "/images/insights/ecommerce-arch.jpg",
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    slug: "building-scalable-ecommerce-architecture",
  },
  {
    id: "2",
    title: "Practical AI for Business: Beyond the Hype",
    excerpt: "How to identify high-ROI AI use cases, prepare your data, and deploy models that deliver measurable business value.",
    category: "Artificial Intelligence",
    coverImage: "/images/insights/practical-ai.jpg",
    publishedAt: "2024-01-10",
    readTime: "10 min read",
    slug: "practical-ai-for-business",
  },
  {
    id: "3",
    title: "Legacy Modernisation: The Strangler Fig Pattern in Practice",
    excerpt: "A step-by-step guide to incrementally replacing legacy systems without big-bang rewrites or business disruption.",
    category: "Software Engineering",
    coverImage: "/images/insights/legacy-modernisation.jpg",
    publishedAt: "2024-01-05",
    readTime: "12 min read",
    slug: "legacy-modernisation-strangler-fig",
  },
  {
    id: "4",
    title: "ERP Integration Patterns for Mid-Market Companies",
    excerpt: "Connecting ERP systems with CRM, e-commerce, and analytics — patterns that work and pitfalls to avoid.",
    category: "Enterprise Systems",
    coverImage: "/images/insights/erp-integration.jpg",
    publishedAt: "2023-12-28",
    readTime: "9 min read",
    slug: "erp-integration-patterns",
  },
  {
    id: "5",
    title: "Digital Transformation That Actually Works",
    excerpt: "Why most digital transformations fail and the framework we use to ensure technology investments drive real business outcomes.",
    category: "Digital Transformation",
    coverImage: "/images/insights/digital-transformation.jpg",
    publishedAt: "2023-12-20",
    readTime: "7 min read",
    slug: "digital-transformation-framework",
  },
  {
    id: "6",
    title: "Automating Invoice Processing with Intelligent Document Processing",
    excerpt: "End-to-end implementation of IDP for accounts payable — reducing manual effort by 85% and processing time from days to minutes.",
    category: "Business Automation",
    coverImage: "/images/insights/invoice-automation.jpg",
    publishedAt: "2023-12-15",
    readTime: "11 min read",
    slug: "automating-invoice-processing-idp",
  },
];

export default function InsightsPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Knowledge & Insights
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Technical Insights & Industry Knowledge
            </h1>
            <p className="text-lg text-gray-300">
              Deep dives into software engineering, systems architecture, and technology strategy — written by our engineering team.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search articles..."
                  className="input pl-10"
                  aria-label="Search articles"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" aria-hidden="true" />
                <select className="select pl-10" aria-label="Filter by category">
                  {categories.map((cat) => (
                    <option key={cat} value={cat.toLowerCase().replace(/\s+/g, "-")}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Tags */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Category filters">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    cat === "All"
                      ? "bg-navy text-white"
                      : "bg-light-bg text-charcoal hover:bg-orange/10 hover:text-orange"
                  }`}
                  aria-pressed={cat === "All"}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {sampleArticles.map((article, index) => (
              <article
                key={article.id}
                className="group rounded-card border border-border bg-white overflow-hidden hover:border-orange/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="aspect-video bg-light-bg relative overflow-hidden">
                  {article.coverImage ? (
                    <img
                      src={article.coverImage}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Tag className="w-12 h-12" aria-hidden="true" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/90 backdrop-blur text-charcoal">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-text-secondary mb-3">
                    <time dateTime={article.publishedAt}>
                      <Calendar className="w-4 h-4 inline" aria-hidden="true" />
                      {new Date(article.publishedAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 inline" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>
                  <Link href={`/insights/${article.slug}`} className="block">
                    <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-orange transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="text-text-secondary text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-orange transition-colors"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Load More / Pagination */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">Stay Updated</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Get our latest insights delivered to your inbox. No spam, just valuable technical content.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="input flex-1"
              aria-label="Email address"
            />
            <Button variant="accent" type="submit">Subscribe</Button>
          </form>
          <p className="text-xs text-text-secondary mt-4">By subscribing, you agree to our <a href="/privacy-policy" className="text-orange hover:underline">Privacy Policy</a>.</p>
        </div>
      </section>
    </MainLayout>
  );
}