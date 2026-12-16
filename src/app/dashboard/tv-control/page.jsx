import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import MosqueAdminCms from "@/components/dashboard/MosqueAdminCms";

export default function TvControlDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-4">
            <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
            <span className="text-sm font-semibold text-slate-200">
              Loading Mosque CMS Control Panel...
            </span>
          </div>
        </div>
      }
    >
      <MosqueAdminCms />
    </Suspense>
  );
}
