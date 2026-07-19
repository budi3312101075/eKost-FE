import React from "react";

const LoadingMobile = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-900 flex justify-center items-center">
      <div className="relative w-full max-w-[420px] h-[100dvh] bg-base-200 flex flex-col overflow-hidden shadow-2xl border-x border-base-300">
        
        {/* Top Header Bar Skeleton */}
        <div className="flex items-center justify-between py-4 px-5 bg-base-100 border-b border-base-300">
          <div>
            <div className="h-3 w-28 bg-base-300 rounded animate-pulse mb-2.5"></div>
            <div className="h-6 w-36 bg-base-300 rounded animate-pulse"></div>
          </div>
          {/* Notification Bell Icon Skeleton */}
          <div className="w-10 h-10 rounded-full bg-base-300 animate-pulse shadow-sm"></div>
        </div>

        {/* Scrollable Content Body Skeleton */}
        <main className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
          
          {/* 1. Kost / Kamar Card Skeleton (Simulates the primary color gradient card) */}
          <div className="rounded-2xl bg-gradient-to-br from-primary/25 to-primary/10 p-5 space-y-4 animate-pulse border border-primary/20 shadow-md">
            <div className="h-3 w-16 bg-primary/20 rounded"></div>
            <div className="h-7 w-56 bg-primary/20 rounded"></div>
            <div className="flex items-center justify-between pt-2 border-t border-primary/10">
              <div className="h-6 w-24 bg-primary/30 rounded-full"></div>
              <div className="h-3.5 w-36 bg-primary/15 rounded"></div>
            </div>
          </div>

          {/* 2. Payment Status Card Skeleton */}
          <div className="rounded-2xl border border-base-300 bg-base-100 p-5 space-y-5 shadow-sm">
            <div className="flex items-center justify-between animate-pulse">
              <div className="space-y-2">
                <div className="h-3 w-40 bg-base-300 rounded"></div>
                <div className="h-5.5 w-28 bg-base-300 rounded"></div>
              </div>
              <div className="space-y-2 flex flex-col items-end">
                <div className="h-3 w-16 bg-base-300 rounded"></div>
                <div className="h-5.5 w-24 bg-base-300 rounded"></div>
              </div>
            </div>
            {/* Pay Button Skeleton */}
            <div className="h-10 w-full bg-base-200/80 rounded-xl animate-pulse border border-base-300/40"></div>
          </div>

          {/* 3. Quick Actions Grid Skeleton (3 columns) */}
          <div className="grid grid-cols-3 gap-3.5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-2xl bg-base-100 border border-base-300 p-4 flex flex-col items-center gap-3 shadow-sm"
              >
                <div className="w-11 h-11 rounded-full bg-base-200 animate-pulse flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-base-300/60 animate-ping"></div>
                </div>
                <div className="h-3 w-14 bg-base-200 rounded animate-pulse"></div>
              </div>
            ))}
          </div>

          {/* 4. Riwayat Pembayaran Section Skeleton */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="h-4.5 w-36 bg-base-300 rounded animate-pulse"></div>
              <div className="h-3.5 w-16 bg-base-300 rounded animate-pulse"></div>
            </div>
            
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="rounded-2xl bg-base-100 border border-base-300 p-4 flex items-center justify-between shadow-sm animate-pulse"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-base-200"></div>
                    <div className="space-y-2">
                      <div className="h-3.5 w-20 bg-base-200 rounded"></div>
                      <div className="h-2.5 w-24 bg-base-200 rounded"></div>
                    </div>
                  </div>
                  <div className="h-6 w-20 bg-base-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Bottom Navigation Bar Skeleton */}
        <div className="flex-none bg-base-100 border-t border-base-300 py-3.5 relative shadow-lg">
          <div className="flex items-stretch justify-around px-2 opacity-60">
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="w-5.5 h-5.5 bg-base-300 rounded-md animate-pulse"></div>
              <div className="w-10 h-2.5 bg-base-300 rounded animate-pulse"></div>
            </div>
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="w-5.5 h-5.5 bg-base-300 rounded-md animate-pulse"></div>
              <div className="w-10 h-2.5 bg-base-300 rounded animate-pulse"></div>
            </div>
            
            {/* Center Floating Action Button Spacer */}
            <div className="w-16 flex-none"></div>

            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="w-5.5 h-5.5 bg-base-300 rounded-md animate-pulse"></div>
              <div className="w-10 h-2.5 bg-base-300 rounded animate-pulse"></div>
            </div>
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <div className="w-5.5 h-5.5 bg-base-300 rounded-md animate-pulse"></div>
              <div className="w-10 h-2.5 bg-base-300 rounded animate-pulse"></div>
            </div>
          </div>

          {/* Floating Action Button (FAB) Skeleton */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-7 flex flex-col items-center gap-1.5">
            <div className="w-14 h-14 rounded-full bg-primary/20 border-4 border-base-200 animate-pulse shadow-md flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-primary/30 animate-ping"></div>
            </div>
            <div className="w-10 h-2.5 bg-base-300 rounded animate-pulse"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoadingMobile;
