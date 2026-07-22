"use client";

import Link from "next/link";
import { auth } from "@/config/firebase.config";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/signin");
  };

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <h1 className="text-3xl font-bold text-emerald-600 font-serif">
        SmartSave
      </h1>

      <div className="flex items-center gap-6">
        <Link
          href="/dashboard"
          className="hover:text-emerald-600 font-medium"
        >
          Dashboard
        </Link>

        <Link
          href="/profile"
          className="hover:text-emerald-600 font-medium"
        >
          Profile
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}