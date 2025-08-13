// src/components/features/onboarding/steps/SellerInfoStep.tsx
"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useOnboardingStore } from "@/store/onboarding-store";

export function SellerInfoStep({ onNext }: { onNext: () => void }) {
  const updateFormData = useOnboardingStore((s) => s.updateFormData);
  const existing = useOnboardingStore((s) => s.formData);
  const [companyName, setCompanyName] = useState<string>(existing.companyName || "");
  const [industry, setIndustry] = useState<string>(existing.industry || "SaaS");
  const [revenue, setRevenue] = useState<string>(existing.revenue || "2500000");
  const [ebitda, setEbitda] = useState<string>(existing.ebitda || "500000");

  useEffect(() => {
    updateFormData({ companyName, industry, revenue, ebitda });
  }, [companyName, industry, revenue, ebitda, updateFormData]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Seller Details</h2>
        <p className="text-slate-600">Share a quick snapshot so buyers can qualify faster.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div>
          <Label>Company name</Label>
          <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="e.g., BrightSoft" />
        </div>
        <div>
          <Label>Industry</Label>
          <Input value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g., SaaS" />
        </div>
        <div>
          <Label>Annual revenue (USD)</Label>
          <Input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} />
        </div>
        <div>
          <Label>EBITDA (USD)</Label>
          <Input type="number" value={ebitda} onChange={(e) => setEbitda(e.target.value)} />
        </div>
      </div>
      <div className="text-center">
        <Button onClick={(e) => { e.preventDefault(); onNext(); }} disabled={!companyName}>Next</Button>
      </div>
    </div>
  )
}