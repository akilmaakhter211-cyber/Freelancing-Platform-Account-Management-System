"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bell, CheckCheck, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "@/hooks/queries/notification-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";

const pageSize = 20;

const descriptions = {
  friend_request: "sent you a friend request.",
  friend_accepted: "accepted your friend request.",
  follow: "started following you.",
  post_like: "liked your post.",
  post_comment: "commented on your post.",
  comment_reply: "replied to your comment.",
  comment_reaction: "reacted to your comment.",
  message: "sent you a message.",
};

function getInitials(name) {
  return (
    name
      ?.split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "FH"
  );
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Recently"
    : new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function showMutationError(error, fallback) {
  toast.error(
    error?.response?.data?.message || error?.message || fallback
  );
}

export default function NotificationsPage() {
  const [page, setPage] = useState(1);
  const profileQuery = useMyProfile();
  const user = profileQuery.data?.data?.user;
  const notificationsQuery = useNotifications(
    { page, limit: pageSize },
    Boolean(user?.id)
  );
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();
  const data = notificationsQuery.data;
  const notifications = Array.isArray(data?.notifications)
    ? data.notifications
    : [];
  const pages = Math.max(1, data?.pagination?.pages || 1);
  const unreadCount = data?.unreadCount || 0;

  if (profileQuery.isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-violet-300" size={28} />
      </div>
    );
  }

  if (profileQuery.isError || !user?.id) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <p
          className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200"
          role="alert"
        >
          {profileQuery.error?.response?.data?.message ||
            "Sign in to view your notifications."}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/15 p-3 text-violet-200">
              <Bell size={22} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Notifications</h1>
              <p className="mt-1 text-sm text-gray-400">
                {unreadCount
                  ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                  : "You are all caught up."}
              </p>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            markAllRead.mutate(undefined, {
              onError: (error) =>
                showMutationError(error, "Could not mark notifications as read."),
            })
          }
          disabled={!unreadCount || markAllRead.isPending}
          className="inline-flex items-center gap-2 rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {markAllRead.isPending ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <CheckCheck size={16} />
          )}
          Mark all as read
        </button>
      </header>

      {notificationsQuery.isLoading ? (
        <div className="space-y-3" aria-label="Loading notifications">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-20 animate-pulse rounded-2xl bg-[#171421]"
            />
          ))}
        </div>
      ) : notificationsQuery.isError ? (
        <p
          className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200"
          role="alert"
        >
          {notificationsQuery.error?.response?.data?.message ||
            "Could not load notifications."}
        </p>
      ) : notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-10 text-center">
          <Bell
            size={28}
            className="mx-auto text-violet-300"
            aria-hidden="true"
          />
          <h2 className="mt-3 font-semibold text-white">No notifications yet</h2>
          <p className="mt-1 text-sm text-gray-400">
            Friend requests, messages, and activity on your posts will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notification) => {
            const actor = notification.actor || {};
            const description =
              descriptions[notification.type] || "interacted with you.";
            const target = notification.target || "/notifications";
            return (
              <article
                key={notification.id}
                className={`flex items-center gap-3 rounded-2xl border p-4 transition sm:gap-4 ${
                  notification.isRead
                    ? "border-[#393044] bg-[#171421]"
                    : "border-violet-400/20 bg-violet-500/[0.07]"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-500/15 text-xs font-semibold text-violet-200">
                  {actor.avatarUrl ? (
                    <Image
                      src={actor.avatarUrl}
                      alt=""
                      width={44}
                      height={44}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getInitials(actor.name)
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={target}
                    onClick={() => {
                      if (!notification.isRead) {
                        markRead.mutate(notification.id, {
                          onError: (error) =>
                            showMutationError(
                              error,
                              "Could not mark this notification as read."
                            ),
                        });
                      }
                    }}
                    className="text-sm leading-6 text-gray-200 hover:text-white"
                  >
                    <span className="font-semibold text-white">
                      {actor.name || "FreelanceHub member"}
                    </span>{" "}
                    {description}
                  </Link>
                  <p className="mt-1 text-xs text-gray-500">
                    <time dateTime={notification.createdAt}>
                      {formatDate(notification.createdAt)}
                    </time>
                  </p>
                </div>
                {!notification.isRead && (
                  <button
                    type="button"
                    onClick={() =>
                      markRead.mutate(notification.id, {
                        onError: (error) =>
                          showMutationError(
                            error,
                            "Could not mark this notification as read."
                          ),
                      })
                    }
                    disabled={markRead.isPending}
                    className="shrink-0 rounded-lg px-2 py-1.5 text-xs text-violet-200 transition hover:bg-violet-500/10 disabled:opacity-50"
                    aria-label={`Mark ${actor.name || "notification"} as read`}
                  >
                    Mark read
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pages > 1 && (
        <nav
          className="flex items-center justify-between border-t border-[#393044] pt-4"
          aria-label="Notification pages"
        >
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page <= 1 || notificationsQuery.isFetching}
            className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-gray-300 hover:bg-white/5 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-500">
            Page {page} of {pages}
          </span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(pages, current + 1))}
            disabled={page >= pages || notificationsQuery.isFetching}
            className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-gray-300 hover:bg-white/5 disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}
