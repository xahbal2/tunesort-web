"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Header() {
  const { name, email, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-emerald-500">TuneSort</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-200">{name || email}</p>
          {name && email && (
            <p className="text-xs text-gray-500">{email}</p>
          )}
        </div>
        <button
          onClick={handleLogout}
          className="rounded-md border border-gray-700 px-3 py-1.5 text-xs text-gray-400 transition hover:border-gray-600 hover:text-gray-200"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
