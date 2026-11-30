"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Settings,
} from "lucide-react";
import { navigationGroups, searchableNavigation } from "@/data/navigation";
import { useNotificationSummary } from "@/hooks/queries/notification-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";
import { useLogout } from "@/hooks/mutations/auth-mutations";

export default function Sidebar({
  isMobileOpen,
  isCollapsed,
  onToggleCollapse,
  onNavigate,
}) {
  const pathname = usePathname();
  const { data: profileResponse } = useMyProfile();
  const logout = useLogout();
  const user = profileResponse?.data?.user;
  const profile = profileResponse?.data?.profile;
  const notificationSummaryQuery = useNotificationSummary(Boolean(user?.id));
  const unreadCount = notificationSummaryQuery.data?.unreadCount || 0;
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
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const adminItem = searchableNavigation.find(
    (item) => item.adminOnly && item.name === "Admin Dashboard"
  );
  const menuGroups =
    user?.role === "admin" && adminItem
      ? [
          ...navigationGroups,
          { title: "ADMIN", items: [adminItem] },
        ]
      : navigationGroups;

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen w-[260px] flex-col border-r border-[#393044] bg-[#171421] transition-[transform,width] duration-200 lg:translate-x-0 ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } ${isCollapsed ? "lg:w-[88px]" : "lg:w-[260px]"}`}
      aria-label="Main navigation"
    >
      <div
        className={`flex h-[76px] items-center border-b border-[#393044] px-6 ${
          isCollapsed ? "lg:justify-center lg:px-3" : "justify-between"
        }`}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3"
          title="FreelanceHub dashboard"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-950/30">
            <BriefcaseBusiness size={21} />
          </div>
          <div className={isCollapsed ? "lg:hidden" : ""}>
            <h1 className="text-lg font-bold tracking-tight text-white">
              Freelance<span className="text-violet-300">Hub</span>
            </h1>
            <p className="text-[10px] font-medium tracking-wider text-gray-500">
              FREELANCE WORKSPACE
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          className="hidden rounded-lg p-2 text-gray-500 transition hover:bg-white/5 hover:text-white lg:block"
        >
          {isCollapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
        {navigationGroups.map((group) => (
          <div key={group.title}>
            <p
              className={`mb-2 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-500 ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const hasMoreSpecificMatch = menuGroups.some((menuGroup) =>
                  menuGroup.items.some(
                    (candidate) =>
                      candidate.href !== item.href &&
                      candidate.href.startsWith(`${item.href}/`) &&
                      (pathname === candidate.href ||
                        pathname.startsWith(`${candidate.href}/`))
                  )
                );
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(`${item.href}/`) &&
                    !hasMoreSpecificMatch);
                const className = `group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-violet-500/15 text-violet-200"
                    : item.available
                      ? "text-gray-400 hover:bg-white/5 hover:text-white"
                      : "cursor-not-allowed text-gray-600"
                } ${isCollapsed ? "lg:justify-center lg:px-0" : ""}`;

                if (!item.available) {
                  return (
                    <div
                      key={item.href}
                      className={className}
                      aria-disabled="true"
                      title={`${item.name} is coming soon`}
                    >
                      <Icon size={18} />
                      <span className={isCollapsed ? "flex-1 lg:hidden" : "flex-1"}>
                        {item.name}
                      </span>
                      <span
                        className={`rounded bg-[#211d2c] px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-gray-500 ${
                          isCollapsed ? "lg:hidden" : ""
                        }`}
                      >
                        Soon
                      </span>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={className}
                    aria-current={active ? "page" : undefined}
                    title={isCollapsed ? item.name : undefined}
                  >
                    <Icon
                      size={18}
                      className={
                        active
                          ? "text-violet-300"
                          : "text-gray-500 group-hover:text-gray-300"
                      }
                    />
                    <span
                      className={`${
                        item.name === "Notifications" ? "flex-1" : ""
                      } ${isCollapsed ? "lg:hidden" : ""}`}
                    >
                      {item.name}
                    </span>
                    {item.name === "Notifications" && unreadCount > 0 && (
                      <span
                        aria-label={`${unreadCount} unread`}
                        title={`${unreadCount} unread`}
                        className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
                      >
                        {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#393044] p-4">
        <Link
          href="/settings"
          onClick={onNavigate}
          aria-current={pathname === "/settings" ? "page" : undefined}
          title={isCollapsed ? "Settings" : undefined}
          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
            pathname === "/settings"
              ? "bg-violet-500/15 text-violet-200"
              : "text-gray-400 hover:bg-white/5 hover:text-white"
          } ${
            isCollapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <Settings
            size={18}
            className={
              pathname === "/settings"
                ? "text-violet-300"
                : "text-gray-500"
            }
          />
          <span className={isCollapsed ? "flex-1 lg:hidden" : "flex-1"}>
            Settings
          </span>
        </Link>
        <button
          type="button"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          title={isCollapsed ? "Sign out" : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-300 transition hover:bg-red-500/10 disabled:opacity-50 ${
            isCollapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <LogOut size={18} />
          <span className={isCollapsed ? "lg:hidden" : ""}>
            {logout.isPending ? "Signing out..." : "Sign out"}
          </span>
        </button>
        <Link
          href={communityProfileHref}
          onClick={onNavigate}
          title={isCollapsed ? displayName : undefined}
          className={`mt-3 flex items-center gap-3 rounded-xl border border-[#393044] bg-[#211d2c] p-3 transition hover:border-violet-500/40 ${
            isCollapsed ? "lg:justify-center lg:p-2" : ""
          }`}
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
          <div className={`min-w-0 flex-1 ${isCollapsed ? "lg:hidden" : ""}`}>
            <p className="truncate text-xs font-semibold text-white">
              {displayName}
            </p>
            <p className="text-[10px] text-gray-500">{roleLabel}</p>
          </div>
        </Link>
      </div>
    </aside>
  );
}