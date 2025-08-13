// src/components/features/onboarding/steps/BuyerInfoStep.tsx
"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { useOnboardingStore } from "@/store/onboarding-store";

export function BuyerInfoStep({ onNext }: { onNext: () => void }) {
  const updateFormData = useOnboardingStore((s) => s.updateFormData);
  const existing = useOnboardingStore((s) => s.formData);
  const [industries, setIndustries] = useState<string>(existing.industries || "SaaS, Healthcare IT");
  const [ticketMin, setTicketMin] = useState<string>(existing.ticketMin || "5000000");
  const [ticketMax, setTicketMax] = useState<string>(existing.ticketMax || "20000000");
  const [geo, setGeo] = useState<string>(existing.geo || "India, SEA");

  useEffect(() => {
    updateFormData({ industries, ticketMin, ticketMax, geo });
  }, [industries, ticketMin, ticketMax, geo, updateFormData]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Buyer Preferences</h2>
        <p className="text-slate-600">Set your acquisition criteria so sellers can reach out confidently.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div>
          <Label>Industries of interest</Label>
          <Input value={industries} onChange={(e) => setIndustries(e.target.value)} placeholder="e.g., SaaS, FinTech" />
        </div>
        <div>
          <Label>Geographies</Label>
          <Input value={geo} onChange={(e) => setGeo(e.target.value)} placeholder="e.g., India, SEA" />
        </div>
        <div>
          <Label>Ticket size min (USD)</Label>
          <Input type="number" value={ticketMin} onChange={(e) => setTicketMin(e.target.value)} />
        </div>
        <div>
          <Label>Ticket size max (USD)</Label>
          <Input type="number" value={ticketMax} onChange={(e) => setTicketMax(e.target.value)} />
        </div>
      </div>

      <div className="text-center">
        <Button onClick={(e) => { e.preventDefault(); onNext(); }}>Next</Button>
      </div>
    </div>
  );
}