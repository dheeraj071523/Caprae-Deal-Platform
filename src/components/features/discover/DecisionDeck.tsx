// src/components/features/discover/DecisionDeck.tsx
'use client';

import { useState } from 'react';
import { MOCK_BUYERS } from '@/lib/mock-data';
import { AnimatePresence, motion } from 'framer-motion';
import { BuyerProfileCard } from './BuyerProfileCard';
import { Button } from '@/components/ui/button';
import { X, Check, Info } from 'lucide-react';
import { useMatchStore } from '@/store/match-store'; // Import the store


export function DecisionDeck() {
  const [profiles, setProfiles] = useState(MOCK_BUYERS);
  const addMatch = useMatchStore((state) => state.addMatch); // Get the addMatch function


  const handleDecision = (decision: 'pass' | 'engage') => {
     const currentProfileId = profiles[0]?.id;
    if (!currentProfileId) return;

    if (decision === 'engage') {
      addMatch(currentProfileId); // Add the ID to our store
    }
    // Remove the top profile from the deck
    setProfiles((prevProfiles) => prevProfiles.slice(1));
  };

  const currentProfile = profiles[0];

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative h-[550px] w-full max-w-xl flex items-center justify-center">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <Info className="h-3 w-3" /> Swipe-style deck: sellers initiate. Engage to open a deal room.
        </div>
        <AnimatePresence>
          {currentProfile ? (
            <motion.div
              key={currentProfile.id}
              className="absolute"
              initial={{ y: 20, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ x: 300, opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <BuyerProfileCard profile={currentProfile} />
            </motion.div>
          ) : (
            <p className="text-slate-500">No more profiles to review.</p>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-6">
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-28 h-28 flex-col gap-2"
          style={{
            borderColor: 'color-mix(in oklab, tomato, transparent 50%)',
            color: 'color-mix(in oklab, tomato, var(--text) 20%)',
            backgroundColor: 'transparent',
          }}
          onClick={() => handleDecision("pass")}
          disabled={!currentProfile}
        >
          <X className="h-8 w-8" />
          <span className="font-bold">Pass</span>
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-28 h-28 flex-col gap-2"
          style={{
            borderColor: 'color-mix(in oklab, #22c55e, transparent 40%)',
            color: 'color-mix(in oklab, #22c55e, var(--text) 20%)',
            backgroundColor: 'transparent',
          }}
          onClick={() => handleDecision("engage")}
          disabled={!currentProfile}
        >
          <Check className="h-8 w-8" />
          <span className="font-bold">Engage</span>
        </Button>
      </div>
    </div>
  );
}