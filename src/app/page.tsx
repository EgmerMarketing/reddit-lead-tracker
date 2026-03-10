import { Dashboard } from "@/components/Dashboard";
import leadsData from "../../public/leads.json";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Reddit Lead Tracker</h1>
        <p className="text-gray-400 mt-1">Egmer Marketing</p>
      </header>
      <Dashboard initialLeads={leadsData} />
    </main>
  );
}
