"use client";
import { useState } from "react";
import Link from "next/link";

interface HistoryItem {
  id: number;
  question: string;
  answer: string;
  sql: string;
  rows: number;
  timestamp: string;
  category: string;
}

const SAMPLE_HISTORY: HistoryItem[] = [
  {
    id: 1,
    question: "Top 5 products by revenue",
    answer: "Executive Desk is the clear revenue leader generating $1.39M in sales, significantly outperforming the second-place Office Chair Pro by $604K.",
    sql: "SELECT Product_Name, SUM(Sales) as Revenue FROM sales GROUP BY Product_Name ORDER BY Revenue DESC LIMIT 5",
    rows: 5,
    timestamp: "2 mins ago",
    category: "Revenue"
  },
  {
    id: 2,
    question: "Which region has the highest profit?",
    answer: "The South region leads with $176,425 in total profit, outperforming all other regions by approximately $10,000.",
    sql: "SELECT Region, SUM(Profit) as Total_Profit FROM sales GROUP BY Region ORDER BY Total_Profit DESC",
    rows: 4,
    timestamp: "15 mins ago",
    category: "Profit"
  },
  {
    id: 3,
    question: "Sales by category",
    answer: "Furniture dominates with $2.1M in total sales, nearly 4.6x more than Office Supplies and Technology combined.",
    sql: "SELECT Category, SUM(Sales) as Total_Sales FROM sales GROUP BY Category ORDER BY Total_Sales DESC",
    rows: 3,
    timestamp: "1 hour ago",
    category: "Sales"
  },
  {
    id: 4,
    question: "Which segment places the most orders?",
    answer: "Home Office leads with 1,187 orders, followed closely by Consumer at 1,180 and Corporate at 1,167.",
    sql: "SELECT Segment, COUNT(DISTINCT Order_ID) as order_count FROM sales GROUP BY Segment ORDER BY order_count DESC",
    rows: 3,
    timestamp: "2 hours ago",
    category: "Orders"
  },
  {
    id: 5,
    question: "Most profitable segment",
    answer: "The Corporate segment generates the highest profit margin at 22.3%, making it the most profitable customer segment.",
    sql: "SELECT Segment, SUM(Profit) as Total_Profit, ROUND(SUM(Profit)/SUM(Sales)*100, 1) as Margin FROM sales GROUP BY Segment ORDER BY Total_Profit DESC",
    rows: 3,
    timestamp: "3 hours ago",
    category: "Profit"
  },
];

const CATEGORIES = ["All", "Revenue", "Profit", "Sales", "Orders"];
const CATEGORY_COLORS: Record<string, string> = {
  Revenue: "text-[#0ea5e9] bg-[#0ea5e9]/10",
  Profit: "text-[#10b981] bg-[#10b981]/10",
  Sales: "text-[#6366f1] bg-[#6366f1]/10",
  Orders: "text-[#f59e0b] bg-[#f59e0b]/10",
};

export default function HistoryPage() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = SAMPLE_HISTORY.filter(h => {
    const matchCat = filter === "All" || h.category === filter;
    const matchSearch = h.question.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#0a0e1a] text-white">

      {/* Navbar */}
      <nav className="border-b border-[#1e2d40] px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold">⚡ Nexus<span className="text-[#0ea5e9]">BI</span></Link>
          <div className="hidden md:flex gap-1">
            {["Dashboard", "Upload", "History"].map(item => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  item === "History"
                    ? "bg-[#0ea5e9]/10 text-[#0ea5e9]"
                    : "text-[#64748b] hover:text-white"
                }`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-bold">N</div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Query History</h1>
            <p className="text-[#64748b]">All your previous questions and AI-generated insights saved in one place.</p>
          </div>
          <Link
            href="/dashboard"
            className="bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
          >
            + New query
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total queries", value: SAMPLE_HISTORY.length },
            { label: "This session", value: 2 },
            { label: "Categories", value: 4 },
            { label: "Avg response", value: "1.8s" },
          ].map(s => (
            <div key={s.label} className="bg-[#0d1117] border border-[#1e2d40] rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-[#f1f5f9] mb-1">{s.value}</div>
              <div className="text-xs text-[#475569]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + filter */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search queries..."
            className="flex-1 bg-[#0d1117] border border-[#1e2d40] focus:border-[#0ea5e9] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#475569] outline-none transition-colors"
          />
          <div className="flex gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-[#0ea5e9] text-white"
                    : "bg-[#0d1117] border border-[#1e2d40] text-[#64748b] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* History list */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-[#475569]">
              <div className="text-4xl mb-4">🔍</div>
              <p>No queries found matching your search.</p>
            </div>
          ) : (
            filtered.map(item => (
              <div
                key={item.id}
                className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl overflow-hidden hover:border-[#0ea5e9]/30 transition-colors"
              >
                {/* Row */}
                <div
                  className="flex items-center gap-4 p-5 cursor-pointer"
                  onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                    AI
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm mb-1 truncate">{item.question}</div>
                    <div className="text-xs text-[#64748b] truncate">{item.answer.substring(0, 90)}...</div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${CATEGORY_COLORS[item.category]}`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-[#475569]">{item.rows} rows</span>
                    <span className="text-xs text-[#475569]">{item.timestamp}</span>
                    <span className={`text-[#475569] transition-transform ${expanded === item.id ? "rotate-180" : ""}`}>▾</span>
                  </div>
                </div>

                {/* Expanded */}
                {expanded === item.id && (
                  <div className="border-t border-[#1e2d40] p-5 space-y-4">
                    <div>
                      <div className="text-xs font-semibold text-[#0ea5e9] uppercase tracking-wider mb-2">⚡ AI Insight</div>
                      <p className="text-sm text-[#cbd5e1] leading-relaxed">{item.answer}</p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-2">Generated SQL</div>
                      <pre className="bg-[#080c14] border border-[#1e2d40] rounded-xl p-4 text-xs text-[#7dd3fc] overflow-x-auto font-mono">
                        {item.sql}
                      </pre>
                    </div>
                    <div className="flex gap-3">
                      <Link
                        href="/dashboard"
                        className="text-xs border border-[#1e2d40] hover:border-[#0ea5e9] text-[#64748b] hover:text-[#0ea5e9] px-4 py-2 rounded-lg transition-all"
                      >
                        Run again →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}