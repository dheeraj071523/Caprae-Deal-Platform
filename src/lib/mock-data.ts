// src/lib/mock-data.ts
import { BuyerProfile } from "@/types"

export const MOCK_BUYERS: BuyerProfile[] = [
  {
    id: 'buyer-1',
    name: 'Anya Sharma',
    avatarUrl: '/avatars/01.png', // We will use placeholder avatars
    location: 'Mumbai, India',
    industriesOfInterest: ['SaaS', 'FinTech', 'Healthcare IT'],
    investmentCapacity: { min: 5_000_000, max: 20_000_000 },
    bio: 'Experienced operator with 15+ years in scaling B2B SaaS companies. Looking for businesses with strong recurring revenue and high growth potential.',
    professionalBackground: ['Ex-VP at TechCorp', 'MBA from IIM Ahmedabad'],
  },
  {
    id: 'buyer-2',
    name: 'Rohan Mehta',
    avatarUrl: '/avatars/02.png',
    location: 'Bengaluru, India',
    industriesOfInterest: ['E-commerce', 'D2C Brands', 'Logistics'],
    investmentCapacity: { min: 2_000_000, max: 10_000_000 },
    bio: 'Serial entrepreneur who successfully exited a D2C startup. Passionate about helping founder-led brands scale their operations and reach new markets.',
    professionalBackground: ['Founder of UrbanGoods (Acquired)', 'Forbes 30 Under 30'],
  },
  {
    id: 'buyer-3',
    name: 'Priya Desai',
    avatarUrl: '/avatars/03.png',
    location: 'Delhi, India',
    industriesOfInterest: ['EdTech', 'Renewable Energy', 'AgriTech'],
    investmentCapacity: { min: 10_000_000, max: 50_000_000 },
    bio: 'Former investment banker focused on impact investing. Seeking profitable businesses that are making a positive social or environmental contribution.',
    professionalBackground: ['Impact Investor at GreenFuture Capital', 'CFA Charterholder'],
  },
];