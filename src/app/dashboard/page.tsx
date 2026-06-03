"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const FASTAPI_URL = "https://nexusbi-backend.onrender.com";

const COLORS = ["#0ea5e9", "#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

interface Message {
  id: number;
  type: "user" | "ai";
  question?: string;
  answer?: string;
  sql?: string;
  data?: Record<string, unknown>[];
  error?: string;
  timestamp: string;
}

interface Stats {
  total_orders: number;
  total_revenue: number;
  total_profit: number;
  top_category: string;
}

export default function Dashboard() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeTab, setActiveTab] = useState<Record<number, string>>({});

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${FASTAPI_URL}/stats`);
      setStats(res.data);
    } catch {
      console.log("Backend not connected");
    }
  };

  const handleAsk = async (q?: string) => {
    const query = q || question;
    if (!query.trim()) return;
    setQuestion("");
    setLoading(true);

    const userMsg: Message = {
      id: Date.now(),
      type: "user",
      question: query,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post(`${FASTAPI_URL}/ask`, { question: query });
      const aiMsg: Message = {
        id: Date.now() + 1,
        type: "ai",
        answer: res.data.answer,
        sql: res.data.sql,
        data: res.data.rows,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiMsg]);
      setActiveTab(prev => ({ ...prev, [aiMsg.id]: "chart" }));
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      const errMsg: Message = {
        id: Date.now() + 1,
        type: "ai",
        error: `Backend error: ${errorMessage}`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errMsg]);
    }
    setLoading(false);
  };

  const renderChart = (data: Record<string, unknown>[]) => {
    if (!data || data.length === 0) return null;
    const keys = Object.keys(data[0]);
    const numericKey = keys.find(k => typeof data[0][k] === "number");
    const textKey = keys.find(k => typeof data[0][k] === "string");
    if (!numericKey) return null;

    return (
      <div className="space-y-4">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2d40" />
            <XAxis dataKey={textKey} tick={{ fill: "#64748b", fontSize: 11 }} angle={-20} textAnchor="end" />
            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1e2d40", borderRadius: 8, color: "#f1f5f9" }} />
            <Bar dataKey={numericKey} radius={[4, 4, 0, 0]}>
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {data.length > 1 && (
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data} dataKey={numericKey} nameKey={textKey} cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid #1e2d40", borderRadius: 8, color: "#f1f5f9" }} />
              <Legend wrapperStyle={{ color: "#64748b", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    );
  };

  const examples = [
    "Top 5 products by revenue",
    "Profit by region",
    "Sales by category",
    "Most profitable segment",
    "Revenue by state"
  ];

  return (
    <main className="min-h-screen bg-[#0a0e1a] text-white flex flex-col">

      {/* Navbar */}
      <nav className="border-b border-[#1e2d40] px-6 py-3 flex justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold">⚡ Nexus<span className="text-[#0ea5e9]">BI</span></Link>
          <div className="hidden md:flex gap-1">
            {["Dashboard", "Upload", "History"].map(item => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  item === "Dashboard"
                    ? "bg-[#0ea5e9]/10 text-[#0ea5e9]"
                    : "text-[#64748b] hover:text-white"
                }`}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {stats && (
            <div className="hidden md:flex items-center gap-2 text-xs text-[#10b981]">
              <span className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></span>
              {stats.total_orders.toLocaleString()} orders live
            </div>
          )}
          <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-bold">N</div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <aside className="w-64 border-r border-[#1e2d40] bg-[#0d1117] flex flex-col flex-shrink-0 overflow-y-auto">
          <div className="p-4">

            {/* KPI Cards */}
            <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-3">Live Metrics</div>
            {stats ? (
              <div className="space-y-2 mb-6">
                {[
                  { label: "Total Orders", value: stats.total_orders.toLocaleString() },
                  { label: "Revenue", value: `$${(stats.total_revenue / 1e6).toFixed(2)}M` },
                  { label: "Profit", value: `$${(stats.total_profit / 1e6).toFixed(2)}M` },
                  { label: "Top Category", value: stats.top_category },
                ].map(m => (
                  <div key={m.label} className="bg-[#0a0e1a] border border-[#1e2d40] rounded-xl p-3">
                    <div className="text-xs text-[#475569] mb-1">{m.label}</div>
                    <div className="font-bold text-[#f1f5f9]">{m.value}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-[#475569] mb-6 bg-[#0a0e1a] border border-[#1e2d40] rounded-xl p-3">
                Start FastAPI backend to see live metrics
              </div>
            )}

            {/* Quick queries */}
            <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-3">Quick Queries</div>
            <div className="space-y-1">
              {examples.map(ex => (
                <button
                  key={ex}
                  onClick={() => handleAsk(ex)}
                  className="w-full text-left text-xs text-[#64748b] hover:text-white hover:bg-[#0ea5e9]/10 px-3 py-2 rounded-lg transition-all"
                >
                  ⚡ {ex}
                </button>
              ))}
            </div>

            {/* Chat history */}
            {messages.filter(m => m.type === "user").length > 0 && (
              <>
                <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-3 mt-6">This Session</div>
                <div className="space-y-1">
                  {messages.filter(m => m.type === "user").slice(-5).map(m => (
                    <div key={m.id} className="text-xs text-[#475569] px-3 py-2 bg-[#0a0e1a] rounded-lg truncate">
                      {m.question}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </aside>

        {/* Main chat area */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="text-5xl mb-4">⚡</div>
                <h2 className="text-2xl font-bold mb-2">Ask anything about your data</h2>
                <p className="text-[#64748b] mb-8 max-w-md">Type a question below or click a quick query from the sidebar to get started.</p>
                <div className="grid grid-cols-2 gap-3 max-w-lg">
                  {examples.map(ex => (
                    <button
                      key={ex}
                      onClick={() => handleAsk(ex)}
                      className="text-sm border border-[#1e2d40] hover:border-[#0ea5e9] text-[#64748b] hover:text-white px-4 py-3 rounded-xl transition-all text-left"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map(msg => (
              <div key={msg.id}>
                {msg.type === "user" ? (
                  <div className="flex justify-end">
                    <div className="bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] text-white px-5 py-3 rounded-2xl rounded-tr-sm max-w-lg text-sm font-medium">
                      {msg.question}
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-1">AI</div>
                    <div className="flex-1 max-w-3xl">
                      {msg.error ? (
                        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 text-sm text-red-400">
                          {msg.error}
                        </div>
                      ) : (
                        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl rounded-tl-sm overflow-hidden">

                          {/* Answer */}
                          <div className="p-5 border-b border-[#1e2d40]">
                            <div className="text-xs text-[#0ea5e9] font-semibold uppercase tracking-wider mb-2">⚡ AI Insight</div>
                            <p className="text-sm text-[#cbd5e1] leading-relaxed">
                              {msg.answer?.replace(/^#.*\n\n/, "").replace(/\*\*/g, "")}
                            </p>
                          </div>

                          {/* Tabs */}
                          {msg.data && msg.data.length > 0 && (
                            <div>
                              <div className="flex border-b border-[#1e2d40]">
                                {["chart", "table", "sql"].map(tab => (
                                  <button
                                    key={tab}
                                    onClick={() => setActiveTab(prev => ({ ...prev, [msg.id]: tab }))}
                                    className={`px-5 py-3 text-xs font-medium capitalize transition-colors ${
                                      (activeTab[msg.id] || "chart") === tab
                                        ? "text-[#0ea5e9] border-b-2 border-[#0ea5e9]"
                                        : "text-[#475569] hover:text-white"
                                    }`}
                                  >
                                    {tab === "chart" ? "📊 Chart" : tab === "table" ? "📋 Data" : "🔍 SQL"}
                                  </button>
                                ))}
                              </div>

                              <div className="p-5">
                                {(activeTab[msg.id] || "chart") === "chart" && renderChart(msg.data)}

                                {activeTab[msg.id] === "table" && (
                                  <div className="overflow-x-auto">
                                    <table className="w-full text-xs">
                                      <thead>
                                        <tr className="border-b border-[#1e2d40]">
                                          {Object.keys(msg.data[0]).map(k => (
                                            <th key={k} className="text-left py-2 px-3 text-[#475569] uppercase tracking-wider font-medium">{k}</th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {msg.data.map((row, i) => (
                                          <tr key={i} className="border-b border-[#1e2d40]/50 hover:bg-[#0ea5e9]/5">
                                            {Object.values(row).map((v, j) => (
                                              <td key={j} className="py-2 px-3 text-[#94a3b8]">
                                                {typeof v === "number" ? v.toLocaleString() : String(v)}
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}

                                {activeTab[msg.id] === "sql" && (
                                  <div>
                                    <pre className="bg-[#080c14] border border-[#1e2d40] rounded-xl p-4 text-xs text-[#7dd3fc] overflow-x-auto font-mono leading-relaxed">
                                      {msg.sql}
                                    </pre>
                                    <div className="flex gap-4 mt-3 text-xs text-[#475569]">
                                      <span>Rows: <span className="text-[#0ea5e9]">{msg.data.length}</span></span>
                                      <span>Columns: <span className="text-[#0ea5e9]">{Object.keys(msg.data[0]).length}</span></span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="text-xs text-[#475569] mt-1 ml-1">{msg.timestamp}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">AI</div>
                <div className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl rounded-tl-sm px-5 py-4">
                  <div className="flex gap-1 items-center">
                    <span className="text-xs text-[#0ea5e9]">Agents processing</span>
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 bg-[#0ea5e9] rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}></div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-[#1e2d40] p-4 flex-shrink-0">
            <div className="flex gap-3 max-w-4xl mx-auto">
              <input
                type="text"
                value={question}
                onChange={e => setQuestion(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAsk()}
                placeholder="Ask anything about your business data..."
                className="flex-1 bg-[#0d1117] border border-[#1e2d40] focus:border-[#0ea5e9] rounded-xl px-5 py-3 text-sm text-white placeholder-[#475569] outline-none transition-colors"
              />
              <button
                onClick={() => handleAsk()}
                disabled={loading || !question.trim()}
                className="bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] hover:opacity-90 disabled:opacity-40 text-white px-6 py-3 rounded-xl font-medium text-sm transition-all"
              >
                {loading ? "..." : "Ask →"}
              </button>
            </div>
            <p className="text-center text-xs text-[#475569] mt-2">Press Enter to send · Powered by Claude + LangGraph</p>
          </div>
        </div>
      </div>
    </main>
  );
}