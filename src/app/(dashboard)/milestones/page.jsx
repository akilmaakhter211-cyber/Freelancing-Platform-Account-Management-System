"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, CreditCard, Plus, Workflow } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useWorkflowProjects } from "@/hooks/queries/marketplace-workflow-queries";
import { useProjectMilestones } from "@/hooks/queries/milestone-queries";
import {
  useMilestoneAction,
  useMilestoneCheckout,
  useProposeMilestones,
  useReviewMilestonePlan,
} from "@/hooks/mutations/milestone-mutations";

const panelClass = "rounded-2xl border border-[#393044] bg-[#171421] p-5";
const inputClass =
  "w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500";

function currencyDigits(currency) {
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency,
    }).resolvedOptions().maximumFractionDigits;
  } catch {
    return 2;
  }
}

function formatMinor(amountMinor, currency) {
  const digits = currencyDigits(currency);
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
  }).format(amountMinor / 10 ** digits);
}

function parseAmount(value, currency) {
  if (!/^\d+(\.\d+)?$/.test(value)) {
    return null;
  }
  const digits = currencyDigits(currency);
  const [whole, fraction = ""] = value.split(".");
  if (fraction.length > digits) {
    return null;
  }
  const factor = 10 ** digits;
  const fractionMinor = Number((fraction + "0".repeat(digits)).slice(0, digits) || 0);
  const amount = Number(whole) * factor + fractionMinor;
  return Number.isSafeInteger(amount) ? amount : null;
}

function getErrorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
}

export default function MilestonesPage() {
  return (
    <Suspense
      fallback={
        <p className="py-10 text-center text-[#A1A1AA]">
          Loading milestones…
        </p>
      }
    >
      <MilestonesContent />
    </Suspense>
  );
}

function ProposalForm({ currency, onSubmit, isPending }) {
  const [milestones, setMilestones] = useState([
    { title: "", description: "", amount: "", dueAt: "" },
  ]);
  const [error, setError] = useState("");

  const updateMilestone = (index, field, value) => {
    setMilestones((current) =>
      current.map((milestone, itemIndex) =>
        itemIndex === index ? { ...milestone, [field]: value } : milestone
      )
    );
  };

  const submit = async (event) => {
    event.preventDefault();
    const prepared = milestones.map((milestone) => ({
      title: milestone.title.trim(),
      description: milestone.description.trim(),
      amountMinor: parseAmount(milestone.amount, currency),
      dueAt: milestone.dueAt
        ? new Date(`${milestone.dueAt}T00:00:00.000Z`).toISOString()
        : null,
    }));

    if (prepared.some((milestone) => !milestone.amountMinor)) {
      setError("Enter a valid milestone amount for every item.");
      return;
    }

    setError("");
    try {
      await onSubmit(prepared);
      setMilestones([{ title: "", description: "", amount: "", dueAt: "" }]);
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <form onSubmit={submit} className={`${panelClass} space-y-4`}>
      <div>
        <h3 className="font-semibold text-white">Propose milestone plan</h3>
        <p className="mt-1 text-xs text-[#A1A1AA]">
          The total must equal the project budget. The client must approve this
          plan before payments can begin.
        </p>
      </div>
      {milestones.map((milestone, index) => (
        <fieldset
          key={index}
          className="space-y-3 rounded-xl border border-[#393044] p-4"
        >
          <div className="flex items-center justify-between">
            <legend className="text-sm font-medium text-violet-200">
              Milestone {index + 1}
            </legend>
            {milestones.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setMilestones((current) =>
                    current.filter((_item, itemIndex) => itemIndex !== index)
                  )
                }
                className="text-xs text-red-300 hover:text-red-200"
              >
                Remove
              </button>
            )}
          </div>
          <input
            required
            minLength={3}
            maxLength={100}
            placeholder="Milestone title"
            value={milestone.title}
            onChange={(event) =>
              updateMilestone(index, "title", event.target.value)
            }
            className={inputClass}
          />
          <textarea
            required
            minLength={10}
            maxLength={2000}
            rows={3}
            placeholder="Describe the work and expected deliverable"
            value={milestone.description}
            onChange={(event) =>
              updateMilestone(index, "description", event.target.value)
            }
            className={inputClass}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs text-[#A1A1AA]">
              Amount ({currency})
              <input
                required
                type="number"
                min={String(1 / 10 ** currencyDigits(currency))}
                step={String(1 / 10 ** currencyDigits(currency))}
                value={milestone.amount}
                onChange={(event) =>
                  updateMilestone(index, "amount", event.target.value)
                }
                className={inputClass}
              />
            </label>
            <label className="space-y-1 text-xs text-[#A1A1AA]">
              Target date (optional)
              <input
                type="date"
                value={milestone.dueAt}
                onChange={(event) =>
                  updateMilestone(index, "dueAt", event.target.value)
                }
                className={inputClass}
              />
            </label>
          </div>
        </fieldset>
      ))}
      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={milestones.length >= 20}
          onClick={() =>
            setMilestones((current) => [
              ...current,
              { title: "", description: "", amount: "", dueAt: "" },
            ])
          }
          className="inline-flex items-center gap-2 rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8] disabled:opacity-50"
        >
          <Plus size={16} /> Add milestone
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {isPending ? "Sending proposal…" : "Send proposal"}
        </button>
      </div>
    </form>
  );
}

