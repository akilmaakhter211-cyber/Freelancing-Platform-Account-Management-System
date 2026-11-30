"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search, Users } from "lucide-react";
import { FriendActions } from "@/components/community/member-profile";
import { useCommunityMembers } from "@/hooks/queries/community-queries";

function initials(name = "FreelanceHub member") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function MemberAvatar({ member }) {
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-500/15 text-sm font-semibold text-violet-200">
      {member.avatarUrl ? (
        <Image
          src={member.avatarUrl}
          alt={`${member.name}'s profile`}
          width={56}
          height={56}
          unoptimized
          className="h-full w-full object-cover"
        />
      ) : (
        initials(member.name)
      )}
    </div>
  );
}

function FindFriendsContent() {
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const membersQuery = useCommunityMembers(
    search ? { q: search } : {}
  );
  const members =
    membersQuery.data?.pages?.flatMap((page) => page?.members || []) || [];

  const submitSearch = (event) => {
    event.preventDefault();
    setSearch(draft.trim());
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-violet-300">
            FreelanceHub community
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Find friends
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Discover community members and send them a friend request.
          </p>
        </div>
        <Link
          href="/community"
          className="text-sm font-medium text-violet-300 hover:text-violet-200"
        >
          Back to social feed
        </Link>
      </header>

      <form onSubmit={submitSearch} className="relative max-w-2xl">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#77717F]"
          aria-hidden="true"
        />
        <label className="sr-only" htmlFor="find-friends-search">
          Search community members
        </label>
        <input
          id="find-friends-search"
          type="search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Search by name, role, or skill..."
          maxLength={100}
          className="w-full rounded-xl border border-[#393044] bg-[#171421] py-3 pl-10 pr-24 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white hover:bg-violet-500"
        >
          Search
        </button>
      </form>

      {membersQuery.isError ? (
        <div
          className="rounded-2xl border border-[#393044] bg-[#171421] p-6 text-sm text-red-200"
          role="alert"
        >
          {membersQuery.error?.response?.data?.message ||
            membersQuery.error?.message ||
            "Could not load community members."}
          <button
            type="button"
            onClick={() => membersQuery.refetch()}
            className="ml-3 font-medium text-violet-300 hover:text-violet-200"
          >
            Try again
          </button>
        </div>
      ) : membersQuery.isLoading ? (
        <div
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          aria-label="Loading community members"
        >
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-52 animate-pulse rounded-2xl border border-[#393044] bg-[#171421]"
            />
          ))}
        </div>
      ) : members.length === 0 ? (
        <section className="rounded-2xl border border-[#393044] bg-[#171421] px-6 py-12 text-center">
          <Users size={30} className="mx-auto text-violet-300" />
          <h2 className="mt-4 font-semibold text-[#F8FAFC]">
            {search ? "No members match your search" : "No members to show"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#A1A1AA]">
            {search
              ? "Try another name, role, or skill."
              : "Public community profiles will appear here."}
          </p>
        </section>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {members.map((member) => (
              <article
                key={member.id}
                className="flex min-h-52 flex-col rounded-2xl border border-[#393044] bg-[#171421] p-4"
              >
                <div className="flex items-center gap-3">
                  <Link
                    href={`/community?author=${encodeURIComponent(member.id)}`}
                    className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400"
                    aria-label={`View ${member.name}'s profile`}
                  >
                    <MemberAvatar member={member} />
                  </Link>
                  <div className="min-w-0">
                    <Link
                      href={`/community?author=${encodeURIComponent(member.id)}`}
                      className="block truncate font-semibold text-white hover:text-violet-200"
                    >
                      {member.name}
                    </Link>
                    <p className="truncate text-xs capitalize text-[#A1A1AA]">
                      {member.title || member.role}
                    </p>
                    {member.location && (
                      <p className="mt-1 truncate text-xs text-[#77717F]">
                        {member.location}
                      </p>
                    )}
                  </div>
                </div>

                {member.skills?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] text-violet-200"
                      >
                        {skill}
                      </span>
                    ))}
                    {member.skills.length > 4 && (
                      <span className="rounded-full bg-[#211D2C] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
                        +{member.skills.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <FriendActions
                    userId={member.id}
                    initialStatus={member.friendStatus}
                  />
                  <Link
                    href={`/messages?userId=${encodeURIComponent(member.id)}`}
                    className="inline-flex items-center justify-center rounded-xl border border-[#393044] px-4 py-2.5 text-sm font-medium text-[#E4E4E7] transition hover:bg-[#211D2C]"
                  >
                    Message
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {membersQuery.hasNextPage && (
            <button
              type="button"
              onClick={() => membersQuery.fetchNextPage()}
              disabled={membersQuery.isFetchingNextPage}
              className="w-full rounded-xl border border-[#393044] bg-[#171421] px-4 py-3 text-sm font-medium text-[#E4E4E7] transition hover:bg-[#211D2C] disabled:opacity-50"
            >
              {membersQuery.isFetchingNextPage ? "Loading..." : "Load more members"}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default function FindFriendsPage() {
  return <FindFriendsContent />;
}
