"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";
import { auth } from "@/config/firebase.config";
import { onAuthStateChanged } from "firebase/auth";

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <Navbar />
        <div>
            <h1 className="text-4xl font-bold text-emerald-600">
                {user
                ? `Welcome, ${user.displayName}`
                : "Loading..."}
            </h1>

            <p className="mt-3 text-gray-600">
                Welcome to your SmartSave dashboard.
            </p>
        </div>
    </main>
  );
}