// src/app/(auth)/sign-up/page.tsx
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-slate-50 dark:from-slate-950 dark:to-slate-900 p-4">
      <OnboardingWizard />
    </div>
  );
}