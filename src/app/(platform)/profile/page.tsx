// src/app/(platform)/profile/page.tsx
"use client";
import { useOnboardingStore } from "@/store/onboarding-store";

export default function ProfilePage() {
  const role = useOnboardingStore((s) => s.role);
  const form = useOnboardingStore((s) => s.formData);
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-2">My Profile</h1>
      <p className="text-slate-600 mb-6">Basic info saved locally (demo only).</p>
      <div className="rounded-lg border bg-white p-6">
        <div className="text-sm text-slate-500">Role</div>
        <div className="mb-4 font-medium">{role ?? '—'}</div>
        <div className="text-sm text-slate-500">Name</div>
        <div className="mb-4 font-medium">{form.fullName ?? '—'}</div>
        <div className="text-sm text-slate-500">Buyer prefs</div>
        <pre className="text-xs bg-slate-50 border rounded p-3 overflow-auto">{JSON.stringify({ industries: form.industries, geo: form.geo, ticketMin: form.ticketMin, ticketMax: form.ticketMax }, null, 2)}</pre>
      </div>
    </div>
  );
}

