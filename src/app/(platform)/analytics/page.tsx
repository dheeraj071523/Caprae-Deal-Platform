// src/app/(platform)/analytics/page.tsx
export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Analytics</h1>
      <p className="text-slate-600 mb-6">High-level insights for your pipeline. (Stub)</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-lg border p-6 bg-white">
          <div className="text-slate-500 text-sm">Active Matches</div>
          <div className="text-3xl font-bold">3</div>
        </div>
        <div className="rounded-lg border p-6 bg-white">
          <div className="text-slate-500 text-sm">Avg. Time to NDA</div>
          <div className="text-3xl font-bold">2.1 days</div>
        </div>
        <div className="rounded-lg border p-6 bg-white">
          <div className="text-slate-500 text-sm">Documents Reviewed</div>
          <div className="text-3xl font-bold">12</div>
        </div>
      </div>
    </div>
  );
}

