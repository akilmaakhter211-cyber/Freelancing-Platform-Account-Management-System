"use client";

import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Repeat2,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { searchableNavigation } from "@/data/navigation";
import { useNotificationSummary } from "@/hooks/queries/notification-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";
import {
  useLogout,
  useSwitchRole,
} from "@/hooks/mutations/auth-mutations";

export default function Header({ onMenuClick, mobileMenuOpen = false }) {
  const router = useRouter();
  const { data: profileResponse } = useMyProfile();
  const logout = useLogout();
  const switchRole = useSwitchRole();
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const user = profileResponse?.data?.user;
  const profile = profileResponse?.data?.profile;
  const notificationSummaryQuery = useNotificationSummary(Boolean(user?.id));
  const unreadCount = notificationSummaryQuery.data?.unreadCount || 0;
  const unreadCountLabel = unreadCount > 99 ? "99+" : unreadCount;
  const communityProfileHref = user?.id
    ? `/community?author=${encodeURIComponent(user.id)}`
    : "/community";
  const displayName =
    profile?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "FreelanceHub user";
  const roleLabel = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "Member";
  const nextRole =
    user?.role === "freelancer" ? "client" : "freelancer";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const results = search.trim()
    ? searchableNavigation
        .filter(
          (item) =>
            item.name.toLowerCase().includes(search.trim().toLowerCase()) &&
            (!item.adminOnly || user?.role === "admin")
        )
        .slice(0, 6)
    : [];

  useEffect(() => {
    const handleShortcut = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLElement &&
        (["INPUT", "TEXTAREA"].includes(target.tagName) ||
          target.isContentEditable);

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const selectSearchResult = (item) => {
    setSearch("");
    setSearchOpen(false);

    if (!item.available) {
      toast.info(`${item.name} is coming soon`);
      return;
    }

    router.push(item.href);
  };

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#393044] bg-[#171421]/95 px-4 backdrop-blur-md md:px-8">
      <div className="flex min-w-0 items-center gap-3 md:gap-4">
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white lg:hidden"
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className="relative hidden md:block">
          <div className="flex w-[min(36vw,360px)] items-center gap-2 rounded-xl border border-[#393044] bg-[#211d2c] px-3 py-2.5 focus-within:border-violet-500/70">
            <Search size={17} className="shrink-0 text-gray-500" />
            <input
              ref={searchInputRef}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setSearchOpen(false);
                }
                if (event.key === "Enter" && results[0]) {
                  event.preventDefault();
                  selectSearchResult(results[0]);
                }
              }}
              aria-label="Search FreelanceHub pages"
              aria-controls="header-search-results"
              placeholder="Search pages..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
            <kbd className="rounded border border-[#393044] bg-[#171421] px-1.5 py-0.5 text-[10px] text-gray-500">
              /
            </kbd>
          </div>
          {searchOpen && search.trim() && (
            <div
              id="header-search-results"
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#393044] bg-[#171421] p-1.5 shadow-2xl shadow-black/40"
            >
              {results.length ? (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      key={item.href}
                      onClick={() => selectSearchResult(item)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
                    >
                      <Icon size={16} className="text-violet-300" />
                      <span className="flex-1">{item.name}</span>
                      {!item.available && (
                        <span className="text-[9px] uppercase tracking-wide text-gray-500">
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="px-3 py-2.5 text-sm text-gray-500">
                  No matching pages
                </p>
              )}
            </div>
          )}
        </div>

        <p className="truncate text-sm font-semibold text-white md:hidden">
          FreelanceHub
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/notifications"
          aria-label={
            unreadCount
              ? `Notifications, ${unreadCount} unread`
              : "Notifications"
          }
          title="Notifications"
          className="relative flex items-center gap-2 rounded-xl border border-[#393044] p-2.5 text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <Bell size={19} />
          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
            >
              {unreadCountLabel}
            </span>
          )}
        </Link>

        {user?.role && (
          <button
            type="button"
            onClick={() => switchRole.mutate(nextRole)}
            disabled={switchRole.isPending}
            aria-label={`Switch to ${nextRole} mode`}
            title={`Switch to ${nextRole} mode`}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-2.5 py-2.5 text-xs font-medium text-violet-100 transition hover:bg-violet-500/20 disabled:cursor-wait disabled:opacity-60 sm:px-3"
          >
            <Repeat2
              size={17}
              className={switchRole.isPending ? "animate-spin" : ""}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">
              {switchRole.isPending
                ? "Switching..."
                : `Switch to ${nextRole}`}
            </span>
          </button>
        )}

        <div className="h-8 w-px bg-[#393044]" />

        <div className="relative">
          <div className="flex items-center gap-1">
            <Link
              href={communityProfileHref}
              onClick={() => setProfileMenuOpen(false)}
              aria-label="View my community profile"
              title="View my community profile"
              className="flex min-w-0 items-center gap-2 rounded-xl p-1.5 transition hover:bg-white/5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-500/20 text-xs font-bold text-violet-200">
                {profile?.profilePictureUrl ? (
                  <Image
                    src={profile.profilePictureUrl}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials || "FH"
                )}
              </div>
              <div className="hidden max-w-36 text-left sm:block">
                <p className="truncate text-xs font-semibold text-white">
                  {displayName}
                </p>
                <p className="text-[10px] text-gray-500">{roleLabel}</p>
              </div>
            </Link>
            <button
              type="button"
              aria-label="Open account menu"
              aria-expanded={profileMenuOpen}
              onClick={() => setProfileMenuOpen((open) => !open)}
              className="rounded-xl p-2 text-gray-500 transition hover:bg-white/5 hover:text-white"
            >
            <ChevronDown size={15} className="text-gray-500" />
            </button>
          </div>
          {profileMenuOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-xl border border-[#393044] bg-[#171421] p-2 shadow-2xl shadow-black/40">
              <Link
                href={communityProfileHref}
                onClick={() => setProfileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
              >
                View community profile
              </Link>
              <Link
                href="/profile"
                onClick={() => setProfileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
              >
                Edit profile
              </Link>
              <Link
                href="/settings"
                onClick={() => setProfileMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
              >
                <span>Settings</span>
              </Link>
              <div className="my-1 border-t border-[#393044]" />
              <button
                type="button"
                onClick={() => logout.mutate()}
                disabled={logout.isPending}
                className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-red-300 hover:bg-red-500/10 disabled:opacity-50"
              >
                {logout.isPending ? "Signing out..." : "Sign out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}