function SubmissionForm({ milestone, onSubmit, isPending }) {
  const [submissionNote, setSubmissionNote] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      await onSubmit({
        submissionNote,
        deliverableUrls: url.trim() ? [url.trim()] : [],
      });
      setSubmissionNote("");
      setUrl("");
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-3">
      {milestone.clientReviewNote && (
        <p className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-200">
          Client requested: {milestone.clientReviewNote}
        </p>
      )}
      <textarea
        required
        minLength={10}
        maxLength={2000}
        rows={3}
        value={submissionNote}
        onChange={(event) => setSubmissionNote(event.target.value)}
        placeholder="Describe the submitted work"
        className={inputClass}
      />
      <input
        type="url"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="Deliverable link (optional)"
        className={inputClass}
      />
      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
      >
        {isPending ? "Submitting…" : "Submit work"}
      </button>
    </form>
  );
}

function ReviewSubmission({ onApprove, onRequestRevision, isPending }) {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const requestRevision = async () => {
    try {
      setError("");
      await onRequestRevision(note);
      setNote("");
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <div className="mt-4 space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={isPending}
          onClick={onApprove}
          className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          Approve milestone
        </button>
      </div>
      <textarea
        minLength={5}
        maxLength={1000}
        rows={2}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Explain any changes needed"
        className={inputClass}
      />
      <button
        type="button"
        disabled={isPending || note.trim().length < 5}
        onClick={requestRevision}
        className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8] disabled:opacity-50"
      >
        Request revision
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function MilestonesContent() {
  const searchParams = useSearchParams();
  const projectsQuery = useWorkflowProjects();
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [pageError, setPageError] = useState("");
  const [pollPayment, setPollPayment] = useState(
    () => searchParams.get("payment") === "success"
  );
  const projects = useMemo(
    () =>
      projectsQuery.data?.data?.projects ||
      projectsQuery.data?.projects ||
      [],
    [projectsQuery.data]
  );
  const preferredProjectId = searchParams.get("project") || "";
  const activeProjectId =
    selectedProjectId || preferredProjectId || projects[0]?.id || "";
  const paymentStatus = searchParams.get("payment");
  const milestonesQuery = useProjectMilestones(
    activeProjectId,
    pollPayment
  );
  const proposalMutation = useProposeMilestones();
  const planMutation = useReviewMilestonePlan();
  const actionMutation = useMilestoneAction();
  const checkoutMutation = useMilestoneCheckout();
  const projectData = milestonesQuery.data?.project;
  const milestones = useMemo(
    () => milestonesQuery.data?.milestones || [],
    [milestonesQuery.data]
  );
  const totalMinor = useMemo(
    () => milestones.reduce((total, item) => total + item.amountMinor, 0),
    [milestones]
  );

  const paymentNotice =
    paymentStatus === "success"
      ? "Stripe returned from checkout. Payment is confirmed only after the signed webhook updates the milestone."
      : paymentStatus === "cancelled"
        ? "Checkout was cancelled; no payment was recorded."
        : "";

  useEffect(() => {
    if (!pollPayment) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setPollPayment(false), 30000);
    return () => window.clearTimeout(timeout);
  }, [pollPayment]);

  const runAction = async (action) => {
    setPageError("");
    try {
      return await action();
    } catch (error) {
      setPageError(getErrorMessage(error));
      throw error;
    }
  };

  const sendProposal = (items) =>
    runAction(() =>
      proposalMutation.mutateAsync({
        projectId: activeProjectId,
        milestones: items,
      })
    );

  const reviewPlan = (action, note) =>
    runAction(() =>
      planMutation.mutateAsync({ projectId: activeProjectId, action, note })
    );

  const performAction = (milestone, action, data = {}) =>
    runAction(() =>
      actionMutation.mutateAsync({
        milestoneId: milestone.id,
        milestoneProjectId: activeProjectId,
        action,
        data,
      })
    );

  const checkout = async (milestone) => {
    setPageError("");
    try {
      const result = await checkoutMutation.mutateAsync({
        milestoneId: milestone.id,
        milestoneProjectId: activeProjectId,
      });
      if (!result?.checkoutUrl) {
        throw new Error("Stripe did not return a checkout link.");
      }
      window.location.assign(result.checkoutUrl);
    } catch (error) {
      setPageError(getErrorMessage(error));
    }
  };

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <Workflow className="text-violet-300" size={25} />
            <h1 className="text-2xl font-bold text-white">Milestones</h1>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-[#A1A1AA]">
            Agree on deliverables, pay one milestone at a time through Stripe
            test Checkout, then track submissions and revisions.
          </p>
        </div>
        <div className="max-w-md rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-5 text-amber-100">
          Test-mode charges go to the platform account. This is not escrow and
          does not pay out to freelancers. Live payments, refunds, disputes, and
          Stripe Connect payouts are not enabled.
        </div>
      </header>

      {paymentNotice && (
        <div className="flex gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-100">
          <CreditCard size={18} className="mt-0.5 shrink-0" />
          <p>{paymentNotice}</p>
        </div>
      )}

      {pageError && (
        <div
          role="alert"
          className="flex gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{pageError}</p>
        </div>
      )}

      {projectsQuery.isLoading ? (
        <p className="py-8 text-center text-[#A1A1AA]">Loading projects…</p>
      ) : projectsQuery.isError ? (
        <p role="alert" className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200">
          {getErrorMessage(projectsQuery.error)}
        </p>
      ) : projects.length === 0 ? (
        <div className={`${panelClass} text-center text-sm text-[#A1A1AA]`}>
          Projects created from accepted hiring requests will appear here.
        </div>
      ) : (
        <label className="block max-w-xl space-y-2 text-sm text-[#A1A1AA]">
          Select a project
          <select
            value={activeProjectId}
            onChange={(event) => setSelectedProjectId(event.target.value)}
            className={inputClass}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title} — {project.status}
              </option>
            ))}
          </select>
        </label>
      )}

      {activeProjectId &&
        (milestonesQuery.isLoading ? (
          <p className="py-8 text-center text-[#A1A1AA]">Loading milestones…</p>
        ) : milestonesQuery.isError ? (
          <p role="alert" className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200">
            {getErrorMessage(milestonesQuery.error)}
          </p>
        ) : (
          projectData && (
            <section className="space-y-5">
              <div className={`${panelClass} flex flex-wrap items-center justify-between gap-4`}>
                <div>
                  <p className="text-xs uppercase tracking-wide text-violet-200">
                    Project
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    {projectData.title}
                  </h2>
                </div>
                <div className="text-sm text-[#D4D4D8]">
                  Budget:{" "}
                  <span className="font-semibold text-white">
                    {formatMinor(projectData.budgetMinor, projectData.currency)}
                  </span>
                  {milestones.length > 0 && (
                    <span className="ml-3 text-xs text-[#A1A1AA]">
                      Allocated: {formatMinor(totalMinor, projectData.currency)}
                    </span>
                  )}
                </div>
              </div>

              {projectData.milestonePlanChangesNote && (
                <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
                  Client requested changes: {projectData.milestonePlanChangesNote}
                </p>
              )}

              {projectData.actions?.canPropose && (
                <ProposalForm
                  currency={projectData.currency}
                  onSubmit={sendProposal}
                  isPending={proposalMutation.isPending}
                />
              )}

              {projectData.actions?.canApprovePlan && (
                <div className={`${panelClass} space-y-3`}>
                  <div>
                    <h3 className="font-semibold text-white">
                      Review the proposed plan
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Approving unlocks payment for the first milestone. Later
                      milestones stay locked until the previous work is approved.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={planMutation.isPending}
                      onClick={() =>
                        reviewPlan("approve-plan").catch(() => {})
                      }
                      className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      Approve plan
                    </button>
                    <RequestPlanChanges
                      isPending={planMutation.isPending}
                      onRequest={(note) => reviewPlan("request-changes", note)}
                    />
                  </div>
                </div>
              )}

              {milestones.length > 0 && (
                <div className="space-y-4">
                  {milestones.map((milestone) => (
                    <article key={milestone.id} className={panelClass}>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-sm font-semibold text-violet-200">
                            {milestone.sequence}
                          </span>
                          <div>
                            <h3 className="font-semibold text-white">
                              {milestone.title}
                            </h3>
                            <p className="mt-1 text-xs capitalize text-[#A1A1AA]">
                              {milestone.status.replaceAll("_", " ")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-white">
                            {formatMinor(milestone.amountMinor, milestone.currency)}
                          </p>
                          <p className="mt-1 text-xs capitalize text-[#A1A1AA]">
                            {milestone.paymentStatus === "paid"
                              ? "Paid by client · test mode"
                              : milestone.paymentStatus === "checkout_pending"
                                ? "Payment confirmation pending"
                                : "Not paid"}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#C4C4CC]">
                        {milestone.description}
                      </p>
                      {milestone.dueAt && (
                        <p className="mt-3 text-xs text-[#A1A1AA]">
                          Target: {new Date(milestone.dueAt).toLocaleDateString()}
                        </p>
                      )}
                      {milestone.submissionNote && (
                        <div className="mt-4 rounded-xl border border-[#393044] bg-[#211D2C] p-4">
                          <p className="text-xs font-medium uppercase text-violet-200">
                            Submitted work
                          </p>
                          <p className="mt-2 whitespace-pre-wrap text-sm text-[#D4D4D8]">
                            {milestone.submissionNote}
                          </p>
                          {milestone.deliverableUrls.map((url) => (
                            <a
                              key={url}
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2 block break-all text-sm text-violet-300 underline"
                            >
                              {url}
                            </a>
                          ))}
                        </div>
                      )}

                      {milestone.actions.canCheckout && (
                        <button
                          type="button"
                          disabled={checkoutMutation.isPending}
                          onClick={() => checkout(milestone)}
                          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          <CreditCard size={16} />
                          {checkoutMutation.isPending
                            ? "Opening Stripe…"
                            : "Pay milestone (test mode)"}
                        </button>
                      )}
                      {milestone.actions.canStart && (
                        <button
                          type="button"
                          disabled={actionMutation.isPending}
                          onClick={() =>
                            performAction(milestone, "start").catch(() => {})
                          }
                          className="mt-4 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                        >
                          Start milestone
                        </button>
                      )}
                      {milestone.actions.canSubmit && (
                        <SubmissionForm
                          milestone={milestone}
                          isPending={actionMutation.isPending}
                          onSubmit={(data) =>
                            performAction(milestone, "submit", data)
                          }
                        />
                      )}
                      {milestone.actions.canReview && (
                        <ReviewSubmission
                          isPending={actionMutation.isPending}
                          onApprove={() =>
                            performAction(milestone, "approve").catch(() => {})
                          }
                          onRequestRevision={(note) =>
                            performAction(milestone, "request-revision", {
                              note,
                            })
                          }
                        />
                      )}
                      {milestone.status === "completed" && (
                        <p className="mt-4 flex items-center gap-2 text-sm text-emerald-300">
                          <CheckCircle2 size={17} /> Milestone approved and complete
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {milestones.length === 0 && !projectData.actions?.canPropose && (
                <div className={`${panelClass} text-sm text-[#A1A1AA]`}>
                  No milestone proposal has been submitted for this project yet.
                </div>
              )}
            </section>
          )
        ))}
    </div>
  );
}

function RequestPlanChanges({ onRequest, isPending }) {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      setError("");
      await onRequest(note);
      setNote("");
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    }
  };

  return (
    <div className="flex min-w-[min(100%,28rem)] flex-1 flex-wrap gap-2">
      <input
        value={note}
        onChange={(event) => setNote(event.target.value)}
        minLength={5}
        maxLength={1000}
        placeholder="Explain changes needed"
        className={`${inputClass} min-w-[14rem] flex-1`}
      />
      <button
        type="button"
        disabled={isPending || note.trim().length < 5}
        onClick={submit}
        className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8] disabled:opacity-50"
      >
        Request changes
      </button>
      {error && (
        <p role="alert" className="w-full text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
