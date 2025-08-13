// src/components/features/onboarding/steps/WelcomeStep.tsx
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useOnboardingStore } from "@/store/onboarding-store";

type Props = {
  onNext: (role: 'buyer' | 'seller') => void;
};

export function WelcomeStep({ onNext }: Props) {
  const [role, setRole] = useState<'buyer' | 'seller'>();
  const [fullName, setFullName] = useState("");
  const [nameHints, setNameHints] = useState<{ age?: number; gender?: string; country?: string } | null>(null);
  const updateFormData = useOnboardingStore((s) => s.updateFormData);
  const setRoleInStore = useOnboardingStore((s) => s.setRole);

  useEffect(() => {
    if (!fullName || fullName.length < 2) return;
    const controller = new AbortController();
    const [first] = fullName.trim().split(/\s+/);
    async function fetchHints() {
      try {
        const [agify, genderize, nationalize] = await Promise.all([
          fetch(`https://api.agify.io?name=${encodeURIComponent(first)}`, { signal: controller.signal }).then(r => r.json()).catch(() => ({})),
          fetch(`https://api.genderize.io?name=${encodeURIComponent(first)}`, { signal: controller.signal }).then(r => r.json()).catch(() => ({})),
          fetch(`https://api.nationalize.io?name=${encodeURIComponent(first)}`, { signal: controller.signal }).then(r => r.json()).catch(() => ({})),
        ]);
        setNameHints({
          age: agify?.age,
          gender: genderize?.gender,
          country: nationalize?.country?.[0]?.country_id,
        });
      } catch {}
    }
    fetchHints();
    return () => controller.abort();
  }, [fullName]);

  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <h2 className="text-3xl font-bold">Welcome to Caprae</h2>
      <p className="text-slate-600">To get started, please tell us who you are.</p>
      <div className="w-full max-w-md space-y-3">
        <Input placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        {nameHints && (
          <p className="text-xs text-slate-500">Name check: {nameHints.gender ? `${nameHints.gender}` : '—'} {nameHints.age ? `• ~${nameHints.age}` : ''} {nameHints.country ? `• ${nameHints.country}` : ''}</p>
        )}
      </div>
      <RadioGroup onValueChange={(value) => setRole(value as 'buyer' | 'seller')} className="flex gap-8">
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="buyer" id="buyer" />
          <Label htmlFor="buyer" className="text-lg">I'm a Buyer</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="seller" id="seller" />
          <Label htmlFor="seller" className="text-lg">I'm a Seller</Label>
        </div>
      </RadioGroup>
      <Button
        onClick={(e) => {
          e.preventDefault();
          if (role) setRoleInStore(role);
          updateFormData({ fullName, nameHints });
          onNext(role!);
        }}
        disabled={!role || !fullName}
      >Continue</Button>
    </div>
  );
}