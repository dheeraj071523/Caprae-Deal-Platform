// src/app/(platform)/settings/page.tsx
"use client";
import { useOnboardingStore } from "@/store/onboarding-store";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const clear = () => {
    try {
      localStorage.removeItem('onboarding-storage');
      localStorage.removeItem('match-storage');
      window.location.reload();
    } catch {}
  };
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">Settings</h1>
      <p className="text-slate-600 mb-6">Manage your local demo data.</p>
      <div className="rounded-lg border bg-white p-6 space-y-4">
        <div>
          <div className="text-sm text-slate-500">Privacy</div>
          <div className="text-xs text-slate-500 mb-2">For this assignment, data is stored in your browser only.</div>
          <Button variant="outline" onClick={clear}>Clear local data</Button>
        </div>
      </div>
    </div>
  );
}

