"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CircleAlert,
  Handshake,
  MapPin,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Star,
  Store,
  UserRound,
} from "lucide-react";
import FreelancerDetailsModal from "@/components/marketplace/freelancer-details-modal";
import ServiceMarketplace from "@/components/marketplace/service-marketplace";
import { useFreelancers } from "@/hooks/queries/freelancer-queries";
import { useMyProfile } from "@/hooks/queries/profile-queries";

const initialFilters = {
  q: "",
  category: "",
  skill: "",
  minRate: "",
  maxRate: "",
  currency: "USD",
  availability: "",
  minRating: "",
  sort: "recent",
  page: 1,
  limit: 12,
};

const currencyOptions = ["USD", "EUR", "GBP", "CAD", "AUD", "BDT"];

const availabilityLabels = {
  available: "Available now",
  limited: "Limited availability",
  unavailable: "Unavailable",
};

function formatHourlyRate(freelancer) {
  if (!freelancer.hourlyRateMinor) {
    return "Rate not set";
  }

  const amount = (freelancer.hourlyRateMinor / 100).toLocaleString(
    undefined,
    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  );
  return `${freelancer.currency} ${amount}`;
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function FreelancerCard({ freelancer, onViewProfile }) {
  const availabilityClass = {
    available: "bg-emerald-500/10 text-emerald-200",
    limited: "bg-amber-500/10 text-amber-200",
    unavailable: "bg-[#393044] text-[#A1A1AA]",
  }[freelancer.availability] || "bg-[#393044] text-[#A1A1AA]";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#393044] bg-[#171421] p-5 transition hover:border-violet-400/40">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 font-semibold text-violet-200">
          {getInitials(freelancer.fullName)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-[#F8FAFC]">
            {freelancer.fullName}
          </h2>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm text-[#C4B5FD]">
            {freelancer.professionalTitle || "Freelancer"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-xs ${
            availabilityClass
          }`}
        >
          {availabilityLabels[freelancer.availability] || "Availability unknown"}
        </span>
        <span className="text-sm font-semibold text-[#F8FAFC]">
          {formatHourlyRate(freelancer)}
          {freelancer.hourlyRateMinor > 0 && (
            <span className="font-normal text-[#A1A1AA]"> / hr</span>
          )}
        </span>
      </div>

      {freelancer.location && (
        <p className="mt-4 flex items-center gap-1.5 text-xs text-[#A1A1AA]">
          <MapPin size={14} aria-hidden="true" />
          {freelancer.location}
        </p>
      )}

      <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-[#A1A1AA]">
        {freelancer.bio || "This freelancer has not added a bio yet."}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {freelancer.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#393044] bg-[#211D2C] px-2.5 py-1 text-xs text-[#D4D4D8]"
          >
            {skill}
          </span>
        ))}
        {freelancer.skills.length > 4 && (
          <span className="px-1 py-1 text-xs text-[#A1A1AA]">
            +{freelancer.skills.length - 4}
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#393044] pt-4 mt-5">
        <span className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
          <Star size={14} aria-hidden="true" />
          {freelancer.reviewCount
            ? `${Number(freelancer.ratingAverage).toFixed(1)} (${freelancer.reviewCount} reviews)`
            : "No reviews yet"}
        </span>
        <button
          type="button"
          onClick={() => onViewProfile(freelancer)}
          className="rounded-lg px-3 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-500/10"
        >
          View profile
        </button>
      </div>
    </article>
  );
}

export default function MarketplacePage() {
  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [filters, setFilters] = useState(initialFilters);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [activeView, setActiveView] = useState("freelancers");
  const profileQuery = useMyProfile();
  const role = profileQuery.data?.data?.user?.role;
  const {
    data: response,
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = useFreelancers(filters);

  const result = response?.data;
  const hasValidResponse =
    response?.success === true &&
    Array.isArray(result?.freelancers) &&
    Array.isArray(result?.categories) &&
    result?.pagination;
  const hasInvalidResponse =
    !isLoading && !isError && !hasValidResponse;
  const freelancers = hasValidResponse ? result.freelancers : [];
  const categories = hasValidResponse ? result.categories : [];
  const pagination = hasValidResponse ? result.pagination : null;
  const pageCount = Math.max(1, pagination?.totalPages || 1);
  const hasError = isError || hasInvalidResponse;
  const errorMessage = isError
    ? error.response?.data?.message ||
      "Could not load freelancers. Please try again."
    : "Freelancer data is not available in the expected format.";

  const updateDraft = (field, value) => {
    setDraftFilters((current) => ({ ...current, [field]: value }));
  };

  const submitFilters = (event) => {
    event.preventDefault();
    setFilters({ ...draftFilters, page: 1 });
    setDraftFilters((current) => ({ ...current, page: 1 }));
  };

  const selectCategory = (category) => {
    const updatedFilters = {
      ...draftFilters,
      category: draftFilters.category === category ? "" : category,
      page: 1,
    };
    setDraftFilters(updatedFilters);
    setFilters(updatedFilters);
  };

  const clearFilters = () => {
    setDraftFilters(initialFilters);
    setFilters(initialFilters);
  };

  const changePage = (page) => {
    const updatedFilters = { ...filters, page };
    setFilters(updatedFilters);
    setDraftFilters((current) => ({ ...current, page }));
  };

  return (
    <div className="space-y-6 text-[#F8FAFC]">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#C4B5FD]">
            FIND YOUR NEXT COLLABORATOR
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Freelancer marketplace
          </h1>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Search public freelancer profiles and compare skills, rates, and availability.
          </p>
        </div>
      </header>

      <nav
        aria-label="Marketplace sections"
        className="flex flex-wrap gap-2 border-b border-[#393044] pb-3"
      >
        {[
          { id: "freelancers", label: "Freelancers", icon: UserRound },
          { id: "services", label: "Services", icon: Store },
          ...(role === "freelancer"
            ? [{ id: "my-services", label: "My services", icon: BriefcaseBusiness }]
            : []),
          { id: "requests", label: "Hiring requests", icon: Handshake },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeView === id}
            onClick={() => setActiveView(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              activeView === id
                ? "bg-violet-500/15 text-violet-100"
                : "text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
            }`}
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>

      {activeView !== "freelancers" ? (
        <ServiceMarketplace view={activeView} />
      ) : (
      <>

      <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <form
          onSubmit={submitFilters}
          className="h-fit space-y-5 rounded-2xl border border-[#393044] bg-[#171421] p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-semibold">
              <SlidersHorizontal
                size={17}
                className="text-violet-300"
                aria-hidden="true"
              />
              Filters
            </h2>
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs font-medium text-violet-200 hover:text-violet-100"
            >
              Clear all
            </button>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="marketplace-category"
              className="text-sm font-medium text-[#D4D4D8]"
            >
              Category
            </label>
            <select
              id="marketplace-category"
              value={draftFilters.category}
              onChange={(event) => updateDraft("category", event.target.value)}
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="marketplace-rating"
              className="text-sm font-medium text-[#D4D4D8]"
            >
              Minimum rating
            </label>
            <select
              id="marketplace-rating"
              value={draftFilters.minRating}
              onChange={(event) => updateDraft("minRating", event.target.value)}
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="">Any rating</option>
              <option value="3">3 stars and up</option>
              <option value="4">4 stars and up</option>
              <option value="4.5">4.5 stars and up</option>
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="marketplace-skill"
              className="text-sm font-medium text-[#D4D4D8]"
            >
              Skill
            </label>
            <input
              id="marketplace-skill"
              value={draftFilters.skill}
              onChange={(event) => updateDraft("skill", event.target.value)}
              placeholder="e.g. React"
              maxLength={50}
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-[#D4D4D8]">
              Hourly rate
            </legend>
            <select
              aria-label="Rate currency"
              value={draftFilters.currency}
              onChange={(event) => updateDraft("currency", event.target.value)}
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {currencyOptions.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                max="1000000"
                step="0.01"
                aria-label="Minimum hourly rate"
                value={draftFilters.minRate}
                onChange={(event) => updateDraft("minRate", event.target.value)}
                placeholder="Min"
                className="min-w-0 rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
              />
              <input
                type="number"
                min={draftFilters.minRate || "0"}
                max="1000000"
                step="0.01"
                aria-label="Maximum hourly rate"
                value={draftFilters.maxRate}
                onChange={(event) => updateDraft("maxRate", event.target.value)}
                placeholder="Max"
                className="min-w-0 rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
              />
            </div>
          </fieldset>

          <div className="space-y-2">
            <label
              htmlFor="marketplace-availability"
              className="text-sm font-medium text-[#D4D4D8]"
            >
              Availability
            </label>
            <select
              id="marketplace-availability"
              value={draftFilters.availability}
              onChange={(event) =>
                updateDraft("availability", event.target.value)
              }
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="">Any availability</option>
              <option value="available">Available now</option>
              <option value="limited">Limited</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="marketplace-sort"
              className="text-sm font-medium text-[#D4D4D8]"
            >
              Sort by
            </label>
            <select
              id="marketplace-sort"
              value={draftFilters.sort}
              onChange={(event) => updateDraft("sort", event.target.value)}
              className="w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              <option value="recent">Recently updated</option>
              <option value="rate_asc">Hourly rate: low to high</option>
              <option value="rate_desc">Hourly rate: high to low</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#171421]"
          >
            Apply filters
          </button>
        </form>

        <section className="min-w-0 space-y-5">
          <form onSubmit={submitFilters} className="flex gap-2">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">Search freelancers</span>
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A1A1AA]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={draftFilters.q}
                onChange={(event) => updateDraft("q", event.target.value)}
                maxLength={100}
                placeholder="Search by name, skill, or specialty..."
                className="w-full rounded-xl border border-[#393044] bg-[#171421] py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
              />
            </label>
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              Search
            </button>
          </form>

          <nav
            aria-label="Freelancer categories"
            className="flex gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              aria-pressed={!filters.category}
              onClick={() => selectCategory("")}
              className={`shrink-0 rounded-full border px-3 py-2 text-xs transition ${
                !filters.category
                  ? "border-violet-400/40 bg-violet-500/15 text-violet-100"
                  : "border-[#393044] bg-[#171421] text-[#A1A1AA] hover:text-white"
              }`}
            >
              All categories
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filters.category === category}
                onClick={() => selectCategory(category)}
                className={`shrink-0 rounded-full border px-3 py-2 text-xs transition ${
                  filters.category === category
                    ? "border-violet-400/40 bg-violet-500/15 text-violet-100"
                    : "border-[#393044] bg-[#171421] text-[#A1A1AA] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </nav>

          {hasError ? (
            <div
              className="rounded-2xl border border-red-500/30 bg-[#171421] p-8 text-center"
              role="alert"
            >
              <CircleAlert
                className="mx-auto text-red-300"
                size={28}
                aria-hidden="true"
              />
              <p className="mt-3 text-sm text-red-200">{errorMessage}</p>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-100 hover:bg-red-400/10 disabled:opacity-60"
              >
                <RefreshCw
                  size={15}
                  className={isFetching ? "animate-spin" : ""}
                  aria-hidden="true"
                />
                Try again
              </button>
            </div>
          ) : isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-72 animate-pulse rounded-2xl border border-[#393044] bg-[#171421]"
                />
              ))}
            </div>
          ) : freelancers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-10 text-center">
              <UserRound
                className="mx-auto text-[#A1A1AA]"
                size={32}
                aria-hidden="true"
              />
              <h2 className="mt-4 font-semibold text-[#F8FAFC]">
                No freelancers match these filters
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Try a different skill, category, or rate range.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-medium text-violet-200 hover:text-violet-100"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-[#A1A1AA]" aria-live="polite">
                  <span className="font-medium text-[#F8FAFC]">
                    {pagination.total}
                  </span>{" "}
                  freelancer{pagination.total === 1 ? "" : "s"} found
                </p>
                {isFetching && (
                  <span className="flex items-center gap-2 text-xs text-violet-200">
                    <RefreshCw size={13} className="animate-spin" aria-hidden="true" />
                    Updating results
                  </span>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {freelancers.map((freelancer) => (
                  <FreelancerCard
                    key={freelancer.id}
                    freelancer={freelancer}
                    onViewProfile={setSelectedFreelancer}
                  />
                ))}
              </div>

              {pageCount > 1 && (
                <div className="flex items-center justify-between border-t border-[#393044] pt-4">
                  <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => changePage(pagination.page - 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] hover:bg-[#211D2C] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    Previous
                  </button>
                  <p className="text-sm text-[#A1A1AA]">
                    Page {pagination.page} of {pageCount}
                  </p>
                  <button
                    type="button"
                    disabled={pagination.page >= pageCount}
                    onClick={() => changePage(pagination.page + 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] hover:bg-[#211D2C] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {selectedFreelancer && (
        <FreelancerDetailsModal
          freelancer={selectedFreelancer}
          onClose={() => setSelectedFreelancer(null)}
          onBrowseServices={() => {
            setSelectedFreelancer(null);
            setActiveView("services");
          }}
        />
      )}
      </>
      )}
    </div>
  );
}
