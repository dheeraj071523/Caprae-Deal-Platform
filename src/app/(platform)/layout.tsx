// src/app/(platform)/layout.tsx
import { Sidebar } from "@/components/shared/Sidebar";
import { MobileNav } from "@/components/shared/MobileNav";
import Link from "next/link";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      <MobileNav />
      <Sidebar />
      <main className="flex-1 p-4 md:p-8" style={{ color: 'var(--text)' }}>
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm" style={{ color: 'var(--muted)' }}>Caprae Deal Platform</div>
          <div className="flex gap-4 text-sm">
            <Link className="hover:underline" href="/profile" style={{ color: 'var(--muted)' }}>Profile</Link>
            <Link className="hover:underline" href="/settings" style={{ color: 'var(--muted)' }}>Settings</Link>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}