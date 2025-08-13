// src/components/features/onboarding/steps/FinalStep.tsx
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export function FinalStep() {
    return (
        <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-3xl font-bold text-green-600">You're All Set!</h2>
            </div>
            <p className="my-4">Thank you for completing the questionnaire. Your profile is ready.</p>
            <Link href="/discover">
                <Button>Go to Discover</Button>
            </Link>
        </div>
    )
}