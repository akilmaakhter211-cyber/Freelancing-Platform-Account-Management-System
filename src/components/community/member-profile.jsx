"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BriefcaseBusiness,
  Camera,
  Check,
  Code2,
  Globe2,
  Link2,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Share2,
  UserRoundCheck,
  UserRoundPlus,
  UserRoundX,
} from "lucide-react";
import { toast } from "sonner";
import {
  useCancelFriendRequest,
  useFriends,
  useFriendStatus,
  useRemoveFriend,
  useRespondFriendRequest,
  useSendFriendRequest,
  useUploadProfileImage,
} from "@/hooks/queries/community-queries";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

function messageFrom(error, fallback) {
  return error?.response?.data?.message || error?.message || fallback;
}

function MemberAvatar({ name, src }) {
  return src ? (
    <Image
      src={src}
      alt={`${name}'s profile`}
      width={144}
      height={144}
      unoptimized
      className="h-full w-full rounded-full border-4 border-[#171421] bg-[#211D2C] object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-[#171421] bg-violet-500/20 text-3xl font-semibold text-violet-200">
      {name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </div>
  );
}

export function FriendActions({ userId, initialStatus }) {
  const statusQuery = useFriendStatus(userId, !initialStatus);
  const data = initialStatus || statusQuery.data;
  const isLoading = !initialStatus && statusQuery.isLoading;
  const isError = !initialStatus && statusQuery.isError;
  const sendRequest = useSendFriendRequest();
  const respondRequest = useRespondFriendRequest();
  const cancelRequest = useCancelFriendRequest();
  const removeFriend = useRemoveFriend();
  const status = data?.status || "none";
  const onError = (error) =>
    toast.error(messageFrom(error, "Could not update friend request."));

  if (isLoading) {
    return (
      <button type="button" disabled className={`${buttonClass} bg-violet-600 text-white`}>
        <LoaderCircle size={16} className="animate-spin" />
        Loading
      </button>
    );
  }
  if (isError || data?.status === undefined) {
    return (
      <button
        type="button"
        disabled
        className={`${buttonClass} border border-[#393044] text-[#A1A1AA]`}
        title="Friend status is unavailable"
      >
        Unavailable
      </button>
    );
  }
  if (status === "accepted") {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled
          className={`${buttonClass} border border-emerald-500/25 bg-emerald-500/10 text-emerald-200`}
        >
          <UserRoundCheck size={17} aria-hidden="true" />
          Friends
        </button>
        <button
          type="button"
          onClick={() => {
            if (!window.confirm("Remove this person from your friends?")) return;
            removeFriend.mutate(userId, {
              onError,
              onSuccess: () => toast.success("Friend removed."),
            });
          }}
          disabled={removeFriend.isPending}
          className={`${buttonClass} border border-[#393044] text-[#A1A1AA] hover:bg-[#211D2C]`}
        >
          {removeFriend.isPending ? "Removing..." : "Unfriend"}
        </button>
      </div>
    );
  }
  if (status === "outgoing") {
    return (
      <button
        type="button"
        onClick={() =>
          cancelRequest.mutate(data.requestId, {
            onError,
            onSuccess: () => toast.success("Friend request cancelled."),
          })
        }
        disabled={cancelRequest.isPending}
        className={`${buttonClass} border border-[#393044] text-[#D4D4D8] hover:bg-[#211D2C]`}
      >
        <UserRoundX size={17} aria-hidden="true" />
        {cancelRequest.isPending ? "Cancelling..." : "Cancel request"}
      </button>
    );
  }
  if (status === "incoming") {
    return (
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            respondRequest.mutate(
              { requestId: data.requestId, action: "accept" },
              {
                onError,
                onSuccess: () => toast.success("Friend request accepted."),
              }
            )
          }
          disabled={respondRequest.isPending}
          className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
        >
          <Check size={17} aria-hidden="true" />
          Accept request
        </button>
        <button
          type="button"
          onClick={() =>
            respondRequest.mutate(
              { requestId: data.requestId, action: "decline" },
              {
                onError,
                onSuccess: () => toast.success("Request declined."),
              }
            )
          }
          disabled={respondRequest.isPending}
          className={`${buttonClass} border border-[#393044] text-[#D4D4D8] hover:bg-[#211D2C]`}
        >
          Decline
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() =>
        sendRequest.mutate(userId, {
          onError,
          onSuccess: () => toast.success("Friend request sent."),
        })
      }
      disabled={sendRequest.isPending}
      className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
    >
      <UserRoundPlus size={17} aria-hidden="true" />
      {sendRequest.isPending ? "Sending..." : "Add friend"}
    </button>
  );
}

