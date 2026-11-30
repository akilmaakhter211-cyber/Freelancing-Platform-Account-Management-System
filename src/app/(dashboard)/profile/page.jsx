"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowLeft, Save, UserRound } from "lucide-react";
import { toast } from "sonner";
import { useMyProfile } from "@/hooks/queries/profile-queries";
import { useUpdateMyProfile } from "@/hooks/mutations/profile-mutations";
import { profileFormSchema } from "@/schemas/profile.schema";

const inputClass =
  "w-full rounded-xl border border-gray-700 bg-[#211d2c] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-violet-500";

function FormField({
  label,
  name,
  register,
  errors,
  type = "text",
  ...props
}) {
  const error = errors[name];

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">
        {label}
      </label>
      <input
        id={name}
        type={type}
        className={inputClass}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        {...register(name)}
        {...props}
      />
      {error && (
        <p id={`${name}-error`} className="text-xs text-red-400" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}

function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function createFormValues(response) {
  const { user, profile } = response.data;

  return {
    fullName:
      profile.fullName ||
      `${user.firstName} ${user.lastName}`.trim(),
    professionalTitle: profile.professionalTitle || "",
    bio: profile.bio || "",
    skills: (profile.skills || []).join(", "),
    categories: (profile.categories || []).join(", "),
    experienceYears: String(profile.experienceYears || ""),
    hourlyRate:
      profile.hourlyRateMinor > 0
        ? (profile.hourlyRateMinor / 100).toFixed(2)
        : "",
    currency: profile.currency || "USD",
    languages: (profile.languages || []).join(", "),
    location: profile.location || "",
    availability: profile.availability || "available",
    profilePictureUrl: profile.profilePictureUrl || "",
    coverImageUrl: profile.coverImageUrl || "",
    website: profile.socialLinks?.website || "",
    linkedIn: profile.socialLinks?.linkedIn || "",
    github: profile.socialLinks?.github || "",
    visibility: profile.visibility || "public",
    showEmail: Boolean(profile.showEmail),
  };
}

function createUpdatePayload(values) {
  return {
    fullName: values.fullName,
    professionalTitle: values.professionalTitle,
    bio: values.bio,
    skills: splitList(values.skills),
    categories: splitList(values.categories),
    experienceYears: Number(values.experienceYears || 0),
    hourlyRateMinor: Math.round(Number(values.hourlyRate || 0) * 100),
    currency: values.currency.toUpperCase(),
    languages: splitList(values.languages),
    location: values.location,
    availability: values.availability,
    profilePictureUrl: values.profilePictureUrl,
    coverImageUrl: values.coverImageUrl,
    socialLinks: {
      website: values.website,
      linkedIn: values.linkedIn,
      github: values.github,
    },
    visibility: values.visibility,
    showEmail: values.showEmail,
  };
}

export default function ProfilePage() {
  const [saveError, setSaveError] = useState("");
  const profileQuery = useMyProfile();
  const updateProfile = useUpdateMyProfile();
  const defaultValues = useMemo(
    () => ({
      fullName: "",
      professionalTitle: "",
      bio: "",
      skills: "",
      categories: "",
      experienceYears: "",
      hourlyRate: "",
      currency: "USD",
      languages: "",
      location: "",
      availability: "available",
      profilePictureUrl: "",
      coverImageUrl: "",
      website: "",
      linkedIn: "",
      github: "",
      visibility: "public",
      showEmail: false,
    }),
    []
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
  });

  useEffect(() => {
    if (profileQuery.data) {
      reset(createFormValues(profileQuery.data));
    }
  }, [profileQuery.data, reset]);

  const onSubmit = async (values) => {
    setSaveError("");

    try {
      const response = await updateProfile.mutateAsync(
        createUpdatePayload(values)
      );
      reset(createFormValues({ ...profileQuery.data, data: {
        ...profileQuery.data.data,
        profile: response.data.profile,
      } }));
      toast.success(response.message || "Profile saved");
    } catch (error) {
      setSaveError(
        error.response?.data?.message ||
          "Could not save your profile. Please try again."
      );
    }
  };

  if (profileQuery.isLoading) {
    return (
      <div className="rounded-2xl border border-[#393044] bg-[#171421] p-8 text-center text-gray-400">
        Loading your profile...
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-[#171421] p-8 text-center">
        <p className="text-red-400">
          {profileQuery.error.response?.data?.message ||
            "Could not load your profile."}
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block text-sm text-violet-300 hover:text-violet-200"
        >
          Return to login
        </Link>
      </div>
    );
  }

  const role = profileQuery.data.data.user.role;

  return (
    <div className="mx-auto max-w-4xl space-y-6 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
          <h1 className="text-2xl font-bold">My Profile</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage the professional details people see on FreelanceHub.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-[#393044] bg-[#171421] px-4 py-2 text-sm text-violet-200">
          <UserRound size={16} />
          {role === "freelancer" ? "Freelancer" : "Client"}
        </div>
      </div>
<p className="text-sm text-yellow-400">
  Form Changed: {String(isDirty)}
</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-7">
          <h2 className="text-lg font-semibold">Profile information</h2>
          <p className="mt-1 text-sm text-gray-400">
            Keep your name and professional details up to date.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField
              label="Full name"
              name="fullName"
              register={register}
              errors={errors}
              autoComplete="name"
            />
            <FormField
              label="Professional title"
              name="professionalTitle"
              register={register}
              errors={errors}
              placeholder="e.g. Full-stack developer"
            />
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="bio" className="block text-sm font-medium text-gray-300">
                Biography
              </label>
              <textarea
                id="bio"
                rows={5}
                maxLength={2000}
                className={`${inputClass} resize-y`}
                placeholder="Tell clients about your experience and the work you do."
                aria-invalid={Boolean(errors.bio)}
                {...register("bio")}
              />
              {errors.bio && (
                <p className="text-xs text-red-400" role="alert">
                  {errors.bio.message}
                </p>
              )}
            </div>
            <FormField
              label="Skills (comma-separated)"
              name="skills"
              register={register}
              errors={errors}
              placeholder="React, Node.js, UI Design"
            />
            <FormField
              label="Service categories (comma-separated)"
              name="categories"
              register={register}
              errors={errors}
              placeholder="Web Development, UI/UX Design"
            />
            <FormField
              label="Languages (comma-separated)"
              name="languages"
              register={register}
              errors={errors}
              placeholder="English, Bengali"
            />
            <FormField
              label="Years of experience"
              name="experienceYears"
              register={register}
              errors={errors}
              type="number"
              min="0"
              max="70"
              step="1"
            />
            <FormField
              label="Hourly rate"
              name="hourlyRate"
              register={register}
              errors={errors}
              type="number"
              min="0"
              max="1000000"
              step="0.01"
              placeholder="0.00"
            />
            <FormField
              label="Currency (ISO code)"
              name="currency"
              register={register}
              errors={errors}
              maxLength={3}
              placeholder="USD"
            />
            <FormField
              label="Location"
              name="location"
              register={register}
              errors={errors}
              placeholder="City, Country"
            />
            <div className="space-y-2">
              <label htmlFor="availability" className="block text-sm font-medium text-gray-300">
                Availability
              </label>
              <select
                id="availability"
                className={inputClass}
                {...register("availability")}
              >
                <option value="available">Available</option>
                <option value="limited">Limited availability</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-7">
          <h2 className="text-lg font-semibold">Images and links</h2>
          <p className="mt-1 text-sm text-gray-400">
            Add image URLs and professional links. Upload cover and profile photos directly from your community profile.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField
              label="Profile picture URL"
              name="profilePictureUrl"
              register={register}
              errors={errors}
              type="url"
              placeholder="https://example.com/photo.jpg"
            />
            <FormField
              label="Cover image URL"
              name="coverImageUrl"
              register={register}
              errors={errors}
              type="url"
              placeholder="https://example.com/cover.jpg"
            />
            <FormField
              label="Website"
              name="website"
              register={register}
              errors={errors}
              type="url"
              placeholder="https://example.com"
            />
            <FormField
              label="LinkedIn"
              name="linkedIn"
              register={register}
              errors={errors}
              type="url"
              placeholder="https://linkedin.com/in/username"
            />
            <FormField
              label="GitHub"
              name="github"
              register={register}
              errors={errors}
              type="url"
              placeholder="https://github.com/username"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-7">
          <h2 className="text-lg font-semibold">Privacy</h2>
          <p className="mt-1 text-sm text-gray-400">
            Control whether your profile and contact email are visible publicly.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="visibility" className="block text-sm font-medium text-gray-300">
                Profile visibility
              </label>
              <select
                id="visibility"
                className={inputClass}
                {...register("visibility")}
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-3 self-end rounded-xl border border-[#393044] bg-[#211d2c] p-4 text-sm text-gray-300">
              <input
                type="checkbox"
                className="h-4 w-4 accent-violet-600"
                {...register("showEmail")}
              />
              Show my email on my public profile
            </label>
          </div>
        </section>

        {saveError && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300" role="alert">
            {saveError}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!isDirty || updateProfile.isPending}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={17} />
            {updateProfile.isPending ? "Saving profile..." : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
