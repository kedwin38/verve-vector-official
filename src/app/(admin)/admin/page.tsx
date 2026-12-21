import { Metadata } from "next";
import { PrismaClient } from "@prisma/client";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "VerveVector Technologies Admin Dashboard",
};

const prisma = new PrismaClient();

async function getStats() {
  const [totalEnquiries, newEnquiries, totalPortfolio, totalInsights, recentEnquiries] = await Promise.all([
    prisma.projectEnquiry.count(),
    prisma.projectEnquiry.count({ where: { status: "new" } }),
    prisma.portfolioProject.count(),
    prisma.insightArticle.count(),
    prisma.projectEnquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        referenceNumber: true,
        fullName: true,
        email: true,
        service: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  return { totalEnquiries, newEnquiries, totalPortfolio, totalInsights, recentEnquiries };
}

export default async function AdminDashboard() {
  const stats = await getStats();

  const statusColors: Record<string, string> = {
    new: "bg-blue-100 text-blue-800",
    contacted: "bg-orange-100 text-orange-800",
    qualified: "bg-purple-100 text-purple-800",
    proposal: "bg-yellow-100 text-yellow-800",
    negotiating: "bg-indigo-100 text-indigo-800",
    won: "bg-green-100 text-green-800",
    lost: "bg-red-100 text-red-800",
    archived: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-charcoal">Dashboard</h1>
          <p className="text-text-secondary">Welcome back. Here's what's happening with your projects.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-card border border-border bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Enquiries</p>
              <p className="text-3xl font-bold text-charcoal mt-1">{stats.totalEnquiries}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-card border border-border bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">New Enquiries</p>
              <p className="text-3xl font-bold text-charcoal mt-1">{stats.newEnquiries}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-card border border-border bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Portfolio Projects</p>
              <p className="text-3xl font-bold text-charcoal mt-1">{stats.totalPortfolio}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-card border border-border bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Published Insights</p>
              <p className="text-3xl font-bold text-charcoal mt-1">{stats.totalInsights}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="rounded-card border border-border bg-white overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-xl font-bold text-charcoal">Recent Enquiries</h2>
          <a href="/admin/enquiries" className="text-sm font-semibold text-navy hover:text-orange transition-colors">
            View All
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm font-medium text-text-secondary bg-light-bg border-b border-border">
                <th className="p-4">Reference</th>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Service</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats.recentEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-text-secondary">
                    No enquiries yet. They will appear here when submitted.
                  </td>
                </tr>
              ) : (
                stats.recentEnquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-light-bg/50 transition-colors">
                    <td className="p-4 font-mono text-sm text-charcoal">{enquiry.referenceNumber}</td>
                    <td className="p-4 text-sm text-charcoal">{enquiry.fullName}</td>
                    <td className="p-4 text-sm text-text-secondary">{enquiry.email}</td>
                    <td className="p-4 text-sm text-text-secondary">{enquiry.service || "—"}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[enquiry.status] || "bg-gray-100 text-gray-800"}`}>
                        {enquiry.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-text-secondary">
                      {new Date(enquiry.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <a href="/admin/enquiries" className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
          <h3 className="font-bold text-charcoal mb-2">Manage Enquiries</h3>
          <p className="text-text-secondary text-sm">View, filter, and update enquiry statuses</p>
        </a>
        <a href="/admin/portfolio" className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
          <h3 className="font-bold text-charcoal mb-2">Portfolio Projects</h3>
          <p className="text-text-secondary text-sm">Create and manage portfolio case studies</p>
        </a>
        <a href="/admin/insights" className="p-6 rounded-card border border-border bg-white hover:border-orange/50 hover:shadow-lg transition-all duration-300">
          <h3 className="font-bold text-charcoal mb-2">Insights Articles</h3>
          <p className="text-text-secondary text-sm">Write and publish technical articles</p>
        </a>
      </div>
    </div>
  );
}