import { Suspense } from "react";
import { getAdmin } from "@/lib/auth/admin";
import { logout } from "@/lib/admin/actions/auth";
import { SideNav } from "./side-nav";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="bg-navy text-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gatex-logo.png" alt="" width={30} height={30} className="size-[30px] rounded-full" />
              <p className="text-lg font-extrabold tracking-tight">GateX</p>
            </div>
            <p className="font-mono text-[11px] font-bold text-yellow">ADMIN</p>
          </div>
        </div>
        <Suspense>
          <SideNav />
        </Suspense>
        <div className="border-t border-navy-2 px-5 py-4">
          <Suspense fallback={<p className="text-xs text-[#8B91B5]">…</p>}>
            <AdminBadge />
          </Suspense>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-8 lg:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}

async function AdminBadge() {
  const admin = await getAdmin();
  if (!admin) return null;
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0">
        <p className="truncate text-sm font-bold">{admin.name}</p>
        <p className="truncate text-xs text-[#8B91B5]">{admin.email}</p>
      </div>
      <form action={logout}>
        <button className="rounded-lg bg-navy-2 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-navy-3">Sign out</button>
      </form>
    </div>
  );
}
