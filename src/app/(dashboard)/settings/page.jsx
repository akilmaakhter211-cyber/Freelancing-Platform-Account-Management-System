"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  Eye,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  Save,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { useLogout } from "@/hooks/mutations/auth-mutations";
import {
  useChangePassword,
  useMySettings,
  useUpdateNotificationPreferences,
} from "@/hooks/queries/settings-queries";

const defaultPreferences = {
  friendRequests: true,
  socialActivity: true,
  messages: true,
};

const panelClass = "rounded-2xl border border-[#393044] bg-[#171421]";
const inputClass =
  "w-full rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500";

const preferenceOptions = [
  {
    key: "friendRequests",
    label: "Friend requests",
    description: "When someone sends or accepts a friend request.",
  },
  {
    key: "socialActivity",
    label: "Social activity",
    description: "Likes, comments, replies, comment reactions, and follows.",
  },
  {
    key: "messages",
    label: "Messages",
    description: "When a member sends you a direct message.",
  },
];

function mutationMessage(error, fallback) {
  return error?.response?.data?.message || error?.message || fallback;
}

export default function SettingsPage() {
  const settingsQuery = useMySettings();
  const updatePreferences = useUpdateNotificationPreferences();
  const changePassword = useChangePassword();
  const logout = useLogout();
  const [editedPreferences, setEditedPreferences] = useState(null);
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  if (settingsQuery.isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-violet-300" size={28} />
      </div>
    );
  }

  if (settingsQuery.isError) {
    return (
      <div className="mx-auto max-w-4xl p-4 sm:p-6">
        <p
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200"
        >
          {mutationMessage(settingsQuery.error, "Could not load settings.")}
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

  const { account, notifications, profilePrivacy } = settingsQuery.data;
  const preferences = editedPreferences || {
    ...defaultPreferences,
    ...notifications,
  };
  const hasPreferenceChanges = preferenceOptions.some(
    ({ key }) => preferences[key] !== notifications[key]
  );

  const savePreferences = (event) => {
    event.preventDefault();
    updatePreferences.mutate(preferences, {
      onSuccess: (response) => {
        setEditedPreferences(response?.notifications || preferences);
        toast.success("Notification preferences saved.");
      },
      onError: (error) =>
        toast.error(
          mutationMessage(error, "Could not save notification preferences.")
        ),
    });
  };

  const submitPassword = (event) => {
    event.preventDefault();
    setPasswordError("");
    if (passwords.newPassword.length < 8) {
      setPasswordError("Use at least 8 characters for the new password.");
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError("The new passwords do not match.");
      return;
    }
    if (passwords.currentPassword === passwords.newPassword) {
      setPasswordError("Choose a password different from your current one.");
      return;
    }

    changePassword.mutate(
      {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      },
      {
        onSuccess: () => {
          setPasswords({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          });
          toast.info("Password updated. Signing out for your security.");
          logout.mutate();
        },
        onError: (error) =>
          setPasswordError(
            mutationMessage(error, "Could not update your password.")
          ),
      }
    );
  };

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header>
        <p className="text-sm font-medium uppercase tracking-wide text-violet-300">
          Account
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-400">
          Manage your account security, profile privacy, and in-app alerts.
        </p>
      </header>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-violet-500/15 p-2.5 text-violet-200">
            <UserRound size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold text-white">Account information</h2>
            <p className="mt-1 text-sm text-gray-400">
              Your sign-in details and account type.
            </p>
          </div>
        </div>
        <dl className="mt-5 grid gap-4 border-t border-[#393044] pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              Name
            </dt>
            <dd className="mt-1 text-sm text-gray-200">{account.name}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              Email
            </dt>
            <dd className="mt-1 break-all text-sm text-gray-200">
              {account.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              Account type
            </dt>
            <dd className="mt-1 text-sm capitalize text-gray-200">
              {account.role}
            </dd>
          </div>
        </dl>
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-sky-500/10 p-2.5 text-sky-200">
              <Eye size={20} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold text-white">Profile privacy</h2>
              <p className="mt-1 text-sm text-gray-400">
                Control the public visibility of your community profile.
              </p>
            </div>
          </div>
          <Link
            href="/profile"
            className="rounded-xl border border-[#393044] px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-white"
          >
            Edit profile privacy
          </Link>
        </div>
        <dl className="mt-5 grid gap-4 border-t border-[#393044] pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              Profile visibility
            </dt>
            <dd className="mt-1 text-sm capitalize text-gray-200">
              {profilePrivacy.visibility}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-gray-500">
              Email on public profile
            </dt>
            <dd className="mt-1 text-sm text-gray-200">
              {profilePrivacy.showEmail ? "Shown" : "Hidden"}
            </dd>
          </div>
        </dl>
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-emerald-500/10 p-2.5 text-emerald-200">
            <Bell size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold text-white">In-app notifications</h2>
            <p className="mt-1 text-sm text-gray-400">
              Choose which activity creates new alerts in your notification
              center. Existing alerts are not removed.
            </p>
          </div>
        </div>
        <form onSubmit={savePreferences} className="mt-5">
          <div className="divide-y divide-[#393044] border-y border-[#393044]">
            {preferenceOptions.map((option) => (
              <label
                key={option.key}
                className="flex cursor-pointer items-center justify-between gap-4 py-4"
              >
                <span>
                  <span className="block text-sm font-medium text-gray-200">
                    {option.label}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500">
                    {option.description}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={Boolean(preferences[option.key])}
                  onChange={(event) =>
                    setEditedPreferences((current) => ({
                      ...(current || preferences),
                      [option.key]: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 shrink-0 accent-violet-500"
                />
              </label>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/notifications"
              className="text-sm text-violet-300 hover:text-violet-200"
            >
              Open notification center
            </Link>
            <button
              type="submit"
              disabled={
                !hasPreferenceChanges || updatePreferences.isPending
              }
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {updatePreferences.isPending ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              Save preferences
            </button>
          </div>
        </form>
      </section>

      <section className={`${panelClass} p-5 sm:p-6`}>
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-500/10 p-2.5 text-amber-200">
            <LockKeyhole size={20} aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold text-white">Change password</h2>
            <p className="mt-1 text-sm text-gray-400">
              Changing your password signs out your active sessions.
            </p>
          </div>
        </div>
        <form
          onSubmit={submitPassword}
          className="mt-5 grid gap-4 border-t border-[#393044] pt-5 sm:grid-cols-2"
        >
          <label className="space-y-2 text-sm text-gray-300">
            Current password
            <input
              type="password"
              autoComplete="current-password"
              value={passwords.currentPassword}
              onChange={(event) => {
                setPasswordError("");
                setPasswords((current) => ({
                  ...current,
                  currentPassword: event.target.value,
                }));
              }}
              maxLength={128}
              required
              className={inputClass}
            />
          </label>
          <div className="hidden sm:block" />
          <label className="space-y-2 text-sm text-gray-300">
            New password
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.newPassword}
              onChange={(event) => {
                setPasswordError("");
                setPasswords((current) => ({
                  ...current,
                  newPassword: event.target.value,
                }));
              }}
              minLength={8}
              maxLength={128}
              required
              className={inputClass}
            />
          </label>
          <label className="space-y-2 text-sm text-gray-300">
            Confirm new password
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.confirmPassword}
              onChange={(event) => {
                setPasswordError("");
                setPasswords((current) => ({
                  ...current,
                  confirmPassword: event.target.value,
                }));
              }}
              minLength={8}
              maxLength={128}
              required
              className={inputClass}
            />
          </label>
          {passwordError && (
            <p
              role="alert"
              className="text-sm text-red-300 sm:col-span-2"
            >
              {passwordError}
            </p>
          )}
          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              disabled={
                changePassword.isPending ||
                logout.isPending ||
                !passwords.currentPassword ||
                passwords.newPassword.length < 8 ||
                !passwords.confirmPassword
              }
              className="inline-flex items-center gap-2 rounded-xl border border-[#393044] px-4 py-2.5 text-sm font-medium text-gray-200 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {changePassword.isPending || logout.isPending ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <KeyRound size={16} />
              )}
              Update password
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
