import { getLeads } from "@/lib/leads";
import { buildMetadata } from "@/lib/metadata";
import { headers } from "next/headers";

export const metadata = buildMetadata("Lead Dashboard | PragMD Billing", "Lightweight admin view for captured leads.", "/admin");

export default async function AdminPage() {
  const token = headers().get("x-admin-key");
  const valid = process.env.ADMIN_DASHBOARD_KEY && token === process.env.ADMIN_DASHBOARD_KEY;

  if (!valid) {
    return (
      <main className="section-wrap">
        <h1 className="text-3xl font-bold text-brand-primary">Admin access required</h1>
        <p className="mt-3 text-slate-600">Send header x-admin-key with ADMIN_DASHBOARD_KEY value to access leads.</p>
      </main>
    );
  }

  const leads = await getLeads();

  return (
    <main className="section-wrap">
      <h1 className="text-3xl font-bold text-brand-primary">Captured Leads ({leads.length})</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th>Name</th><th>Email</th><th>Practice</th><th>Claims</th><th>Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t">
                <td className="py-2">{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.practiceType}</td>
                <td>{lead.claimVolume}</td>
                <td>{new Date(lead.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