export function MemberFriends({ userId }) {
  const friendsQuery = useFriends(userId);
  const friends = friendsQuery.data?.friends || [];

  if (friendsQuery.isLoading) {
    return (
      <div className="rounded-2xl border border-[#393044] bg-[#171421] p-6 text-sm text-[#A1A1AA]">
        Loading friends...
      </div>
    );
  }
  if (friendsQuery.isError) {
    return (
      <div
        className="rounded-2xl border border-[#393044] bg-[#171421] p-6 text-sm text-red-200"
        role="alert"
      >
        {messageFrom(friendsQuery.error, "Could not load this member's friends.")}
      </div>
    );
  }
  if (friends.length === 0) {
    return (
      <div className="rounded-2xl border border-[#393044] bg-[#171421] p-8 text-center">
        <h2 className="font-semibold text-[#F8FAFC]">No friends to show yet</h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Friends will appear here when this member connects with people.
        </p>
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-[#393044] bg-[#171421] p-4 sm:p-5">
      <h2 className="mb-4 text-lg font-semibold text-[#F8FAFC]">
        Friends ({friends.length})
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className="flex items-center gap-3 rounded-xl border border-[#393044] bg-[#211D2C] p-3"
          >
            <Link
              href={`/community?author=${encodeURIComponent(friend.id)}`}
              className="h-12 w-12 shrink-0"
              aria-label={`View ${friend.name}'s profile`}
            >
              <MemberAvatar name={friend.name} src={friend.avatarUrl} />
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={`/community?author=${encodeURIComponent(friend.id)}`}
                className="block truncate text-sm font-medium text-white hover:text-violet-200"
              >
                {friend.name}
              </Link>
              <p className="truncate text-xs text-[#A1A1AA]">
                {friend.title || friend.role}
              </p>
              <Link
                href={`/messages?userId=${encodeURIComponent(friend.id)}`}
                className="mt-1 inline-flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
              >
                <MessageCircle size={13} aria-hidden="true" />
                Message
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProfileImageUpload({ kind, label }) {
  const upload = useUploadProfileImage();
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-black/55 px-3 py-2 text-xs font-medium text-white backdrop-blur transition hover:bg-black/75">
      {upload.isPending ? (
        <LoaderCircle size={15} className="animate-spin" />
      ) : (
        <Camera size={15} aria-hidden="true" />
      )}
      {upload.isPending ? "Uploading..." : label}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        disabled={upload.isPending}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            toast.error("Choose a JPEG, PNG, or WebP image.");
            return;
          }
          if (file.size > 5 * 1024 * 1024) {
            toast.error("Images must be 5 MB or smaller.");
            return;
          }
          upload.mutate(
            { kind, file },
            {
              onError: (error) =>
                toast.error(messageFrom(error, "Could not upload image.")),
              onSuccess: () => toast.success(`${label} updated.`),
            }
          );
        }}
      />
    </label>
  );
}

