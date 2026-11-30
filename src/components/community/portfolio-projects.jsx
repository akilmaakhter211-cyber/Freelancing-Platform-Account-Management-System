"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ImagePlus,
  LoaderCircle,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  useCreatePortfolioProject,
  useDeletePortfolioProject,
  useUpdatePortfolioProject,
} from "@/hooks/queries/community-queries";

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";
const fieldClass =
  "w-full rounded-xl border border-[#393044] bg-[#100E17] px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#77717F] focus:border-violet-500";

function messageFrom(error) {
  return error?.response?.data?.message || error?.message || "Could not save project.";
}

function splitSkills(value) {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

export function ProjectCard({ project, ownerId }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [liveUrl, setLiveUrl] = useState(project.liveUrl || "");
  const [repositoryUrl, setRepositoryUrl] = useState(project.repositoryUrl || "");
  const [skills, setSkills] = useState((project.skills || []).join(", "));
  const updateProject = useUpdatePortfolioProject(ownerId);
  const deleteProject = useDeletePortfolioProject(ownerId);

  const submitEdit = (event) => {
    event.preventDefault();
    updateProject.mutate(
      {
        projectId: project.id,
        data: {
          title: title.trim(),
          description: description.trim(),
          liveUrl: liveUrl.trim(),
          repositoryUrl: repositoryUrl.trim(),
          skills: splitSkills(skills),
        },
      },
      {
        onSuccess: () => {
          setEditing(false);
          toast.success("Project updated.");
        },
        onError: (error) => toast.error(messageFrom(error)),
      }
    );
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-[#393044] bg-[#171421]">
      {project.screenshots?.length > 0 && (
        <div className="grid aspect-[16/7] grid-cols-3 gap-1 overflow-hidden bg-[#100E17]">
          {project.screenshots.slice(0, 3).map((src, index) => (
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              key={`${src}-${index}`}
              className="relative min-h-0 overflow-hidden"
              aria-label={`Open ${project.title} screenshot ${index + 1}`}
            >
              <Image
                src={src}
                alt={`${project.title} screenshot ${index + 1}`}
                fill
                unoptimized
                sizes="(max-width: 768px) 33vw, 300px"
                className="object-cover transition hover:scale-[1.03]"
              />
            </a>
          ))}
        </div>
      )}
      <div className="p-4 sm:p-5">
        {editing ? (
          <form onSubmit={submitEdit} className="space-y-3">
            <label className="sr-only" htmlFor={`title-${project.id}`}>
              Project name
            </label>
            <input
              id={`title-${project.id}`}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={100}
              required
              className={fieldClass}
            />
            <label className="sr-only" htmlFor={`description-${project.id}`}>
              Project description
            </label>
            <textarea
              id={`description-${project.id}`}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={3000}
              minLength={10}
              rows={4}
              required
              className={fieldClass}
            />
            <input
              type="url"
              value={liveUrl}
              onChange={(event) => setLiveUrl(event.target.value)}
              placeholder="Live project URL"
              className={fieldClass}
            />
            <input
              type="url"
              value={repositoryUrl}
              onChange={(event) => setRepositoryUrl(event.target.value)}
              placeholder="Repository URL"
              className={fieldClass}
            />
            <input
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
              placeholder="Skills (comma separated)"
              className={fieldClass}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className={`${buttonClass} text-[#A1A1AA] hover:bg-[#211D2C]`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={updateProject.isPending}
                className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
              >
                {updateProject.isPending ? "Saving..." : "Save project"}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-[#F8FAFC]">
                {project.title}
              </h3>
              {project.isMine && (
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    aria-label={`Edit ${project.title}`}
                    className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#211D2C] hover:text-white"
                  >
                    <Pencil size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      deleteProject.mutate(project.id, {
                        onSuccess: () => toast.success("Project removed."),
                        onError: (error) => toast.error(messageFrom(error)),
                      })
                    }
                    disabled={deleteProject.isPending}
                    aria-label={`Delete ${project.title}`}
                    className="rounded-lg p-2 text-[#A1A1AA] hover:bg-red-500/10 hover:text-red-300"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#C4C4CC]">
              {project.description}
            </p>
            {(project.skills || []).length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-violet-400/15 bg-violet-500/10 px-2.5 py-1 text-xs text-violet-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
            {(project.liveUrl || project.repositoryUrl) && (
              <div className="mt-5 flex flex-wrap gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`${buttonClass} bg-violet-600/15 text-violet-200 hover:bg-violet-600/25`}
                  >
                    Live project
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`${buttonClass} border border-[#393044] text-[#D4D4D8] hover:bg-[#211D2C]`}
                  >
                    <Code2 size={15} aria-hidden="true" />
                    Repository
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export default function PortfolioProjects({
  projects = [],
  isLoading,
  isError,
  error,
  ownerId,
  isOwner,
}) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [repositoryUrl, setRepositoryUrl] = useState("");
  const [skills, setSkills] = useState("");
  const [screenshots, setScreenshots] = useState([]);
  const createProject = useCreatePortfolioProject(ownerId);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setLiveUrl("");
    setRepositoryUrl("");
    setSkills("");
    setScreenshots([]);
    setAdding(false);
  };

  const submitProject = (event) => {
    event.preventDefault();
    if (screenshots.length > 6) {
      toast.error("Add no more than 6 screenshots.");
      return;
    }
    const formData = new FormData();
    formData.set("title", title.trim());
    formData.set("description", description.trim());
    formData.set("liveUrl", liveUrl.trim());
    formData.set("repositoryUrl", repositoryUrl.trim());
    formData.set("skills", JSON.stringify(splitSkills(skills)));
    screenshots.forEach((file) => formData.append("screenshots", file));
    createProject.mutate(formData, {
      onSuccess: () => {
        resetForm();
        toast.success("Project added to your portfolio.");
      },
      onError: (error) => toast.error(messageFrom(error)),
    });
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#F8FAFC]">
            Projects
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            Showcase the work you have built, with screenshots and project links.
          </p>
        </div>
        {isOwner && (
          <button
            type="button"
            onClick={() => setAdding((value) => !value)}
            className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
          >
            {adding ? <X size={16} /> : <Plus size={16} />}
            {adding ? "Close" : "Add project"}
          </button>
        )}
      </div>

      {adding && (
        <form
          onSubmit={submitProject}
          className="space-y-3 rounded-2xl border border-violet-400/20 bg-[#171421] p-4 sm:p-5"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-medium text-[#A1A1AA] sm:col-span-2">
              Project name
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={100}
                minLength={2}
                required
                placeholder="e.g. Freelance marketplace dashboard"
                className={fieldClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-medium text-[#A1A1AA] sm:col-span-2">
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={3000}
                minLength={10}
                rows={4}
                required
                placeholder="What did you build and what problem does it solve?"
                className={fieldClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-medium text-[#A1A1AA]">
              Live link
              <input
                type="url"
                value={liveUrl}
                onChange={(event) => setLiveUrl(event.target.value)}
                placeholder="https://your-project.com"
                className={fieldClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-medium text-[#A1A1AA]">
              Repository link
              <input
                type="url"
                value={repositoryUrl}
                onChange={(event) => setRepositoryUrl(event.target.value)}
                placeholder="https://github.com/..."
                className={fieldClass}
              />
            </label>
            <label className="space-y-1.5 text-xs font-medium text-[#A1A1AA] sm:col-span-2">
              Skills (comma-separated)
              <input
                value={skills}
                onChange={(event) => setSkills(event.target.value)}
                placeholder="React, Node.js, MongoDB"
                className={fieldClass}
              />
            </label>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#514765] px-3 py-3 text-sm text-[#D4D4D8] hover:border-violet-400">
            <ImagePlus size={17} className="text-violet-300" />
            <span>
              {screenshots.length
                ? `${screenshots.length} screenshot${screenshots.length > 1 ? "s" : ""} selected`
                : "Add screenshots (up to 6, 5 MB each)"}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              onChange={(event) => {
                const files = Array.from(event.target.files || []);
                if (files.length > 6) {
                  toast.error("Choose no more than 6 screenshots.");
                  event.target.value = "";
                  return;
                }
                if (
                  files.some(
                    (file) =>
                      !["image/jpeg", "image/png", "image/webp"].includes(
                        file.type
                      ) ||
                      file.size > 5 * 1024 * 1024
                  )
                ) {
                  toast.error("Use JPEG, PNG, or WebP screenshots up to 5 MB each.");
                  event.target.value = "";
                  return;
                }
                setScreenshots(files);
              }}
            />
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={resetForm}
              className={`${buttonClass} text-[#A1A1AA] hover:bg-[#211D2C]`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                createProject.isPending ||
                title.trim().length < 2 ||
                description.trim().length < 10
              }
              className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-500`}
            >
              {createProject.isPending && (
                <LoaderCircle size={16} className="animate-spin" />
              )}
              {createProject.isPending ? "Saving..." : "Save project"}
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-2xl bg-[#171421]"
            />
          ))}
        </div>
      ) : isError ? (
        <p className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-200" role="alert">
          {error?.response?.data?.message || "Could not load projects."}
        </p>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#393044] bg-[#171421] p-8 text-center">
          <BriefcaseBusiness
            size={28}
            className="mx-auto text-violet-300"
            aria-hidden="true"
          />
          <p className="mt-3 font-medium text-[#E4E4E7]">
            {isOwner ? "Your project showcase starts here" : "No projects shared yet"}
          </p>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            {isOwner
              ? "Add a project with screenshots, a live demo, and source code."
              : "This member has not added portfolio projects yet."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} ownerId={ownerId} />
          ))}
        </div>
      )}
    </section>
  );
}
