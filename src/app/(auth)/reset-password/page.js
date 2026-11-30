import { Suspense } from "react";
import ResetPasswordForm from "./reset-password-form";

export default function ResetPasswordPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#09090f] px-5 text-sm text-gray-400">
          Loading password reset...
        </main>
      }
    >
      <ResetPasswordRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordRoute({ searchParams }) {
  const params = await searchParams;
  const token = typeof params?.token === "string" ? params.token : "";

  return <ResetPasswordForm token={token} />;
}
