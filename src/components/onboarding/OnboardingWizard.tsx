// src/components/features/onboarding/OnboardingWizard.tsx
'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { WelcomeStep } from './steps/WelcomeStep';
import { BuyerInfoStep } from './steps/BuyerInfoStep';
import { SellerInfoStep } from './steps/SellerInfoStep';
import { FinalStep } from './steps/FinalStep';
import { useOnboardingStore } from '@/store/onboarding-store';

const steps = [
  { id: 'welcome', component: WelcomeStep },
  { id: 'buyer-info', component: BuyerInfoStep },
  { id: 'seller-info', component: SellerInfoStep },
  { id: 'final', component: FinalStep },
];

export function OnboardingWizard() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const userRole = useOnboardingStore((s) => s.role);
  const setRole = useOnboardingStore((s) => s.setRole);

  const handleNext = (maybe?: unknown) => {
    if (maybe === 'buyer' || maybe === 'seller') setRole(maybe);
    setCurrentStepIndex((prev) => prev + 1);
  };

  const getFilteredSteps = () => {
    if (!userRole) return [steps[0]];
    const relevantSteps = steps.filter(step => {
        if (userRole === 'buyer') return step.id !== 'seller-info';
        if (userRole === 'seller') return step.id !== 'buyer-info';
        return true;
    });
    return relevantSteps;
  }

  const filteredSteps = getFilteredSteps();
  const CurrentStepComponent = filteredSteps[currentStepIndex]?.component;
  const progress = ((currentStepIndex + 1) / filteredSteps.length) * 100;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl">
      <CardHeader>
        <Progress value={progress} className="w-full" />
      </CardHeader>
      <CardContent className="overflow-hidden relative h-96">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute w-full p-6"
          >
            {CurrentStepComponent && <CurrentStepComponent onNext={handleNext} />}
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}