"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, LoaderCircle, UserRoundPlus, UserX } from "lucide-react";
import { toast } from "sonner";
import {
  useCancelFriendRequest,
  useFriendRequests,
  useFriends,
  useRespondFriendRequest,
} from "@/hooks/queries/community-queries";

function Avatar({ member }) {
  return member.avatarUrl ? (
    <Image
      src={member.avatarUrl}
      alt=""
      width={38}
      height={38}
      unoptimized
      className="h-10 w-10 rounded-full object-cover"
    />
  ) : (
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-200">
      {member.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}

export default function FriendRequestsPanel() {
  const [direction, setDirection] = useState("received");
  const requestQuery = useFriendRequests(direction);
  const friendsQuery = useFriends();
  const respond = useRespondFriendRequest();
  const cancel = useCancelFriendRequest();
  const requests = requestQuery.data?.requests || [];
  const friends = friendsQuery.data?.friends || [];

  return (
    <section className="rounded-2xl border border-[#393044] bg-[#171421] p-4">
      <div className="flex items-center gap-2">
        <UserRoundPlus size={18} className="text-violet-300" aria-hidden="true" />
        <h2 className="font-semibold text-[#F8FAFC]">Friends</h2>
        {direction === "received" && requests.length > 0 && (
          <span className="ml-auto rounded-full bg-violet-500/15 px-2 py-0.5 text-xs text-violet-200">
            {requests.length} new
          </span>
        )}
      </div>

      <div className="mt-3 flex rounded-lg bg-[#100E17] p-1">
        {[
          { id: "received", label: "Requests" },
          { id: "sent", label: "Sent" },
        ].map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setDirection(item.id)}
            className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium ${
              direction === item.id
                ? "bg-[#30283D] text-white"
                : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {requestQuery.isLoading ? (
        <p className="mt-4 text-sm text-[#A1A1AA]">Loading friend requests...</p>
      ) : requestQuery.isError ? (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {requestQuery.error?.response?.data?.message ||
            "Could not load friend requests."}
        </p>
      ) : requests.length === 0 ? (
        <p className="mt-4 text-sm text-[#A1A1AA]">
          {direction === "received"
            ? "No pending friend requests."
            : "No sent requests waiting for a reply."}
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {requests.map((request) => (
            <div key={request.id} className="flex items-center gap-2">
              <Link href={`/community?author=${encodeURIComponent(request.member.id)}`}>
                <Avatar member={request.member} />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/community?author=${encodeURIComponent(request.member.id)}`}
                  className="block truncate text-sm font-medium text-[#F8FAFC] hover:text-violet-200"
                >
                  {request.member.name}
                </Link>
                <p className="truncate text-xs text-[#A1A1AA]">
                  {request.member.title || request.member.role}
                </p>
              </div>
              {direction === "received" ? (
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label={`Accept ${request.member.name}'s request`}
                    disabled={respond.isPending}
                    onClick={() =>
                      respond.mutate(
                        { requestId: request.id, action: "accept" },
                        {
                          onSuccess: () => toast.success("Friend request accepted."),
                          onError: (error) =>
                            toast.error(
                              error.response?.data?.message ||
                                "Could not accept request."
                            ),
                        }
                      )
                    }
                    className="rounded-lg bg-violet-600/20 p-2 text-violet-200 hover:bg-violet-600/35 disabled:opacity-50"
                  >
                    {respond.isPending ? (
                      <LoaderCircle size={15} className="animate-spin" />
                    ) : (
                      <Check size={15} />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={`Decline ${request.member.name}'s request`}
                    disabled={respond.isPending}
                    onClick={() =>
                      respond.mutate(
                        { requestId: request.id, action: "decline" },
                        {
                          onSuccess: () => toast.success("Request declined."),
                          onError: (error) =>
                            toast.error(
                              error.response?.data?.message ||
                                "Could not decline request."
                            ),
                        }
                      )
                    }
                    className="rounded-lg p-2 text-[#A1A1AA] hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
                  >
                    <UserX size={15} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={cancel.isPending}
                  onClick={() =>
                    cancel.mutate(request.id, {
                      onSuccess: () => toast.success("Request cancelled."),
                      onError: (error) =>
                        toast.error(
                          error.response?.data?.message ||
                            "Could not cancel request."
                        ),
                    })
                  }
                  className="rounded-lg px-2 py-1.5 text-xs text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white disabled:opacity-50"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 border-t border-[#393044] pt-4">
        <h3 className="text-sm font-medium text-[#E4E4E7]">
          Your friends{friends.length > 0 ? ` (${friends.length})` : ""}
        </h3>
        {friendsQuery.isLoading ? (
          <p className="mt-2 text-xs text-[#A1A1AA]">Loading friends...</p>
        ) : friendsQuery.isError ? (
          <p className="mt-2 text-xs text-red-300" role="alert">
            Could not load friends.
          </p>
        ) : friends.length === 0 ? (
          <p className="mt-2 text-xs text-[#A1A1AA]">
            Accepted connections appear here.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {friends.slice(0, 12).map((friend) => (
              <Link
                key={friend.id}
                href={`/community?author=${encodeURIComponent(friend.id)}`}
                title={friend.name}
                className="rounded-full ring-2 ring-transparent hover:ring-violet-400"
              >
                <Avatar member={friend} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
