import type { Campaign } from "../types/Campaign";
import { useNavigate } from "react-router-dom";

interface Props {
  campaigns: Campaign[];
}

export default function CampaignTable({ campaigns }: Props) {
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto shadow rounded-2xl bg-white">
      <table className="min-w-full text-sm text-left border border-gray-200">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Objective</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Budget</th>
            <th className="px-4 py-2">Currency</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((c) => (
            <tr
              key={c.id}
              onClick={() => navigate(`/campaigns/${c.id}`)}
              className="cursor-pointer hover:bg-gray-50"
            >
              <td className="px-4 py-2 font-medium">{c.name}</td>
              <td className="px-4 py-2">{c.objective || "-"}</td>
              <td className="px-4 py-2">{c.status}</td>
              <td className="px-4 py-2">
                {c.budget ? c.budget.toLocaleString() : "-"}
              </td>
              <td className="px-4 py-2">{c.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
