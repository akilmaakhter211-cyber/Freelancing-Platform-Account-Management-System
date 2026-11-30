"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, KeyRound, LayoutDashboard, MailCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";

export default function ForgotPasswordPage() {
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data) => {
    setSubmitError("");
    try {
      await authService.forgotPassword(data);
      setSuccess(true);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "We could not send a reset link right now. Please try again."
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
                <MailCheck size={26} aria-hidden="true" />
              </span>
              <h1 className="mt-6 text-2xl font-bold">Check your inbox</h1>
              <p className="mt-3 text-sm leading-6 text-gray-400">
                If an account exists for that email, we&apos;ll send a password
                reset link shortly. Please check your spam folder too.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="mt-6 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
              >
                Send another reset link
              </button>
            </div>
          ) : (
            <>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                <KeyRound size={25} aria-hidden="true" />
              </span>
              <div className="mt-5 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  Account recovery
                </p>
                <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Forgot your password?
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Enter the email linked to your account and we&apos;ll send you
                  a secure reset link.
                </p>
              </div>

              <form className="mt-7 space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email address
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "forgot-email-error" : undefined}
                    {...register("email")}
                    className="w-full rounded-xl border border-gray-700 bg-[#09090f] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                  />
                  {errors.email && (
                    <p
                      id="forgot-email-error"
                      className="mt-2 text-sm text-red-400"
                      role="alert"
                    >
                      {errors.email.message}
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
                  {isSubmitting ? "Sending link..." : "Send reset link"}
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
