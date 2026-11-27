"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/admin/ui";

const NAV: { group: string; items: { href: string; label: string }[] }[] = [
  { group: "Overview", items: [{ href: "/admin", label: "Dashboard" }] },
  {
    group: "Previous-year papers",
    items: [
      { href: "/admin/branches", label: "Branches" },
      { href: "/admin/papers", label: "Papers & questions" },
    ],
  },
  {
    group: "Prep courses",
    items: [
      { href: "/admin/courses", label: "Courses & topics" },
    ],
  },
  {
    group: "Tools",
    items: [
      { href: "/admin/import", label: "Bulk import" },
      { href: "/admin/users", label: "App users" },
    ],
  },
  {
    group: "Money",
    items: [{ href: "/admin/payments", label: "Payments & keys" }],
  },
];

export function SideNav() {
  const pathname = usePathname();
  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));
  // Topic pages live under courses in the nav.
  const courseArea = pathname.startsWith("/admin/topics") || pathname.startsWith("/admin/practice");

  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-6">
      {NAV.map((g) => (
        <div key={g.group} className="flex gap-1 lg:flex-col">
          <p className="hidden px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#8B91B5] lg:block">{g.group}</p>
          {g.items.map((it) => {
            const on = active(it.href) || (courseArea && it.href === "/admin/courses");
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                  on ? "bg-yellow text-yellow-ink" : "text-[#C9CDE6] hover:bg-navy-2 hover:text-white",
                )}
              >
                {it.label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
