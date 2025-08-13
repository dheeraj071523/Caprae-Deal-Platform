// src/app/(platform)/matches/page.tsx
'use client';

import { useMatchStore } from '@/store/match-store';
import { MOCK_BUYERS } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function MatchesPage() {
  const { matchedIds } = useMatchStore();
  const matchedProfiles = MOCK_BUYERS.filter(buyer => matchedIds.includes(buyer.id));

  if (matchedProfiles.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">My Matches</h1>
        <p className="text-slate-600 mt-2">You haven't matched with any buyers yet.</p>
        <Link href="/discover">
          <Button className="mt-4">Start Discovering</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-8">My Matches</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matchedProfiles.map(profile => (
          <Card key={profile.id}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar>
                <AvatarImage src={profile.avatarUrl} />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{profile.name}</CardTitle>
                <CardDescription>{profile.location}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4 line-clamp-2">{profile.bio}</p>
              <Link href={`/deal-room/${profile.id}`}>
                <Button className="w-full">Enter Deal Room</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}