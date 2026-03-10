"use client";

import { useState } from "react";

type Status = "pending" | "replied" | "converted" | "skip";

interface Lead {
  id: string;
  date: string;
  subreddit: string;
  title: string;
  url: string;
  context: string;
  draftResponse: string;
}

const statusColors: Record<Status, string> = {
  pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  replied: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  converted: "bg-green-500/20 text-green-400 border-green-500/30",
  skip: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export function LeadCard({
  lead,
  status,
  onStatusChange,
}: {
  lead: Lead;
  status: Status;
  onStatusChange: (s: Status) => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyResponse = async () => {
    await navigator.clipboard.writeText(lead.draftResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col gap-3 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-orange-400">
          {lead.subreddit}
        </span>
        <span
          className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[status]}`}
        >
          {status}
        </span>
      </div>

      <a
        href={lead.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white font-semibold hover:text-blue-400 transition-colors line-clamp-2"
      >
        {lead.title}
      </a>

      <p className="text-gray-400 text-sm leading-relaxed">{lead.context}</p>

      <div className="bg-gray-800/60 rounded-lg p-3 mt-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            Draft Response
          </span>
          <button
            onClick={copyResponse}
            className="text-xs px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors flex items-center gap-1"
          >
            {copied ? (
              <>
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Copied
              </>
            ) : (
              "Copy"
            )}
          </button>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          {lead.draftResponse}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-800">
        <span className="text-xs text-gray-600">{lead.date}</span>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as Status)}
          className="bg-gray-800 border border-gray-700 text-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="pending">Pending</option>
          <option value="replied">Replied</option>
          <option value="converted">Converted</option>
          <option value="skip">Skip</option>
        </select>
      </div>
    </div>
  );
}
