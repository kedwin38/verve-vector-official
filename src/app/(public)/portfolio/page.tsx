import { Metadata } from "next";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui";
import { ArrowRight, FolderOpen, Image as ImageIcon, ExternalLink } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore VerveVector's project portfolio showcasing custom software, enterprise systems, and digital solutions across industries.",
};

const emptyState = true; // Set to false when real projects exist

const sampleProjects = [
  {
    id: "1",
    title: "Retail E-commerce Platform",
    description: "Headless commerce platform with multi-vendor support, real-time inventory, and omnichannel order management for a regional retail chain.",
    industry: "Retail & Commerce",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Kubernetes"],
    images: ["/images/portfolio/ecommerce-1.jpg", "/images/portfolio/ecommerce-2.jpg"],
    keyCapabilities: ["Multi-vendor marketplace", "Real-time inventory sync", "Omnichannel OMS", "Automated fulfilment routing"],
    category: "E-commerce Platform",
    publicationStatus: "published",
  },
  {
    id: "2",
    title: "HR & Payroll Management System",
    description: "Comprehensive HCM platform with payroll, benefits, performance, and compliance for a multi-national organisation.",
    industry: "Workforce Technology",
    technologies: ["React", "Go", "PostgreSQL", "Docker", "AWS"],
    images: ["/images/portfolio/hrms-1.jpg"],
    keyCapabilities: ["Multi-country payroll", "Automated compliance", "Employee self-service", "Analytics dashboard"],
    category: "Enterprise System",
    publicationStatus: "published",
  },
  {
    id: "3",
    title: "Hospital Information System",
    description: "Integrated HIS with patient administration, clinical workflows, pharmacy, laboratory, and billing modules.",
    industry: "Healthcare",
    technologies: ["Vue.js", "Java", "Spring Boot", "PostgreSQL", "HL7 FHIR"],
    images: ["/images/portfolio/his-1.jpg", "/images/portfolio/his-2.jpg"],
    keyCapabilities: ["Patient administration", "Clinical documentation", "Pharmacy & lab", "FHIR interoperability"],
    category: "Healthcare System",
    publicationStatus: "published",
  },
];

export default function PortfolioPage() {
  return (
    <MainLayout>
      <section className="bg-navy text-white pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-medium mb-6">
              Our Work
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Project Portfolio
            </h1>
            <p className="text-lg text-gray-300">
              A selection of solutions we've engineered across industries. Each project represents a partnership built on technical excellence and business understanding.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {emptyState ? (
            <div className="max-w-3xl mx-auto text-center py-16">
              <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-6" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-charcoal mb-4">Portfolio Coming Soon</h2>
              <p className="text-text-secondary mb-8 max-w-xl mx-auto">
                We're currently preparing our project showcase. Our work spans custom software, enterprise systems, and digital solutions across retail, finance, healthcare, education, and more.
              </p>
              <p className="text-text-secondary mb-8">
                All portfolio projects displayed will be real, approved engagements. We never fabricate client testimonials or completed projects.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
                  <Link href="/contact">Discuss Your Project</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/services">View Our Services</Link>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
                {sampleProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group rounded-card border border-border bg-white overflow-hidden hover:border-orange/50 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="aspect-video bg-light-bg relative overflow-hidden">
                      {project.images[0] ? (
                        <img
                          src={project.images[0]}
                          alt={`Screenshot of ${project.title}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <ImageIcon className="w-12 h-12" aria-hidden="true" />
                        </div>
                      )}
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/90 backdrop-blur text-charcoal">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-sm text-text-secondary mb-2">
                        <span className="px-2 py-0.5 rounded bg-light-bg">{project.industry}</span>
                      </div>
                      <h3 className="text-xl font-bold text-charcoal mb-2 group-hover:text-orange transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="px-2 py-0.5 text-xs rounded bg-light-bg text-text-secondary">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-0.5 text-xs rounded bg-light-bg text-text-secondary">
                            +{project.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/portfolio/${project.id}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-orange transition-colors"
                      >
                        View Case Study
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
              <div className="text-center">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/contact">Start Your Project</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section bg-light-bg">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-4">Have a Project in Mind?</h2>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
            Whether you're exploring an idea or ready to build, we'd love to hear about it. Let's discuss how we can help.
          </p>
          <Button variant="accent" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />} asChild>
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>
      </section>
    </MainLayout>
  );
}