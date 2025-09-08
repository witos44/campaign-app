import { useState } from "react";
import type { Campaign } from "../types/Campaign";
import { useNavigate } from "react-router-dom";

interface Props {
  campaigns: Campaign[];
}

export default function CampaignTable({ campaigns }: Props) {
  const [sortKey, setSortKey] = useState<keyof Campaign>("name");
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [filterObjective, setFilterObjective] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  const navigate = useNavigate();

  // Filter + Sort
  const filteredAndSortedCampaigns = [...campaigns]
    .filter((c) => (filterStatus ? c.status === filterStatus : true))
    .filter((c) =>
      filterObjective ? c.objective === filterObjective : true
    )
    .filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];
      if (typeof aValue === "number" && typeof bValue === "number") {
        return bValue - aValue;
      }
      return String(aValue).localeCompare(String(bValue));
    });

  // Pagination
  const totalRecords = filteredAndSortedCampaigns.length;
  const totalPages = Math.ceil(totalRecords / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCampaigns = filteredAndSortedCampaigns.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Ambil daftar unique objective
  const objectives = Array.from(
    new Set(campaigns.map((c) => c.objective).filter(Boolean))
  );

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
        <input
          type="text"
          placeholder="Search campaigns..."
          className="border rounded p-2 flex-1"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          className="border rounded p-2"
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value as keyof Campaign)}
        >
          <option value="name">Name</option>
          <option value="budget">Budget</option>
          <option value="status">Status</option>
          <option value="objective">Objective</option>
        </select>

        <select
          className="border rounded p-2"
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Paused">Paused</option>
        </select>

        <select
          className="border rounded p-2"
          value={filterObjective}
          onChange={(e) => {
            setFilterObjective(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">All Objectives</option>
          {objectives.map((obj) => (
            <option key={obj} value={obj}>
              {obj}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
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
            {paginatedCampaigns.map((c) => (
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

      {/* Pagination Controls + Record Info */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-2">
        {/* Record count info */}
        <span className="text-sm text-gray-600">
          {totalRecords > 0
            ? `Showing ${startIndex + 1}–${Math.min(
                startIndex + itemsPerPage,
                totalRecords
              )} of ${totalRecords} campaigns`
            : "No campaigns found"}
        </span>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm">Rows per page:</span>
            <select
              className="border rounded p-1"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <span className="text-sm">
              Page {currentPage} of {totalPages || 1}
            </span>

            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
