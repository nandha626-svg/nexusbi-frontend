"use client";
import { useState } from "react";
import Link from "next/link";

interface UploadedFile {
  name: string;
  rows: number;
  columns: string[];
  status: "ready" | "processing" | "done";
}

export default function UploadPage() {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [error, setError] = useState("");

  const handleFile = async (file: File) => {
    if (!file.name.endsWith(".csv")) {
      setError("Only CSV files are supported right now.");
      return;
    }
    setError("");
    setUploading(true);

    // Read CSV to preview columns and row count
    const text = await file.text();
    const lines = text.trim().split("\n");
    const columns = lines[0].split(",").map(c => c.trim().replace(/"/g, ""));
    const rows = lines.length - 1;

    // Simulate upload delay
    await new Promise(r => setTimeout(r, 1500));

    setUploadedFile({
      name: file.name,
      rows,
      columns,
      status: "ready"
    });
    setUploading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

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
                  item === "Upload"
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
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Data Sources</h1>
          <p className="text-[#64748b]">Upload your own CSV and NexusBI will automatically learn your schema and start answering questions instantly.</p>
        </div>

        {/* Upload area */}
        {!uploadedFile ? (
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-16 text-center transition-all cursor-pointer ${
              dragging
                ? "border-[#0ea5e9] bg-[#0ea5e9]/5"
                : "border-[#1e2d40] hover:border-[#0ea5e9]/50 bg-[#0d1117]"
            }`}
            onClick={() => document.getElementById("fileInput")?.click()}
          >
            <input
              id="fileInput"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleInput}
            />

            {uploading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-2 border-[#0ea5e9] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-[#64748b]">Reading your data...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-[#0ea5e9]/10 rounded-2xl flex items-center justify-center text-3xl">📁</div>
                <div>
                  <p className="text-lg font-medium mb-1">Drop your CSV file here</p>
                  <p className="text-[#64748b] text-sm">or click to browse · CSV files only</p>
                </div>
                <div className="flex gap-3 mt-2">
                  {["Sales data", "Customer records", "Financial reports", "Any CSV"].map(t => (
                    <span key={t} className="text-xs bg-[#0d1117] border border-[#1e2d40] px-3 py-1 rounded-full text-[#64748b]">{t}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (

          /* File preview card */
          <div className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl overflow-hidden">

            {/* File header */}
            <div className="flex items-center justify-between p-6 border-b border-[#1e2d40]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#10b981]/10 rounded-xl flex items-center justify-center text-2xl">✅</div>
                <div>
                  <div className="font-semibold">{uploadedFile.name}</div>
                  <div className="text-sm text-[#64748b]">{uploadedFile.rows.toLocaleString()} rows · {uploadedFile.columns.length} columns detected</div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setUploadedFile(null)}
                  className="text-sm border border-[#1e2d40] hover:border-[#ef4444] text-[#64748b] hover:text-[#ef4444] px-4 py-2 rounded-xl transition-all"
                >
                  Remove
                </button>
                <Link
                  href="/dashboard"
                  className="text-sm bg-gradient-to-r from-[#0ea5e9] to-[#6366f1] text-white px-4 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  Analyze now →
                </Link>
              </div>
            </div>

            {/* Columns preview */}
            <div className="p-6">
              <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-4">Detected Columns</div>
              <div className="flex flex-wrap gap-2">
                {uploadedFile.columns.map(col => (
                  <span
                    key={col}
                    className="text-xs bg-[#0a0e1a] border border-[#1e2d40] text-[#94a3b8] px-3 py-1.5 rounded-lg font-mono"
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>

            {/* Info box */}
            <div className="mx-6 mb-6 bg-[#0ea5e9]/5 border border-[#0ea5e9]/20 rounded-xl p-4 text-sm text-[#64748b]">
              <span className="text-[#0ea5e9] font-medium">✓ Schema learned.</span> NexusBI has read your column names and types. Click "Analyze now" to start asking questions about this data.
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Supported formats */}
        <div className="mt-12">
          <div className="text-xs font-semibold text-[#475569] uppercase tracking-wider mb-4">Supported Sources</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "📊", name: "CSV Files", desc: "Any comma-separated file", status: "Live" },
              { icon: "🗄️", name: "PostgreSQL", desc: "Connect via connection string", status: "Coming soon" },
              { icon: "❄️", name: "Snowflake", desc: "Enterprise data warehouse", status: "Coming soon" },
              { icon: "☁️", name: "AWS S3", desc: "Files stored in S3 buckets", status: "Coming soon" },
            ].map(s => (
              <div key={s.name} className="bg-[#0d1117] border border-[#1e2d40] rounded-xl p-4">
                <div className="text-2xl mb-3">{s.icon}</div>
                <div className="font-medium text-sm mb-1">{s.name}</div>
                <div className="text-xs text-[#475569] mb-2">{s.desc}</div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  s.status === "Live"
                    ? "bg-[#10b981]/10 text-[#10b981]"
                    : "bg-[#1e2d40] text-[#475569]"
                }`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}