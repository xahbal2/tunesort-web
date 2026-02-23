"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import SignInButton from "@/components/SignInButton";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function LandingPage() {
  const { loading, authenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && authenticated) {
      router.replace("/dashboard");
    }
  }, [loading, authenticated, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner text="Loading..." />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          <span className="text-emerald-500">Tune</span>Sort
        </h1>
        <p className="mt-3 text-lg text-gray-400">
          Organize your YouTube Music liked songs by language and genre
        </p>
      </div>
      <SignInButton />
      <p className="max-w-md text-center text-xs text-gray-600">
        TuneSort uses AI to classify your liked songs and creates organized
        playlists automatically. Sign in with your Google account to get started.
      </p>
    </div>
  );
}
