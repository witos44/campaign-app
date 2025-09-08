import { useEffect, useState } from "react";
import CampaignTable from "../components/CampaignTable";
import SummaryCards from "../components/SummaryCards";
import { type Campaign } from "../types/Campaign";

interface SummaryData {
  totalSpend: number;
  ctr: number;
  totalConversions: number;
}

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    fetch("/api/campaigns")
      .then((res) => res.json())
      .then((data) => setCampaigns(data));

    fetch("/api/summary")
      .then((res) => res.json())
      .then((data) => setSummary(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Campaign Dashboard</h1>

      {summary && <SummaryCards summary={summary} />}

      <h2 className="text-xl font-semibold mb-2">All Campaigns</h2>
      <CampaignTable campaigns={campaigns} />
    </div>
  );
}
