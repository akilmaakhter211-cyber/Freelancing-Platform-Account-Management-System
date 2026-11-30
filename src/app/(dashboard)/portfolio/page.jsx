"use client";

import Link from "next/link";
import { ArrowLeft, BriefcaseBusiness, LoaderCircle } from "lucide-react";
import PortfolioProjects from "@/components/community/portfolio-projects";
import { usePortfolioProjects } from "@/hooks/queries/community-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";

export default function PortfolioPage() {
  const profileQuery = useMyProfile();
  const user = profileQuery.data?.data?.user;
  const portfolioQuery = usePortfolioProjects(
    undefined,
    Boolean(user?.id)
  );

  if (profileQuery.isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-violet-300" size={28} />
      </div>
    );
  }

  if (profileQuery.isError || !user?.id) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <p
          className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200"
          role="alert"
        >
          {profileQuery.error?.response?.data?.message ||
            "Sign in to manage your portfolio."}
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex rounded-xl bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href={`/community?author=${encodeURIComponent(user.id)}`}
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to my community profile
          </Link>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/15 p-3 text-violet-200">
              <BriefcaseBusiness size={22} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">My Portfolio</h1>
              <p className="mt-1 text-sm text-gray-400">
                Showcase projects, screenshots, live demos, and source code.
              </p>
            </div>
          </div>
        </div>
        <Link
          href="/profile"
          className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
        >
          Edit profile
        </Link>
      </div>

      <PortfolioProjects
        projects={portfolioQuery.data?.projects || []}
        isLoading={portfolioQuery.isLoading}
        isError={portfolioQuery.isError}
        error={portfolioQuery.error}
        ownerId={user.id}
        isOwner
      />
    </main>
  );
}
