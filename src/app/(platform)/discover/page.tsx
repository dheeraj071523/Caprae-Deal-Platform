// src/app/(platform)/discover/page.tsx
import { DecisionDeck } from "@/components/features/discover/DecisionDeck";

export default function DiscoverPage() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800">Discover Potential Buyers</h1>
        <p className="text-slate-600 mt-2">Review and engage with buyers interested in your business.</p>
      </div>
      <DecisionDeck />
    </div>
  );
}