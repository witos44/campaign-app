import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { type Campaign } from "../types/Campaign";
import { type Performance } from "../types/Performance";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function CampaignDetail() {
  const { id } = useParams();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [performance, setPerformance] = useState<Performance[]>([]);

  useEffect(() => {
    fetch(`/api/campaigns/${id}`)
      .then((res) => res.json())
      .then((data) => setCampaign(data));

    fetch(`/api/campaigns/${id}/performance`)
      .then((res) => res.json())
      .then((data) => setPerformance(data));
  }, [id]);

  if (!campaign) {
    return <div className="p-6">Loading campaign...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{campaign.name}</h1>
      <p className="text-gray-600 mb-4">
        Objective: {campaign.objective || "-"} | Status: {campaign.status}
      </p>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={performance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="spend" stroke="#2563eb" name="Spend" />
            <Line type="monotone" dataKey="ctr" stroke="#16a34a" name="CTR (%)" />
            <Line type="monotone" dataKey="conversions" stroke="#dc2626" name="Conversions" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
