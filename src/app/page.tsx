// app/page.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-2xl p-8 mx-auto bg-white rounded-lg shadow-xl text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to My SaaS Dashboard
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          The central hub for your business.
        </p>

        {status === "loading" && (
          <p className="text-gray-500">Loading session...</p>
        )}

        {status === "authenticated" && session && (
          <div className="space-y-4">
            <p className="text-xl text-gray-800">
              You are signed in as{" "}
              <span className="font-semibold text-indigo-600">
                {session.user?.name || session.user?.email}
              </span>
              .
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => router.push("/dashboard")}
                className="px-6 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="px-6 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {status === "unauthenticated" && (
          <div className="space-y-4">
            <p className="text-xl text-gray-800">
              You are not logged in.
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/login" className="px-6 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
                  Login
              </Link>
              <Link href="/register" className="px-6 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                  Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}