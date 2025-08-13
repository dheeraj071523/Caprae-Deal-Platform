// src/components/features/discover/BuyerProfileCard.tsx
import { BuyerProfile } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DollarSign, MapPin, Briefcase, Sparkles } from "lucide-react";

// Helper to format currency
const formatCurrency = (value: number) => `$${(value / 1_000_000).toFixed(1)}M`;

export function BuyerProfileCard({ profile }: { profile: BuyerProfile }) {
  return (
    <Card className="w-full max-w-xl mx-auto border-2 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950">
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-20 w-20 border-2">
          <AvatarImage src={profile.avatarUrl} alt={profile.name} />
          <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-3xl text-slate-900 dark:text-slate-100">{profile.name}</CardTitle>
            <Sparkles className="h-5 w-5 text-amber-500" />
          </div>
          <div className="flex items-center gap-2 text-slate-500 mt-1">
            <MapPin className="h-4 w-4" />
            <span>{profile.location}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><DollarSign className="h-5 w-5 text-green-600"/> Investment Capacity</h3>
          <p className="text-2xl font-light text-slate-800 dark:text-slate-100">
            {formatCurrency(profile.investmentCapacity.min)} - {formatCurrency(profile.investmentCapacity.max)}
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><Briefcase className="h-5 w-5 text-blue-600"/> Industries of Interest</h3>
          <div className="flex flex-wrap gap-2">
            {profile.industriesOfInterest.map((industry) => (
              <Badge key={industry} variant="secondary" className="dark:bg-slate-800 dark:text-slate-200">{industry}</Badge>
            ))}
          </div>
        </div>
         <p className="text-slate-700 dark:text-slate-300 leading-relaxed border-t pt-4 border-slate-200 dark:border-slate-800">{profile.bio}</p>
         <div className="flex flex-wrap gap-2 border-t pt-4 border-slate-200 dark:border-slate-800">
           {profile.professionalBackground?.map((b) => (
             <Badge key={b} variant="outline" className="dark:border-slate-700 dark:text-slate-300">{b}</Badge>
           ))}
         </div>
      </CardContent>
    </Card>
  );
}