"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  LayoutDashboard,
  LockKeyhole,
  Mail,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { registerSchema } from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";

const benefits = [
  "Find great projects and talented people",
  "Keep work, messages, and payments in one place",
  "Switch between client and freelancer modes anytime",
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      role: "freelancer",
      terms: false,
    },
  });
  const selectedRole = useWatch({ control, name: "role" });

  const onSubmit = async (data) => {
    setSubmitError("");

    try {
      const response = await authService.register(data);
      toast.success(response.message || "Account created. You can now sign in.");
      router.replace("/login");
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Unable to create your account. Please try again."
      );
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090f] px-4 py-8 text-white sm:px-6 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-violet-700/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-36 h-[480px] w-[480px] rounded-full bg-blue-600/10 blur-[140px]"
      />

      <div className="relative z-10 w-full max-w-6xl">
        <Link
          href="/"
          className="mb-6 flex items-center justify-center gap-2.5 lg:hidden"
        >
          <span className="rounded-xl bg-violet-600 p-2 text-white">
            <LayoutDashboard size={21} aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight">
            Freelance<span className="text-violet-400">Hub</span>
          </span>
        </Link>

        <div className="grid overflow-hidden rounded-[28px] border border-white/10 bg-[#12111a] shadow-2xl shadow-black/40 lg:grid-cols-[0.88fr_1.12fr]">
          <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-950/90 via-[#171426] to-[#111323] p-10 lg:flex xl:p-12">
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-violet-300/10"
            />
            <div
              aria-hidden="true"
              className="absolute right-8 top-20 h-36 w-36 rounded-full bg-violet-400/10 blur-3xl"
            />

            <div className="relative">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="rounded-xl bg-violet-600 p-2 text-white">
                  <LayoutDashboard size={22} aria-hidden="true" />
                </span>
                <span className="text-xl font-bold tracking-tight">
                  Freelance<span className="text-violet-300">Hub</span>
                </span>
              </Link>

              <div className="mt-20">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs font-medium text-violet-200">
                  <Sparkles size={14} aria-hidden="true" />
                  Your next chapter starts here
                </span>
                <h1 className="mt-6 max-w-md text-4xl font-bold leading-tight tracking-tight xl:text-[46px]">
                  Make great work happen.
                </h1>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-gray-300/80">
                  Build your freelance business or find the right people to
                  bring your next big idea to life.
                </p>
              </div>
            </div>

            <div className="relative mt-14 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-6 text-gray-300">{benefit}</p>
                </div>
              ))}
            </div>
          </aside>

          <section className="px-5 py-8 sm:px-9 sm:py-10 lg:px-11 xl:px-14 xl:py-12">
            <div className="mx-auto max-w-xl">
              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                  Get started for free
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-[34px]">
                  Create your account
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Join FreelanceHub and make your next move.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <fieldset>
                  <legend className="mb-2.5 text-sm font-medium text-gray-200">
                    I want to join as a...
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                        selectedRole === "freelancer"
                          ? "border-violet-400 bg-violet-500/10 ring-1 ring-violet-400/30"
                          : "border-white/10 bg-white/[0.025] hover:border-white/20"
                      }`}
                    >
                      <input
                        type="radio"
                        value="freelancer"
                        {...register("role")}
                        className="sr-only"
                      />
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                        <BriefcaseBusiness size={19} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          Freelancer
                        </span>
                        <span className="mt-0.5 block text-xs text-gray-400">
                          Find work
                        </span>
                      </span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                        selectedRole === "client"
                          ? "border-violet-400 bg-violet-500/10 ring-1 ring-violet-400/30"
                          : "border-white/10 bg-white/[0.025] hover:border-white/20"
                      }`}
                    >
                      <input
                        type="radio"
                        value="client"
                        {...register("role")}
                        className="sr-only"
                      />
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
                        <UsersRound size={19} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">
                          Client
                        </span>
                        <span className="mt-0.5 block text-xs text-gray-400">
                          Hire talent
                        </span>
                      </span>
                    </label>
                  </div>
                  {errors.role && (
                    <p className="mt-2 text-sm text-red-400" role="alert">
                      {errors.role.message}
                    </p>
                  )}
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      First name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      autoComplete="given-name"
                      placeholder="Jane"
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={
                        errors.firstName ? "firstName-error" : undefined
                      }
                      {...register("firstName")}
                      className="w-full rounded-xl border border-gray-700 bg-[#09090f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                    />
                    {errors.firstName && (
                      <p
                        id="firstName-error"
                        className="mt-1.5 text-xs text-red-400"
                        role="alert"
                      >
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      Last name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Smith"
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={
                        errors.lastName ? "lastName-error" : undefined
                      }
                      {...register("lastName")}
                      className="w-full rounded-xl border border-gray-700 bg-[#09090f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                    />
                    {errors.lastName && (
                      <p
                        id="lastName-error"
                        className="mt-1.5 text-xs text-red-400"
                        role="alert"
                      >
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      {...register("email")}
                      className="w-full rounded-xl border border-gray-700 bg-[#09090f] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                    />
                  </div>
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 8 characters"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? "password-error" : undefined
                      }
                      {...register("password")}
                      className="w-full rounded-xl border border-gray-700 bg-[#09090f] py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-violet-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-500 transition hover:text-violet-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} aria-hidden="true" />
                      ) : (
                        <Eye size={17} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="password-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-gray-400">
                    <input
                      type="checkbox"
                      {...register("terms")}
                      className="mt-0.5 h-4 w-4 rounded border-gray-600 bg-[#09090f] accent-violet-500"
                    />
                    <span>
                      I agree to the Terms &amp; Conditions.
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.terms.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    role="alert"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Creating your account..." : "Create account"}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <CheckCircle2
                  size={15}
                  className="text-emerald-400"
                  aria-hidden="true"
                />
                Your information is protected and never shared.
              </div>

              <p className="mt-7 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-violet-300 transition hover:text-violet-200"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