export default function MemberProfile({
  userId,
  profileData,
  isOwner,
  activeTab,
  onTabChange,
}) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const profile = profileData?.profile || {};
  const name =
    profileData?.fullName ||
    profile?.fullName ||
    "FreelanceHub member";
  const tabs = [
    { id: "timeline", label: "Posts" },
    { id: "photos", label: "Photos" },
    { id: "projects", label: "Projects" },
    { id: "friends", label: "Friends" },
    { id: "about", label: "About" },
  ];

  const shareProfile = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.");
      }
      await navigator.clipboard.writeText(
        `${window.location.origin}/community?author=${encodeURIComponent(userId)}`
      );
      toast.success("Profile link copied.");
    } catch (error) {
      toast.error(messageFrom(error, "Could not copy profile link."));
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#393044] bg-[#171421]">
      <div
        className="relative h-40 overflow-hidden bg-gradient-to-br from-violet-700/70 via-[#34254d] to-[#14111d] sm:h-56"
      >
        {profile.coverImageUrl && (
          <>
            <Image
              src={profile.coverImageUrl}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 1100px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-black/35" />
          </>
        )}
        {isOwner && (
          <div className="absolute bottom-3 right-3 z-10">
            <ProfileImageUpload kind="cover" label="Edit cover photo" />
          </div>
        )}
      </div>

      <div className="px-4 pb-4 sm:px-7">
        <div className="-mt-12 flex flex-wrap items-end justify-between gap-4 sm:-mt-16">
          <div className="relative h-28 w-28 sm:h-36 sm:w-36">
            <MemberAvatar name={name} src={profile.profilePictureUrl} />
            {isOwner && (
              <div className="absolute bottom-1 right-1">
                <ProfileImageUpload kind="avatar" label="Edit profile photo" />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 pb-1">
            {isOwner ? (
              <Link
                href="/profile"
                className={`${buttonClass} border border-[#393044] text-[#E4E4E7] hover:bg-[#211D2C]`}
              >
                Edit profile
              </Link>
            ) : (
              <>
                <FriendActions userId={userId} />
                <Link
                  href={`/messages?userId=${encodeURIComponent(userId)}`}
                  className={`${buttonClass} border border-[#393044] text-[#E4E4E7] hover:bg-[#211D2C]`}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Message
                </Link>
              </>
            )}
            <button
              type="button"
              onClick={shareProfile}
              className={`${buttonClass} border border-[#393044] text-[#E4E4E7] hover:bg-[#211D2C]`}
            >
              <Share2 size={16} aria-hidden="true" />
              Share profile
            </button>
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold text-[#F8FAFC]">{name}</h1>
          <p className="mt-1 text-sm text-violet-200">
            {profile.professionalTitle ||
              (profileData?.role === "client" ? "Client" : "Freelancer")}
          </p>
          {profile.bio && (
            <p className="mt-3 max-w-3xl whitespace-pre-wrap text-sm leading-6 text-[#D4D4D8]">
              {profile.bio}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A1A1AA]">
            <span className="capitalize">{profileData?.role || "Member"}</span>
            {profile.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
            )}
            {profile.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-violet-300 hover:text-violet-200"
              >
                <Globe2 size={14} aria-hidden="true" />
                Website
              </a>
            )}
            {(profile.skills || []).length > 0 && (
              <button
                type="button"
                onClick={() => setAboutOpen((value) => !value)}
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <BriefcaseBusiness size={14} aria-hidden="true" />
                {(profile.skills || []).length} skills
              </button>
            )}
          </div>
          {aboutOpen && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(profile.skills || []).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-violet-400/15 bg-violet-500/10 px-3 py-1 text-xs text-violet-200"
                >
                  {skill}
                </span>
              ))}
              {profile.socialLinks?.github && (
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-[#393044] p-2 text-[#A1A1AA] hover:text-white"
                >
                  <Code2 size={15} />
                </a>
              )}
              {profile.socialLinks?.linkedIn && (
                <a
                  href={profile.socialLinks.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-[#393044] p-2 text-[#A1A1AA] hover:text-white"
                >
                  <Link2 size={15} />
                </a>
              )}
            </div>
          )}
        </div>

        <nav
          aria-label="Member profile sections"
          className="mt-5 flex gap-1 overflow-x-auto border-t border-[#393044] pt-3"
        >
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-current={activeTab === tab.id ? "page" : undefined}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-violet-500/15 text-violet-200"
                  : "text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
