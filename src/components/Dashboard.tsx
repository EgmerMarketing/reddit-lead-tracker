"use client";

import { useState, useEffect, useMemo } from "react";
import { LeadCard } from "./LeadCard";

type Status = "pending" | "replied" | "converted" | "skip";

interface Lead {
  id: string;
  date: string;
  subreddit: string;
  title: string;
  url: string;
  context: string;
  draftResponse: string;
  status: string;
}

const STORAGE_KEY = "reddit-lead-statuses";

function loadStatuses(): Record<string, Status> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

export function Dashboard({ initialLeads }: { initialLeads: Lead[] }) {
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterSubreddit, setFilterSubreddit] = useState<string>("all");

  useEffect(() => {
    setStatuses(loadStatuses());
  }, []);

  const getStatus = (lead: Lead): Status =>
    statuses[lead.id] || (lead.status as Status) || "pending";

  const updateStatus = (id: string, status: Status) => {
    const next = { ...statuses, [id]: status };
    setStatuses(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const subreddits = useMemo(
    () => Array.from(new Set(initialLeads.map((l) => l.subreddit))),
    [initialLeads]
  );

  const filtered = initialLeads.filter((lead) => {
    const s = getStatus(lead);
    if (filterStatus !== "all" && s !== filterStatus) return false;
    if (filterSubreddit !== "all" && lead.subreddit !== filterSubreddit)
      return false;
    return true;
  });

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="replied">Replied</option>
          <option value="converted">Converted</option>
          <option value="skip">Skip</option>
        </select>
        <select
          value={filterSubreddit}
          onChange={(e) => setFilterSubreddit(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Subreddits</option>
          {subreddits.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span className="text-gray-500 text-sm self-center ml-auto">
          {filtered.length} lead{filtered.length !== 1 && "s"}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            status={getStatus(lead)}
            onStatusChange={(s) => updateStatus(lead.id, s)}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-gray-500 text-center mt-12">
          No leads match the current filters.
        </p>
      )}
    </>
  );
}
