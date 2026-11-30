"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, KeyRound, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";

export default function ResetPasswordForm({ token }) {
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async ({ password }) => {
    setSubmitError("");
    try {
      await authService.resetPassword({ token, password });
      setSuccess(true);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "This reset link may have expired. Request a new one and try again."
      );
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090f] px-5 py-12 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-violet-700/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-32 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-9 flex items-center justify-center gap-2.5"
        >
          <span className="rounded-xl bg-violet-600 p-2 text-white">
            <LayoutDashboard size={22} aria-hidden="true" />
          </span>
          <span className="text-2xl font-bold tracking-tight">
            Freelance<span className="text-violet-400">Hub</span>
          </span>
        </Link>

        <section className="rounded-3xl border border-white/10 bg-[#14131d] p-7 shadow-2xl shadow-black/30 sm:p-9">
          {success ? (
            <div className="text-center" role="status">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <CheckCircle2 size={26} aria-hidden="true" />
              </span>
              <h1 className="mt-6 text-2xl font-bold">Password updated</h1>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                Your password has been changed. Sign in with your new password.
              </p>
              <Link
                href="/login"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
              >
                Continue to sign in
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : !token ? (
            <div className="text-center" role="alert">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-300">
                <KeyRound size={25} aria-hidden="true" />
              </span>
              <h1 className="mt-6 text-2xl font-bold">Reset link is missing</h1>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                Request a new password reset link to continue.
              </p>
              <Link
                href="/forgot-password"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold transition hover:bg-violet-500"
              >
                Request a new link
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                <KeyRound size={25} aria-hidden="true" />
              </span>
              <div className="mt-5 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  Secure your account
                </p>
                <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Create a new password
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Choose a new password with at least 8 characters.
                </p>
              </div>

              <form className="mt-7 space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <div>
                  <label
                    htmlFor="new-password"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    New password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "new-password-error" : undefined}
                    {...register("password")}
                    className="w-full rounded-xl border border-gray-700 bg-[#09090f] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                  />
                  {errors.password && (
                    <p
                      id="new-password-error"
                      className="mt-2 text-sm text-red-400"
                      role="alert"
                    >
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="confirm-password"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Confirm new password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword ? "confirm-password-error" : undefined
                    }
                    {...register("confirmPassword")}
                    className="w-full rounded-xl border border-gray-700 bg-[#09090f] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                  />
                  {errors.confirmPassword && (
                    <p
                      id="confirm-password-error"
                      className="mt-2 text-sm text-red-400"
                      role="alert"
                    >
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p className="text-sm text-red-400" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Updating password..." : "Update password"}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            </>
          )}

          <Link
            href="/login"
            className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to sign in
          </Link>
        </section>
      </div>
    </main>
  );
}
