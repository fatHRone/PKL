"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    label: "Dashboard",
    href: "/admin",
  },
  {
    label: "Manajemen Materi",
    href: "/admin/materi",
  },
  {
    label: "Manajemen Topik",
    href: "/admin/topik",
  },
  {
    label: "Manajemen Pengguna",
    href: "/admin/pengguna",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#deded5] bg-white">
      <div className="border-b border-[#deded5] px-6 py-6">
        <Link href="/admin">
          <h1 className="text-xl font-bold tracking-tight">
            enchiridion
          </h1>
        </Link>

        <p className="mt-1 text-xs text-gray-500">
          Content Management System
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Menu Utama
        </p>

        {navigation.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[#242720] text-white"
                  : "text-[#55574f] hover:bg-[#f2f1eb]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#deded5] p-5">
        <Link
          href="/"
          className="text-sm text-gray-500 hover:text-[#242720]"
        >
          ← Kembali ke Website
        </Link>
      </div>
    </aside>
  );
}