"use client";

import { useRouter } from "next/navigation";

export default function Header({ email }: { email: string }) {
  const router = useRouter();

  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-400">
          Connecté en tant que : {email}
        </p>
      </div>

      <button
        onClick={() => router.push("/dashboard/new")}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
      >
        + Nouvelle page
      </button>
    </div>
  );
}