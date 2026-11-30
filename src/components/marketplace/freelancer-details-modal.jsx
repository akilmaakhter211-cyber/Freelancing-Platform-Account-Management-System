"use client";

import { useEffect } from "react";
import { MapPin, Star, X } from "lucide-react";
import { useFreelancerReviews } from "@/hooks/queries/marketplace-workflow-queries";

function formatHourlyRate(freelancer) {
  if (!freelancer.hourlyRateMinor) {
    return "Rate not set";
  }

  const amount = (freelancer.hourlyRateMinor / 100).toLocaleString(
    undefined,
    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  );
  return `${freelancer.currency} ${amount} / hr`;
}

export default function FreelancerDetailsModal({
  freelancer,
  onClose,
  onBrowseServices,
}) {
  const reviewsQuery = useFreelancerReviews(freelancer.id);
  const reviews = reviewsQuery.data?.data?.reviews || [];

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <button
        type="button"
        aria-label="Close freelancer details"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="freelancer-details-title"
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#393044] bg-[#171421] p-6 shadow-2xl sm:p-8"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-[#A1A1AA] transition hover:bg-[#211D2C] hover:text-white"
        >
          <X size={19} aria-hidden="true" />
        </button>

        <div className="flex flex-wrap items-start gap-4 pr-10">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-violet-500/15 text-xl font-semibold text-violet-200">
            {freelancer.fullName
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id="freelancer-details-title"
              className="text-xl font-semibold text-[#F8FAFC]"
            >
              {freelancer.fullName}
            </h2>
            <p className="mt-1 text-sm text-violet-200">
              {freelancer.professionalTitle || "Freelancer"}
            </p>
            {freelancer.location && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-[#A1A1AA]">
                <MapPin size={15} aria-hidden="true" />
                {freelancer.location}
              </p>
            )}
          </div>
          <p className="text-sm font-semibold text-[#C4B5FD]">
            {formatHourlyRate(freelancer)}
          </p>
        </div>

        <div className="mt-7 space-y-6">
          <section>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Star size={15} className="text-amber-300" aria-hidden="true" />
              {freelancer.reviewCount
                ? `${Number(freelancer.ratingAverage).toFixed(1)} from ${freelancer.reviewCount} reviews`
                : "No reviews yet"}
            </h3>
            {reviewsQuery.isLoading ? (
              <p className="mt-3 text-sm text-[#A1A1AA]">Loading reviews…</p>
            ) : reviewsQuery.isError ? (
              <p className="mt-3 text-sm text-red-300" role="alert">
                Could not load reviews.
              </p>
            ) : reviews.length ? (
              <div className="mt-3 space-y-3">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-xl border border-[#393044] bg-[#211D2C] p-3"
                  >
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-white">
                        {review.clientName}
                      </span>
                      <span className="text-amber-200">{review.rating}/5</span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-[#A1A1AA]">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Completed client projects can leave verified reviews.
              </p>
            )}
          </section>

          <section>
            <h3 className="text-sm font-semibold text-[#F8FAFC]">About</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#A1A1AA]">
              {freelancer.bio || "This freelancer has not added a bio yet."}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {freelancer.skills.length > 0 ? (
                freelancer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#393044] bg-[#211D2C] px-3 py-1.5 text-xs text-[#D4D4D8]"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-[#A1A1AA]">No skills added yet.</p>
              )}
            </div>
          </section>

          <section className="grid gap-4 rounded-xl border border-[#393044] bg-[#211D2C]/60 p-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#A1A1AA]">Experience</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                {freelancer.experienceYears || 0} years
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A1A1AA]">Availability</p>
              <p className="mt-1 text-sm font-medium capitalize text-[#F8FAFC]">
                {freelancer.availability || "Not specified"}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#A1A1AA]">Languages</p>
              <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                {freelancer.languages?.join(", ") || "Not specified"}
              </p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#393044] pt-5">
            <p className="text-xs text-[#A1A1AA]">
              Hiring requests are sent through a freelancer’s published service.
            </p>
            <button
              type="button"
              onClick={onBrowseServices}
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-500"
            >
              Browse services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
