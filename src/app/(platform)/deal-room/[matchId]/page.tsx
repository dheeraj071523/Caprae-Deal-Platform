// src/app/(platform)/deal-room/[matchId]/page.tsx
'use client';

import { MOCK_BUYERS } from "@/lib/mock-data";
import { BuyerProfileCard } from "@/components/features/discover/BuyerProfileCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, FileText, UploadCloud, Shield } from "lucide-react";
import { use, useState } from "react";
import { Button } from "@/components/ui/button";

// Mock AI function from our previous plan
const analyzeDocument = (docName: string): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`AI Summary for ${docName}: Q2 statements show 15% YoY revenue growth with healthy profit margins. Key risks include customer concentration.`);
    }, 2000);
  });
};

const dealSteps = [
    { name: 'Initial Engagement', status: 'complete' },
    { name: 'Sign Non-Disclosure Agreement (NDA)', status: 'current' },
    { name: 'Due Diligence Document Exchange', status: 'upcoming' },
    { name: 'Final Offer', status: 'upcoming' },
    { name: 'Closing', status: 'upcoming' },
];

export default function DealRoomPage({ params }: { params: Promise<{ matchId: string }> }) {
  const [docSummary, setDocSummary] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const unwrappedParams = use(params);
  const profile = MOCK_BUYERS.find(b => b.id === unwrappedParams.matchId);;

  if (!profile) {
    return <div>Buyer not found.</div>;
  }
  
  const handleFileUpload = async () => {
      setIsAnalyzing(true);
      const summary = await analyzeDocument("Q2_Financials.pdf");
      setDocSummary(summary);
      setIsAnalyzing(false);
  }

  return (
    <div className="space-y-8">
      {/* Part 1: Expanded Buyer Profile */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Buyer Profile</h2>
        <BuyerProfileCard profile={profile} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Part 2: Deal Timeline */}
        <Card className="lg:col-span-1 bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle>Acquisition Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {dealSteps.map(step => (
                <li key={step.name} className="flex items-center gap-4">
                  {step.status === 'complete' && <CheckCircle className="h-6 w-6 text-green-500" />}
                  {step.status === 'current' && <Clock className="h-6 w-6 text-blue-500 animate-pulse" />}
                  {step.status === 'upcoming' && <div className="h-6 w-6 rounded-full border-2 border-slate-300" />}
                  <span className={`font-medium ${step.status === 'complete' ? 'text-slate-500 line-through' : 'text-slate-800'}`}>{step.name}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Part 3: AI Document Analyzer */}
        <Card className="lg:col-span-2 bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle>Secure Document Center & AI Analyzer</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="flex items-center justify-center gap-2 text-slate-500 mb-2">
              <Shield className="h-4 w-4" />
              <span className="text-xs">Data is stored locally for this demo; no server upload.</span>
            </div>
            <UploadCloud className="mx-auto h-16 w-16 text-slate-400 mb-4" />
            <p className="mb-4 text-slate-600">Upload financial documents for secure review and AI-powered summarization.</p>
            <Button onClick={handleFileUpload} disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Upload Document (Demo)"}
            </Button>
            
            {docSummary && (
                <div className="text-left mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-bold flex items-center gap-2"><FileText className="h-5 w-5"/> AI Summary</h4>
                    <p className="text-sm text-green-800 mt-2">{docSummary}</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}