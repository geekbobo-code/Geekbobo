// app/dashboard/page.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-500">Loading...</p>
      </div>
    );
  }

  if (status === "authenticated" && session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-4xl p-8 bg-white rounded-lg shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="px-4 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Welcome, {session.user?.name}!</h2>
              <p className="text-gray-600">You are successfully logged in. This is your protected dashboard.</p>
            </div>
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Details</h3>
              <p className="text-gray-600"><strong>Email:</strong> {session.user?.email}</p>
              <p className="text-gray-600"><strong>Subscription:</strong> {session.user?.subscriptionStatus || 'free'}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}