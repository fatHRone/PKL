"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function AdminHeader() {
  const router = useRouter();

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout gagal:", error);
      return;
    }

    router.replace("/masuk");
    router.refresh();
  }

  return (
    <header className="flex h-20 items-center justify-between border-b border-[#deded5] bg-white px-8">
      <div>
        <h2 className="text-lg font-semibold">
          Panel Administrasi
        </h2>

        <p className="text-xs text-gray-500">
          Pengelolaan konten enchiridion
        </p>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="rounded-lg bg-[#242720] px-4 py-2 text-sm font-medium text-white transition hover:opacity-80"
      >
        Keluar
      </button>
    </header>
  );
}