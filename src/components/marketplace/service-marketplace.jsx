"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock3,
  MessageSquareText,
  Pause,
  Play,
  Plus,
  Send,
  Star,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useMyProfile } from "@/hooks/queries/profile-queries";
import {
  useHiringRequests,
  useMarketplaceServices,
  useMyServices,
  useServiceReviews,
} from "@/hooks/queries/marketplace-workflow-queries";
import {
  useCompleteWorkflowProject,
  useCreateHiringRequest,
  useCreateMarketplaceService,
  useCreateProjectReview,
  useUpdateHiringRequest,
  useUpdateMarketplaceService,
} from "@/hooks/mutations/marketplace-workflow-mutations";

const inputClass =
  "w-full rounded-xl border border-[#393044] bg-[#211D2C] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500";

const currencies = ["USD", "EUR", "GBP", "CAD", "AUD", "BDT"];

function getErrorMessage(error, fallback) {
  return error?.response?.data?.message || fallback;
}

function formatPrice(priceMinor, currency, pricingType) {
  const amount = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceMinor / 100);
  return `${amount}${pricingType === "hourly" ? " / hour" : ""}`;
}

function ServiceCard({ service, role, onHire, onReviews, onToggleStatus }) {
  const [showReviews, setShowReviews] = useState(false);
  const reviewsQuery = useServiceReviews(showReviews ? service.id : null);
  const reviews = reviewsQuery.data?.data?.reviews || [];

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#393044] bg-[#171421] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-violet-200">
            {service.category}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-[#F8FAFC]">
            {service.title}
          </h3>
        </div>
        {role === "freelancer" && onToggleStatus && (
          <button
            type="button"
            onClick={() => onToggleStatus(service)}
            className="rounded-lg border border-[#393044] p-2 text-[#D4D4D8] hover:bg-[#211D2C]"
            aria-label={service.status === "active" ? "Pause service" : "Publish service"}
            title={service.status === "active" ? "Pause service" : "Publish service"}
          >
            {service.status === "active" ? (
              <Pause size={16} aria-hidden="true" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <p className="mt-3 line-clamp-4 text-sm leading-6 text-[#A1A1AA]">
        {service.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {service.skills?.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-[#393044] bg-[#211D2C] px-2.5 py-1 text-xs text-[#D4D4D8]"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-white">
          {formatPrice(service.priceMinor, service.currency, service.pricingType)}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-amber-200">
          <Star size={15} fill="currentColor" aria-hidden="true" />
          {service.ratingAverage
            ? `${Number(service.ratingAverage).toFixed(1)} (${service.reviewCount})`
            : "No reviews"}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-[#A1A1AA]">
        <span>{service.freelancer?.fullName || "Your service"}</span>
        {service.pricingType === "fixed" && (
          <span className="flex items-center gap-1">
            <Clock3 size={13} aria-hidden="true" />
            {service.deliveryDays} day delivery
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap gap-2 border-t border-[#393044] pt-4 mt-5">
        {role === "client" && onHire && (
          <button
            type="button"
            onClick={() => onHire(service)}
            className="flex-1 rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-500"
          >
            Request to hire
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setShowReviews((current) => !current);
            onReviews?.(service);
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] hover:bg-[#211D2C]"
        >
          <MessageSquareText size={15} aria-hidden="true" />
          {showReviews ? "Hide reviews" : "Reviews"}
        </button>
      </div>

      {showReviews && (
        <div className="mt-4 space-y-3 border-t border-[#393044] pt-4">
          {reviewsQuery.isLoading ? (
            <p className="text-sm text-[#A1A1AA]">Loading reviews…</p>
          ) : reviewsQuery.isError ? (
            <p className="text-sm text-red-300" role="alert">
              {getErrorMessage(reviewsQuery.error, "Could not load reviews.")}
            </p>
          ) : reviews.length ? (
            reviews.map((review) => (
              <div key={review.id} className="rounded-lg bg-[#211D2C] p-3">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-medium text-white">{review.clientName}</span>
                  <span className="text-amber-200">{review.rating}/5</span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-[#A1A1AA]">
                  {review.comment}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#A1A1AA]">No reviews have been submitted yet.</p>
          )}
        </div>
      )}
    </article>
  );
}

function ServiceForm({ service, onClose }) {
  const createService = useCreateMarketplaceService();
  const updateService = useUpdateMarketplaceService();
  const isEditing = Boolean(service);
  const [form, setForm] = useState({
    title: service?.title || "",
    description: service?.description || "",
    category: service?.category || "",
    skills: service?.skills?.join(", ") || "",
    pricingType: service?.pricingType || "fixed",
    price: service ? String(service.priceMinor / 100) : "",
    currency: service?.currency || "USD",
    deliveryDays: service?.deliveryDays || 7,
  });
  const mutation = isEditing ? updateService : createService;

  const updateField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event) => {
    event.preventDefault();
    const data = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      skills: [...new Set(form.skills.split(",").map((skill) => skill.trim()).filter(Boolean))],
      pricingType: form.pricingType,
      priceMinor: Math.round(Number(form.price) * 100),
      currency: form.currency,
      deliveryDays:
        form.pricingType === "fixed" ? Number(form.deliveryDays) : null,
    };

    try {
      await (isEditing
        ? updateService.mutateAsync({ id: service.id, data })
        : createService.mutateAsync(data));
      toast.success(isEditing ? "Service updated" : "Service published");
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not save this service."));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-form-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#393044] bg-[#171421] p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="service-form-title" className="text-xl font-semibold text-white">
              {isEditing ? "Edit service" : "Publish a service"}
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Set the scope, skills, pricing model, and delivery estimate.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service form"
            className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#211D2C]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block space-y-2 text-sm text-[#D4D4D8]">
            Service title
            <input
              required
              minLength={5}
              maxLength={100}
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block space-y-2 text-sm text-[#D4D4D8]">
            Description
            <textarea
              required
              minLength={30}
              maxLength={2000}
              rows={4}
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              className={inputClass}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Category
              <input
                required
                maxLength={80}
                value={form.category}
                onChange={(event) => updateField("category", event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Skills (comma-separated)
              <input
                maxLength={1000}
                value={form.skills}
                onChange={(event) => updateField("skills", event.target.value)}
                placeholder="React, Node.js"
                className={inputClass}
              />
            </label>
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Pricing model
              <select
                value={form.pricingType}
                onChange={(event) => updateField("pricingType", event.target.value)}
                className={inputClass}
              >
                <option value="fixed">Fixed price</option>
                <option value="hourly">Hourly</option>
              </select>
            </label>
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Price
              <input
                required
                type="number"
                min="0.01"
                max="1000000"
                step="0.01"
                value={form.price}
                onChange={(event) => updateField("price", event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Currency
              <select
                value={form.currency}
                onChange={(event) => updateField("currency", event.target.value)}
                className={inputClass}
              >
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </label>
            {form.pricingType === "fixed" && (
              <label className="block space-y-2 text-sm text-[#D4D4D8]">
                Estimated delivery (days)
                <input
                  required
                  type="number"
                  min="1"
                  max="365"
                  value={form.deliveryDays}
                  onChange={(event) => updateField("deliveryDays", event.target.value)}
                  className={inputClass}
                />
              </label>
            )}
          </div>
          <div className="flex justify-end gap-3 border-t border-[#393044] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-60"
            >
              {mutation.isPending ? "Saving…" : isEditing ? "Save changes" : "Publish service"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function HireRequestForm({ service, onClose }) {
  const createRequest = useCreateHiringRequest();
  const [scope, setScope] = useState("");
  const [estimatedHours, setEstimatedHours] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const data = { serviceId: service.id, scope: scope.trim() };
    if (service.pricingType === "hourly") {
      data.estimatedHours = Number(estimatedHours);
    }
    try {
      await createRequest.mutateAsync(data);
      toast.success("Hiring request sent");
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not send the hiring request."));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="hire-form-title"
        className="w-full max-w-xl rounded-2xl border border-[#393044] bg-[#171421] p-6"
      >
        <h2 id="hire-form-title" className="text-xl font-semibold text-white">
          Request {service.title}
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          {formatPrice(service.priceMinor, service.currency, service.pricingType)}
          {service.pricingType === "hourly" &&
            " — total budget is calculated from your estimated hours."}
        </p>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block space-y-2 text-sm text-[#D4D4D8]">
            Project scope
            <textarea
              required
              minLength={20}
              maxLength={2000}
              rows={5}
              value={scope}
              onChange={(event) => setScope(event.target.value)}
              placeholder="Describe the work, deliverables, and any important context."
              className={inputClass}
            />
          </label>
          {service.pricingType === "hourly" && (
            <label className="block space-y-2 text-sm text-[#D4D4D8]">
              Estimated hours
              <input
                required
                type="number"
                min="1"
                max="10000"
                step="1"
                value={estimatedHours}
                onChange={(event) => setEstimatedHours(event.target.value)}
                className={inputClass}
              />
            </label>
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createRequest.isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Send size={15} aria-hidden="true" />
              {createRequest.isPending ? "Sending…" : "Send request"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function ReviewForm({ request, onClose }) {
  const createReview = useCreateProjectReview();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await createReview.mutateAsync({
        projectId: request.project.id,
        data: { rating: Number(rating), comment: comment.trim() },
      });
      toast.success("Review submitted");
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not submit the review."));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-form-title"
        className="w-full max-w-lg rounded-2xl border border-[#393044] bg-[#171421] p-6"
      >
        <h2 id="review-form-title" className="text-xl font-semibold text-white">
          Review {request.project.title}
        </h2>
        <form onSubmit={submit} className="mt-5 space-y-4">
          <label className="block space-y-2 text-sm text-[#D4D4D8]">
            Rating
            <select
              value={rating}
              onChange={(event) => setRating(event.target.value)}
              className={inputClass}
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {value} / 5
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-2 text-sm text-[#D4D4D8]">
            Your review
            <textarea
              required
              minLength={10}
              maxLength={1500}
              rows={4}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              className={inputClass}
            />
          </label>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#393044] px-4 py-2.5 text-sm text-[#D4D4D8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createReview.isPending}
              className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              {createReview.isPending ? "Submitting…" : "Submit review"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function RequestsPanel({ role, currentUserId }) {
  const requestsQuery = useHiringRequests(Boolean(role));
  const completeProject = useCompleteWorkflowProject();
  const updateRequest = useUpdateHiringRequest();
  const [reviewRequest, setReviewRequest] = useState(null);
  const requests = requestsQuery.data?.data?.requests || [];

  const updateStatus = async (request, status) => {
    try {
      const result = await updateRequest.mutateAsync({ id: request.id, status });
      toast.success(result.message || "Hiring request updated");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update this request."));
    }
  };

  const markComplete = async (request) => {
    try {
      const result = await completeProject.mutateAsync(request.project.id);
      toast.success(result.message || "Project completed");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not complete this project."));
    }
  };

  if (requestsQuery.isLoading) {
    return <p className="py-10 text-center text-[#A1A1AA]">Loading hiring requests…</p>;
  }
  if (requestsQuery.isError) {
    return (
      <p className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200" role="alert">
        {getErrorMessage(requestsQuery.error, "Could not load hiring requests. Sign in and try again.")}
      </p>
    );
  }
  if (!requests.length) {
    return (
      <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-10 text-center text-sm text-[#A1A1AA]">
        No hiring requests yet. Service requests and their status will appear here.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-4">
        {requests.map((request) => {
          const isRecipient = request.freelancer.id === currentUserId;
          const isClient = request.client.id === currentUserId;
          const pending = request.status === "pending";
          return (
            <article
              key={request.id}
              className="rounded-2xl border border-[#393044] bg-[#171421] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-violet-200">
                    {request.pricingType} request
                  </p>
                  <h3 className="mt-1 font-semibold text-white">{request.serviceTitle}</h3>
                </div>
                <span className="rounded-full bg-[#211D2C] px-3 py-1 text-xs capitalize text-[#D4D4D8]">
                  {request.status}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#A1A1AA]">
                {request.scope}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#D4D4D8]">
                <span>
                  {request.client.fullName} → {request.freelancer.fullName}
                </span>
                <span>
                  Budget: {formatPrice(request.budgetMinor, request.currency, "fixed")}
                  {request.estimatedHours ? ` (${request.estimatedHours} hours)` : ""}
                </span>
              </div>
              {request.project && (
                <div className="mt-4 rounded-xl border border-[#393044] bg-[#211D2C] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{request.project.title}</p>
                      <p className="mt-1 text-xs capitalize text-[#A1A1AA]">
                        Project {request.project.status}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {request.project.status === "Active" && (
                        <Link
                          href={`/milestones?project=${request.project.id}`}
                          className="rounded-lg border border-violet-400/30 px-3 py-2 text-sm text-violet-200 hover:bg-violet-500/10"
                        >
                          Manage milestones
                        </Link>
                      )}
                      {isClient && request.project.status === "Active" && (
                        <button
                          type="button"
                          onClick={() => markComplete(request)}
                          disabled={completeProject.isPending}
                          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm text-white hover:bg-emerald-500 disabled:opacity-60"
                        >
                          <Check size={15} aria-hidden="true" />
                          Mark complete
                        </button>
                      )}
                      {request.canReview && (
                        <button
                          type="button"
                          onClick={() => setReviewRequest(request)}
                          className="rounded-lg border border-violet-400/30 px-3 py-2 text-sm text-violet-200 hover:bg-violet-500/10"
                        >
                          Leave review
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {pending && (
                <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[#393044] pt-4">
                  {isRecipient && (
                    <>
                      <button
                        type="button"
                        onClick={() => updateStatus(request, "declined")}
                        disabled={updateRequest.isPending}
                        className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] disabled:opacity-50"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStatus(request, "accepted")}
                        disabled={updateRequest.isPending}
                        className="rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
                      >
                        Accept and create project
                      </button>
                    </>
                  )}
                  {isClient && (
                    <button
                      type="button"
                      onClick={() => updateStatus(request, "cancelled")}
                      disabled={updateRequest.isPending}
                      className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] disabled:opacity-50"
                    >
                      Cancel request
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
      {reviewRequest && (
        <ReviewForm request={reviewRequest} onClose={() => setReviewRequest(null)} />
      )}
    </>
  );
}

export default function ServiceMarketplace({ view }) {
  const profileQuery = useMyProfile();
  const currentUser = profileQuery.data?.data?.user;
  const role = currentUser?.role;
  const currentUserId = currentUser?.id;
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    pricingType: "",
    minPrice: "",
    maxPrice: "",
    currency: "USD",
    minRating: "",
    sort: "recent",
    page: 1,
    limit: 12,
  });
  const [hireService, setHireService] = useState(null);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [editService, setEditService] = useState(null);
  const servicesQuery = useMarketplaceServices(filters, view === "services");
  const myServicesQuery = useMyServices(
    view === "my-services" && role === "freelancer"
  );
  const updateService = useUpdateMarketplaceService();
  const serviceData = servicesQuery.data?.data;
  const services = serviceData?.services || [];
  const categories = serviceData?.categories || [];
  const pagination = serviceData?.pagination;
  const myServices = myServicesQuery.data?.data?.services || [];

  const applyFilters = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setFilters((current) => ({
      ...current,
      q: String(formData.get("q") || "").trim(),
      category: String(formData.get("category") || ""),
      pricingType: String(formData.get("pricingType") || ""),
      minPrice: String(formData.get("minPrice") || ""),
      maxPrice: String(formData.get("maxPrice") || ""),
      currency: String(formData.get("currency") || "USD"),
      minRating: String(formData.get("minRating") || ""),
      sort: String(formData.get("sort") || "recent"),
      page: 1,
    }));
  };

  const toggleService = async (service) => {
    try {
      const status = service.status === "active" ? "paused" : "active";
      await updateService.mutateAsync({ id: service.id, data: { status } });
      toast.success(status === "active" ? "Service published" : "Service paused");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update this service."));
    }
  };

  if (view === "requests") {
    if (profileQuery.isLoading) {
      return <p className="py-10 text-center text-[#A1A1AA]">Loading your account…</p>;
    }
    if (profileQuery.isError) {
      return (
        <p className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200" role="alert">
          Sign in to view and manage hiring requests.
        </p>
      );
    }
    return <RequestsPanel role={role} currentUserId={currentUserId} />;
  }

  if (view === "my-services") {
    if (profileQuery.isLoading) {
      return <p className="py-10 text-center text-[#A1A1AA]">Loading your account…</p>;
    }
    if (role !== "freelancer") {
      return (
        <p className="rounded-xl border border-[#393044] bg-[#171421] p-5 text-sm text-[#D4D4D8]">
          Sign in with a freelancer account to publish and manage services.
        </p>
      );
    }
    if (myServicesQuery.isError) {
      return (
        <p className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200" role="alert">
          {getErrorMessage(myServicesQuery.error, "Could not load your services.")}
        </p>
      );
    }
    return (
      <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-[#A1A1AA]">
            Publish fixed-price or hourly services for clients to request.
          </p>
          <button
            type="button"
            onClick={() => setShowServiceForm(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500"
          >
            <Plus size={16} aria-hidden="true" />
            New service
          </button>
        </div>
        {myServicesQuery.isLoading ? (
          <p className="py-10 text-center text-[#A1A1AA]">Loading your services…</p>
        ) : myServices.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {myServices.map((service) => {
              const normalized = { ...service, id: service.id || service._id };
              return (
                <div key={normalized.id} className="relative">
                  <ServiceCard
                    service={normalized}
                    role="freelancer"
                    onToggleStatus={toggleService}
                  />
                  <button
                    type="button"
                    onClick={() => setEditService(normalized)}
                    className="absolute right-14 top-5 rounded-lg border border-[#393044] px-3 py-2 text-xs text-[#D4D4D8] hover:bg-[#211D2C]"
                  >
                    Edit
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-10 text-center text-sm text-[#A1A1AA]">
            You have not published any services yet.
          </div>
        )}
        {(showServiceForm || editService) && (
          <ServiceForm
            service={editService}
            onClose={() => {
              setShowServiceForm(false);
              setEditService(null);
            }}
          />
        )}
      </>
    );
  }

  return (
    <>
      <form
        onSubmit={applyFilters}
        key={JSON.stringify(filters)}
        className="grid gap-3 rounded-2xl border border-[#393044] bg-[#171421] p-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <input
          name="q"
          maxLength={100}
          defaultValue={filters.q}
          placeholder="Search services"
          className={inputClass}
        />
        <select name="category" defaultValue={filters.category} className={inputClass}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <select name="pricingType" defaultValue={filters.pricingType} className={inputClass}>
          <option value="">Fixed or hourly</option>
          <option value="fixed">Fixed price</option>
          <option value="hourly">Hourly</option>
        </select>
        <select name="minRating" defaultValue={filters.minRating} className={inputClass}>
          <option value="">Any rating</option>
          <option value="4">4 stars and up</option>
          <option value="4.5">4.5 stars and up</option>
        </select>
        <input
          name="minPrice"
          type="number"
          min="0"
          max="1000000"
          step="0.01"
          defaultValue={filters.minPrice}
          placeholder="Min price (USD)"
          className={inputClass}
        />
        <input
          name="maxPrice"
          type="number"
          min="0"
          max="1000000"
          step="0.01"
          defaultValue={filters.maxPrice}
          placeholder="Max price (USD)"
          className={inputClass}
        />
        <select name="currency" defaultValue={filters.currency} className={inputClass}>
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
        <select name="sort" defaultValue={filters.sort} className={inputClass}>
          <option value="recent">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
        <button
          type="submit"
          className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500"
        >
          Apply filters
        </button>
      </form>

      {servicesQuery.isLoading ? (
        <p className="py-10 text-center text-[#A1A1AA]">Loading services…</p>
      ) : servicesQuery.isError ? (
        <p className="rounded-xl border border-red-500/30 p-5 text-sm text-red-200" role="alert">
          {getErrorMessage(servicesQuery.error, "Could not load services.")}
        </p>
      ) : services.length ? (
        <>
          {role !== "client" && (
            <p className="text-sm text-[#A1A1AA]">
              Sign in with a client account to send a hiring request.
            </p>
          )}
          <div className="flex items-center justify-between text-sm text-[#A1A1AA]">
            <span>{pagination?.total || 0} service(s) found</span>
            <span>
              Page {pagination?.page || 1} of {Math.max(1, pagination?.totalPages || 1)}
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                role={role}
                onHire={role === "client" ? setHireService : undefined}
              />
            ))}
          </div>
          {pagination?.totalPages > 1 && (
            <div className="flex justify-between border-t border-[#393044] pt-4">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() =>
                  setFilters((current) => ({ ...current, page: current.page - 1 }))
                }
                className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() =>
                  setFilters((current) => ({ ...current, page: current.page + 1 }))
                }
                className="rounded-lg border border-[#393044] px-3 py-2 text-sm text-[#D4D4D8] disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-10 text-center text-sm text-[#A1A1AA]">
          No services match these filters.
        </div>
      )}
      {hireService && (
        <HireRequestForm service={hireService} onClose={() => setHireService(null)} />
      )}
    </>
  );
}
