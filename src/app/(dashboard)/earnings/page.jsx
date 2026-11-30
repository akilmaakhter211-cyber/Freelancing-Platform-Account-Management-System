"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CircleDollarSign,
  Clock3,
  LoaderCircle,
  ReceiptText,
  X,
} from "lucide-react";
import {
  usePaymentDetails,
  usePaymentHistory,
} from "@/hooks/queries/payment-queries";

const pageSize = 10;

const statusStyles = {
  paid: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-300",
  failed: "border-red-500/20 bg-red-500/10 text-red-300",
};

function formatMoney(amountMinor, currency) {
  const amount = (amountMinor || 0) / 100;
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function DetailDialog({ paymentId, onClose, role }) {
  const paymentQuery = usePaymentDetails(paymentId);
  const payment = paymentQuery.data;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-detail-title"
        className="w-full max-w-lg rounded-2xl border border-[#393044] bg-[#171421] p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-violet-300">
              Transaction details
            </p>
            <h2
              id="payment-detail-title"
              className="mt-1 text-xl font-semibold text-white"
            >
              Payment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment details"
            className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {paymentQuery.isLoading ? (
          <div className="flex justify-center py-10">
            <LoaderCircle
              className="animate-spin text-violet-300"
              size={25}
            />
          </div>
        ) : paymentQuery.isError ? (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-200"
          >
            {paymentQuery.error?.response?.data?.message ||
              paymentQuery.error?.message ||
              "Could not load payment details."}
          </p>
        ) : payment ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#393044] bg-[#100E17] p-4">
              <p className="text-sm text-gray-400">{payment.projectTitle}</p>
              <p className="mt-1 font-medium text-white">
                Milestone {payment.milestoneSequence || ""}:{" "}
                {payment.milestoneTitle}
              </p>
              <p className="mt-3 text-2xl font-bold text-white">
                {formatMoney(payment.amountMinor, payment.currency)}
              </p>
            </div>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-gray-500">Status</dt>
                <dd className="mt-1 capitalize text-gray-200">
                  {payment.status}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">
                  {role === "client" ? "Freelancer" : "Client"}
                </dt>
                <dd className="mt-1 text-gray-200">{payment.counterparty}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Created</dt>
                <dd className="mt-1 text-gray-200">
                  {formatDate(payment.createdAt)}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Paid</dt>
                <dd className="mt-1 text-gray-200">
                  {formatDate(payment.paidAt)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-gray-500">Payment reference</dt>
                <dd className="mt-1 break-all font-mono text-xs text-gray-300">
                  {payment.id}
                </dd>
              </div>
            </dl>
            <p className="text-xs leading-5 text-gray-500">
              This record shows milestone payment status. It is not a payout
              receipt or a withdrawable balance.
            </p>
            {payment.isDemo && (
              <p className="rounded-lg border border-violet-400/20 bg-violet-400/10 px-3 py-2 text-xs text-violet-100">
                Demo record — this transaction was seeded for local exploration
                and was not processed by Stripe.
              </p>
            )}
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default function EarningsPage() {
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedPaymentId, setSelectedPaymentId] = useState("");
  const historyQuery = usePaymentHistory(
    { page, limit: pageSize, status },
    true
  );
  const data = historyQuery.data;
  const payments = data?.payments || [];
  const totals = data?.totals || [];
  const pages = Math.max(1, data?.pagination?.pages || 1);
  const isFreelancer = data?.role === "freelancer";

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header className="flex items-start gap-3">
        <div className="rounded-xl bg-violet-500/15 p-3 text-violet-200">
          <CircleDollarSign size={23} aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">
            {isFreelancer ? "Earnings" : "Project spend"}
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {isFreelancer
              ? "Track recorded milestone payments for your projects."
              : "Review each project charge by freelancer, project, milestone, amount, and payment date."}
          </p>
        </div>
      </header>

      <div
        className="rounded-xl border border-amber-400/20 bg-amber-500/[0.06] p-4 text-sm leading-6 text-amber-100/80"
        role="note"
      >
        These totals reflect milestone payment records only. FreelanceHub does
        not currently process freelancer payouts or provide a withdrawable
        balance through Stripe Connect.
      </div>

      {historyQuery.isLoading ? (
        <div className="flex min-h-40 items-center justify-center">
          <LoaderCircle className="animate-spin text-violet-300" size={27} />
        </div>
      ) : historyQuery.isError ? (
        <p
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200"
        >
          {historyQuery.error?.response?.data?.message ||
            historyQuery.error?.message ||
            "Could not load payment history."}
        </p>
      ) : (
        <>
          {totals.length > 0 && (
            <div className="space-y-4">
              {totals.map((summary) => (
                <section
                  key={`${summary.currency}:${summary.isDemo ? "demo" : "actual"}`}
                  aria-label={`${summary.currency} ${summary.isDemo ? "demo" : "actual"} payment totals`}
                >
                  <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {summary.currency} {summary.isDemo ? "demo" : "payment"} summary
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <SummaryCard
                      label={`${summary.isDemo ? "Demo " : ""}${
                        isFreelancer ? "Paid milestone value" : "Paid project spend"
                      }`}
                      amount={summary.paidMinor}
                      currency={summary.currency}
                      count={summary.paidCount}
                      icon={ArrowUpRight}
                      iconClass="text-emerald-300"
                    />
                    <SummaryCard
                      label={`${summary.isDemo ? "Demo " : ""}Pending payments`}
                      amount={summary.pendingMinor}
                      currency={summary.currency}
                      count={summary.pendingCount}
                      icon={Clock3}
                      iconClass="text-amber-300"
                    />
                    <SummaryCard
                      label={`${summary.isDemo ? "Demo " : ""}Failed payments`}
                      amount={summary.failedMinor}
                      currency={summary.currency}
                      count={summary.failedCount}
                      icon={ArrowDownRight}
                      iconClass="text-red-300"
                    />
                  </div>
                </section>
              ))}
            </div>
          )}

          <section className="overflow-hidden rounded-2xl border border-[#393044] bg-[#171421]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#393044] p-4 sm:px-5">
              <div>
                <h2 className="font-semibold text-white">
                  Milestone transactions
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {data?.pagination?.total || 0} transaction
                  {data?.pagination?.total === 1 ? "" : "s"}
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm text-gray-400">
                Status
                <select
                  value={status}
                  onChange={(event) => {
                    setStatus(event.target.value);
                    setPage(1);
                  }}
                  className="rounded-lg border border-[#393044] bg-[#100E17] px-3 py-2 text-sm text-white outline-none focus:border-violet-500"
                >
                  <option value="all">All</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </label>
            </div>

            {payments.length === 0 ? (
              <div className="p-8 text-center">
                <ReceiptText
                  size={28}
                  className="mx-auto text-violet-300"
                  aria-hidden="true"
                />
                <p className="mt-3 font-medium text-gray-200">
                  No transactions found
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Payment records will appear here as milestone checkouts are
                  created.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-[#100E17] text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-3 font-medium">Project</th>
                      <th className="px-5 py-3 font-medium">Milestone</th>
                      <th className="px-5 py-3 font-medium">
                        {isFreelancer ? "Client" : "Freelancer"}
                      </th>
                      <th className="px-5 py-3 font-medium">Amount</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                      <th className="px-5 py-3 font-medium">Paid / created</th>
                      <th className="px-5 py-3 text-right font-medium">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#393044]">
                    {payments.map((payment) => (
                      <tr key={payment.id} className="text-gray-300">
                        <td className="px-5 py-4 font-medium text-white">
                          {payment.projectTitle}
                        </td>
                        <td className="px-5 py-4">
                          {payment.milestoneTitle}
                        </td>
                        <td className="px-5 py-4">
                          {payment.counterparty}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium">
                          {formatMoney(payment.amountMinor, payment.currency)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full border px-2.5 py-1 text-xs capitalize ${
                              statusStyles[payment.status] ||
                              "border-gray-500/20 bg-gray-500/10 text-gray-300"
                            }`}
                          >
                            {payment.status}
                          </span>
                          {payment.isDemo && (
                            <span className="ml-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-2 py-1 text-[10px] font-medium text-violet-200">
                              Demo
                            </span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-gray-400">
                          {formatDate(payment.paidAt || payment.createdAt)}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedPaymentId(payment.id)}
                            className="rounded-lg px-2 py-1.5 text-violet-200 hover:bg-violet-500/10"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {pages > 1 && (
              <nav
                className="flex items-center justify-between border-t border-[#393044] px-4 py-3"
                aria-label="Payment history pages"
              >
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1 || historyQuery.isFetching}
                  className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-gray-300 hover:bg-white/5 disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-500">
                  Page {page} of {pages}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPage((current) => Math.min(pages, current + 1))
                  }
                  disabled={page >= pages || historyQuery.isFetching}
                  className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-gray-300 hover:bg-white/5 disabled:opacity-50"
                >
                  Next
                </button>
              </nav>
            )}
          </section>
        </>
      )}

      {selectedPaymentId && (
        <DetailDialog
          paymentId={selectedPaymentId}
          role={data?.role}
          onClose={() => setSelectedPaymentId("")}
        />
      )}
    </main>
  );
}

function SummaryCard({
  label,
  amount,
  currency,
  count,
  icon: Icon,
  iconClass,
}) {
  return (
    <article className="rounded-2xl border border-[#393044] bg-[#171421] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-gray-500">{label}</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {formatMoney(amount, currency)}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {count} transaction{count === 1 ? "" : "s"}
          </p>
        </div>
        <Icon size={18} className={iconClass} aria-hidden="true" />
      </div>
    </article>
  );
}
