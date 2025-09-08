

interface SummaryData {
  totalSpend: number;
  ctr: number;
  totalConversions: number;
}

interface Props {
  summary: SummaryData;
}

export default function SummaryCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white shadow rounded-2xl p-4">
        <h3 className="text-sm text-gray-500">Total Spend</h3>
        <p className="text-2xl font-bold">${summary.totalSpend.toFixed(2)}</p>
      </div>

      <div className="bg-white shadow rounded-2xl p-4">
        <h3 className="text-sm text-gray-500">CTR</h3>
        <p className="text-2xl font-bold">{summary.ctr.toFixed(2)}%</p>
      </div>

      <div className="bg-white shadow rounded-2xl p-4">
        <h3 className="text-sm text-gray-500">Total Conversions</h3>
        <p className="text-2xl font-bold">{summary.totalConversions}</p>
      </div>
    </div>
  );
}
