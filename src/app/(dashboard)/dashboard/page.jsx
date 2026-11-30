
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarClock,
  CircleAlert,
  Clock3,
  FolderKanban,
  RefreshCw,
  Wallet,
} from "lucide-react";
import ProjectStatusChart from "@/components/dashboard/project-status-chart";
import { useProjects } from "@/hooks/queries/project-queries";

const cardStyles = {
  violet: "bg-violet-500/10 text-violet-300",
  blue: "bg-sky-500/10 text-sky-300",
  green: "bg-emerald-500/10 text-emerald-300",
  red: "bg-red-500/10 text-red-300",
};

const statusStyles = {
  "In Progress": "bg-violet-500/10 text-violet-200",
  Pending: "bg-amber-500/10 text-amber-200",
  Submitted: "bg-sky-500/10 text-sky-200",
  Completed: "bg-emerald-500/10 text-emerald-200",
};

function parseDate(value) {
  if (!value) {
    return null;
  }

  const date =
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(`${value}T00:00:00`)
      : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function StatCard({ title, value, caption, icon: Icon, tone, loading }) {
  return (
    <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-[#A1A1AA]">{title}</p>
          {loading ? (
            <div className="mt-3 h-8 w-14 animate-pulse rounded bg-[#393044]" />
          ) : (
            <p className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC]">
              {value}
            </p>
          )}
        </div>
        <span className={`rounded-xl p-3 ${cardStyles[tone]}`}>
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 text-xs text-[#A1A1AA]">{caption}</p>
    </section>
  );
}

function ProjectStatus({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs ${
        statusStyles[status] || "bg-[#393044] text-[#A1A1AA]"
      }`}
    >
      {status || "Unspecified"}
    </span>
  );
}

export default function DashboardPage() {
  const {
    data: projectData,
    isLoading,
    isError,
    isFetching,
    refetch,
    error,
  } = useProjects();

  const hasInvalidProjectData =
    !isLoading && !isError && !Array.isArray(projectData);
  const projects = Array.isArray(projectData) ? projectData : [];
  const [today, setToday] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentDay = new Date();
      currentDay.setHours(0, 0, 0, 0);
      setToday(currentDay);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const inProgressCount = projects.filter(
    (project) => project.status === "In Progress"
  ).length;
  const submittedCount = projects.filter(
    (project) => project.status === "Submitted"
  ).length;
  const overdueProjects = projects.filter((project) => {
    const deadline = parseDate(project.deadline);
    return (
      today &&
      project.status !== "Completed" &&
      deadline &&
      deadline.getTime() < today.getTime()
    );
  });
  const recentProjects = [...projects]
    .sort((first, second) => {
      const firstDate = parseDate(
        first.updatedAt || first.createdAt || first.startDate
      );
      const secondDate = parseDate(
        second.updatedAt || second.createdAt || second.startDate
      );
      return (secondDate?.getTime() || 0) - (firstDate?.getTime() || 0);
    })
    .slice(0, 4);
  const deadlineProjects = projects
    .filter(
      (project) =>
        project.status !== "Completed" && parseDate(project.deadline)
    )
    .sort(
      (first, second) =>
        parseDate(first.deadline).getTime() -
        parseDate(second.deadline).getTime()
    )
    .slice(0, 4);
  const hasProjectError = isError || hasInvalidProjectData;
  const errorMessage = isError
    ? error.response?.data?.message ||
      "We could not load your projects. Please try again."
    : "Project data is not available in the expected format.";

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#C4B5FD]">
            FREELANCEHUB OVERVIEW
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Your dashboard
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Keep track of your projects, deadlines, and recent activity.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#09090F]"
        >
          View projects
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {hasProjectError && (
        <div
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-500/30 bg-red-500/5 p-4"
          role="alert"
        >
          <p className="text-sm text-red-200">{errorMessage}</p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-100 transition hover:bg-red-400/10 disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={isFetching ? "animate-spin" : ""}
              aria-hidden="true"
            />
            Try again
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total projects"
          value={projects.length}
          caption="All projects in your workspace"
          icon={FolderKanban}
          tone="violet"
          loading={isLoading || hasProjectError}
        />
        <StatCard
          title="In progress"
          value={inProgressCount}
          caption="Projects currently being worked on"
          icon={BriefcaseBusiness}
          tone="blue"
          loading={isLoading || hasProjectError}
        />
        <StatCard
          title="Awaiting review"
          value={submittedCount}
          caption="Submitted work awaiting a response"
          icon={Clock3}
          tone="blue"
          loading={isLoading || hasProjectError}
        />
        <StatCard
          title="Overdue"
          value={overdueProjects.length}
          caption="Uncompleted projects past their deadline"
          icon={CircleAlert}
          tone="red"
          loading={isLoading || hasProjectError || !today}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
        {isLoading ? (
          <section className="h-[320px] animate-pulse rounded-2xl border border-[#393044] bg-[#171421]" />
        ) : (
          <ProjectStatusChart projects={projects} />
        )}

        <section className="flex flex-col rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Earnings &amp; payouts
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Financial reporting for your freelance work.
              </p>
            </div>
            <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-200">
              Coming soon
            </span>
          </div>
          <div className="my-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#393044] bg-[#211D2C]/60 p-6 text-center">
            <span className="rounded-2xl bg-violet-500/10 p-3 text-violet-300">
              <Wallet size={23} aria-hidden="true" />
            </span>
            <p className="mt-4 font-medium text-[#F8FAFC]">
              Finance tracking is not available yet
            </p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[#A1A1AA]">
              Earnings, transactions, and payout details will appear here once
              the finance features are implemented.
            </p>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Recent project activity
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Your latest projects and their current status.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-violet-300 hover:text-violet-200"
            >
              All projects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {isLoading ? (
            <div className="mt-6 space-y-4" aria-label="Loading project activity">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-xl bg-[#211D2C]"
                />
              ))}
            </div>
          ) : projects.length === 0 && !hasProjectError ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#393044] p-6 text-center">
              <FolderKanban
                className="mx-auto text-[#A1A1AA]"
                size={24}
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-[#A1A1AA]">
                No project activity yet.
              </p>
              <Link
                href="/projects"
                className="mt-3 inline-flex text-sm font-medium text-violet-300 hover:text-violet-200"
              >
                Go to projects
              </Link>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-[#393044]">
              {recentProjects.map((project) => {
                const activityDate = parseDate(
                  project.updatedAt || project.createdAt || project.startDate
                );
                const progress = Number(project.progress);
                const safeProgress = Number.isFinite(progress)
                  ? Math.min(100, Math.max(0, progress))
                  : null;

                return (
                  <article key={project.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-medium text-[#F8FAFC]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#A1A1AA]">
                          {activityDate
                            ? `Updated ${formatDate(activityDate)}`
                            : "Project activity"}
                        </p>
                      </div>
                      <ProjectStatus status={project.status} />
                    </div>
                    {safeProgress !== null && (
                      <div className="mt-3 flex items-center gap-3">
                        <div
                          className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#393044]"
                          role="progressbar"
                          aria-label={`${project.title} progress`}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={safeProgress}
                        >
                          <div
                            className="h-full rounded-full bg-violet-500"
                            style={{ width: `${safeProgress}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#A1A1AA]">
                          {safeProgress}%
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#393044] bg-[#171421] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-amber-500/10 p-2.5 text-amber-200">
              <CalendarClock size={20} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[#F8FAFC]">
                Deadlines
              </h2>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                Past-due and upcoming project work.
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="mt-6 space-y-4" aria-label="Loading deadlines">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-14 animate-pulse rounded-xl bg-[#211D2C]"
                />
              ))}
            </div>
          ) : deadlineProjects.length === 0 && !hasProjectError ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#393044] p-6 text-center">
              <Clock3
                className="mx-auto text-[#A1A1AA]"
                size={24}
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-[#A1A1AA]">
                No project deadlines to show.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {deadlineProjects.map((project) => {
                const deadline = parseDate(project.deadline);
                const isOverdue =
                  today &&
                  project.status !== "Completed" &&
                  deadline.getTime() < today.getTime();
                const daysOverdue = isOverdue
                  ? Math.floor(
                      (today.getTime() - deadline.getTime()) / 86400000
                    )
                  : 0;

                return (
                  <article
                    key={project.id}
                    className="flex items-center gap-3 rounded-xl border border-[#393044] bg-[#211D2C]/60 p-3"
                  >
                    <span
                      className={`rounded-lg p-2 ${
                        isOverdue
                          ? "bg-red-500/10 text-red-300"
                          : "bg-violet-500/10 text-violet-300"
                      }`}
                    >
                      {isOverdue ? (
                        <CircleAlert size={17} aria-hidden="true" />
                      ) : (
                        <Clock3 size={17} aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium text-[#F8FAFC]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        {formatDate(deadline)}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-medium ${
                        isOverdue ? "text-red-300" : "text-[#A1A1AA]"
                      }`}
                    >
                      {isOverdue
                        ? `Overdue ${daysOverdue}d`
                        : project.status}
                    </span>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
