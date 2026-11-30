import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Layers3,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { createPublicMetadata, siteUrl } from "@/lib/seo";

const homepageDescription =
  "Find freelance talent and services, collaborate on project milestones, and manage messages and payment records in one connected workspace.";

export const metadata = createPublicMetadata({
  title: "Freelance Services, Talent & Project Management",
  description: homepageDescription,
  path: "/",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "FreelanceHub",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      name: "FreelanceHub",
      url: siteUrl,
      description: homepageDescription,
      inLanguage: "en",
    },
  ],
};

const highlights = [
  "One account for client and freelancer work",
  "Clear milestones from kickoff to handoff",
  "People, projects, and messages together",
];

const roles = [
  {
    icon: Search,
    eyebrow: "For clients",
    title: "Find the right talent. Get great work done.",
    description:
      "Explore freelancer profiles and services, send a clear brief, then keep the project moving with milestones and messages.",
    link: "Explore the workflow",
    href: "#how-it-works",
    tone: "bg-[#f0edff] text-[#5845e8]",
    decoration: "from-[#dcd5ff] to-[#f7f4ff]",
    points: ["Discover services", "Hire with a clear scope", "Review project spend"],
  },
  {
    icon: BriefcaseBusiness,
    eyebrow: "For freelancers",
    title: "Show your best work. Build lasting partnerships.",
    description:
      "Create a standout profile, publish services, respond to opportunities, and share progress with clients in one place.",
    link: "Explore the workflow",
    href: "#how-it-works",
    tone: "bg-[#e6f8ef] text-[#16834d]",
    decoration: "from-[#c7f0d9] to-[#effbf4]",
    points: ["Showcase your portfolio", "Manage project milestones", "Track payment records"],
  },
];

const features = [
  {
    icon: Search,
    title: "Discover people and services",
    description:
      "Search public freelancer profiles and compare services by category, price, rating, and pricing type.",
    color: "bg-[#eeeaff] text-[#654ff0]",
  },
  {
    icon: Workflow,
    title: "Keep projects on track",
    description:
      "Turn accepted requests into projects, agree on milestones, and follow each delivery through review.",
    color: "bg-[#e6f8ef] text-[#16834d]",
  },
  {
    icon: MessageCircle,
    title: "Talk where the work happens",
    description:
      "Keep direct conversations, project updates, and notifications close to the people and work they belong to.",
    color: "bg-[#fff1e5] text-[#d66b24]",
  },
  {
    icon: Users,
    title: "Build your professional presence",
    description:
      "Share community posts, connect with members, and bring your portfolio projects to your profile.",
    color: "bg-[#e9f4ff] text-[#2876c8]",
  },
  {
    icon: CircleDollarSign,
    title: "See payment records clearly",
    description:
      "Review milestone charges with their amount, status, date, project, and other participant.",
    color: "bg-[#fff6d8] text-[#a8750a]",
  },
  {
    icon: ShieldCheck,
    title: "Stay in control",
    description:
      "Manage your profile, account mode, notification preferences, and the details you choose to share.",
    color: "bg-[#fceafa] text-[#ba4a9d]",
  },
];

const workflow = [
  {
    number: "01",
    title: "Meet your match",
    description:
      "Browse public profiles and services, or make your own skills and work easy to discover.",
    icon: Search,
  },
  {
    number: "02",
    title: "Agree on the plan",
    description:
      "Share the project scope, accept a request, and organize deliverables into milestones.",
    icon: BadgeCheck,
  },
  {
    number: "03",
    title: "Make progress together",
    description:
      "Keep conversations, submissions, feedback, and project updates in one connected space.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Wrap up with clarity",
    description:
      "Review completed work, leave a project review, and see the related payment record.",
    icon: Check,
  },
];

function Eyebrow({ children, light = false }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${
        light ? "text-violet-200" : "text-[#6655e8]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#a594ff]" />
      {children}
    </p>
  );
}

function Brand({ inverse = false }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#6553ed] text-white shadow-lg shadow-[#6553ed]/25 transition-transform group-hover:-rotate-6">
        <Layers3 size={21} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span
        className={`text-[19px] font-extrabold tracking-[-0.06em] ${
          inverse ? "text-white" : "text-[#1b1930]"
        }`}
      >
        Freelance<span className="text-[#7563f2]">Hub</span>
      </span>
    </Link>
  );
}

function WorkspacePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[610px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[48px] bg-[radial-gradient(ellipse_at_55%_48%,rgba(131,105,255,0.2),transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-2 top-7 h-24 w-24 rotate-12 rounded-[28px] border border-violet-200/80 bg-white/70 shadow-xl shadow-violet-900/5"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-8 h-20 w-20 -rotate-12 rounded-[24px] border border-[#d6f1df] bg-[#e8f8ee]/80"
      />

      <div className="relative rounded-[30px] border border-white/80 bg-white/90 p-3 shadow-[0_35px_90px_-40px_rgba(47,37,105,0.38)] backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between border-b border-[#eeedf5] px-2 pb-4 sm:px-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f0edff] text-[#6553ed]">
              <BriefcaseBusiness size={19} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#211f35]">Project workspace</p>
              <p className="mt-0.5 text-xs text-[#8b899a]">
                Everything in its right place
              </p>
            </div>
          </div>
          <div className="flex -space-x-2" aria-label="Client and freelancer">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#f6c6a9] text-[10px] font-bold text-[#673a2c]">
              C
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#d6ccff] text-[10px] font-bold text-[#4c3b9c]">
              F
            </span>
          </div>
        </div>

        <div className="px-1 pt-4 sm:px-2">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9a97a8]">
                Project overview
              </p>
              <h2 className="mt-1 text-[17px] font-bold tracking-tight text-[#211f35] sm:text-lg">
                A smoother launch, together
              </h2>
            </div>
            <span className="shrink-0 rounded-full bg-[#e8f8ef] px-3 py-1.5 text-[10px] font-bold text-[#16834d] sm:text-xs">
              In progress
            </span>
          </div>

          <div className="rounded-[22px] border border-[#efedf7] bg-[#faf9fd] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#514e64]">
                Project milestones
              </span>
              <span className="rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-[#817e91] shadow-sm">
                Illustrative preview
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { label: "Brief & direction", detail: "Approved", done: true },
                { label: "Design handoff", detail: "In review", active: true },
                { label: "Final delivery", detail: "Up next" },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-white px-3 py-3 shadow-[0_3px_15px_-12px_rgba(30,25,60,0.28)]"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      item.done
                        ? "bg-[#e6f8ef] text-[#16834d]"
                        : item.active
                          ? "bg-[#eeeaff] text-[#6553ed]"
                          : "bg-[#f3f2f7] text-[#9a97a8]"
                    }`}
                  >
                    {item.done ? (
                      <Check size={15} aria-hidden="true" />
                    ) : (
                      `0${index + 1}`
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-[#37344b] sm:text-sm">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#9693a2]">
                      {item.detail}
                    </span>
                  </span>
                  {item.active && (
                    <span className="h-2 w-2 rounded-full bg-[#7b68f6] ring-4 ring-[#eeeaff]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { icon: MessageCircle, label: "Messages", color: "text-[#6553ed]" },
              { icon: Bell, label: "Updates", color: "text-[#d66b24]" },
              { icon: CircleDollarSign, label: "Records", color: "text-[#16834d]" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#efedf7] bg-white px-2 py-2.5 text-[10px] font-semibold text-[#686579] sm:gap-2 sm:text-xs"
              >
                <Icon size={14} className={color} aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </div>
        <p className="pt-3 text-center text-[10px] text-[#a09dac]">
          Sample interface · no live project or payment data
        </p>
      </div>

      <div className="absolute -left-5 top-[24%] hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-xl shadow-[#443b7a]/10 sm:flex lg:-left-12">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8f8ef] text-[#16834d]">
          <BadgeCheck size={19} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-xs font-bold text-[#29263d]">Clear next steps</span>
          <span className="mt-0.5 block text-[10px] text-[#8c899a]">No more guesswork</span>
        </span>
      </div>

      <div className="absolute -right-2 bottom-[15%] hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white px-4 py-3 shadow-xl shadow-[#443b7a]/10 sm:flex lg:-right-9">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1e5] text-[#d66b24]">
          <MessageCircle size={18} aria-hidden="true" />
        </span>
        <span>
          <span className="block text-xs font-bold text-[#29263d]">One shared space</span>
          <span className="mt-0.5 block text-[10px] text-[#8c899a]">People + projects</span>
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f8fc] text-[#1d1b31]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="sticky top-0 z-40 border-b border-[#ebeaf2] bg-[#fbfbfe]/90 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          <Brand />
          <div className="hidden items-center gap-8 text-[13px] font-semibold text-[#6d6a7f] md:flex">
            <a href="#for-you" className="transition hover:text-[#5f4ce5]">
              For you
            </a>
            <a href="#features" className="transition hover:text-[#5f4ce5]">
              What you can do
            </a>
            <a href="#how-it-works" className="transition hover:text-[#5f4ce5]">
              How it works
            </a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#57546b] transition hover:bg-[#f0eff7] hover:text-[#211f35] sm:px-4"
            >
              Log in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6553ed] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#6553ed]/20 transition hover:-translate-y-0.5 hover:bg-[#5542df] sm:px-5"
            >
              Get started <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_38%,rgba(125,103,255,0.13),transparent_34%),radial-gradient(ellipse_at_8%_8%,rgba(250,203,159,0.2),transparent_30%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(42,35,86,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(42,35,86,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
        />
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-[610px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5e1ff] bg-white/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-[#6553ed] shadow-sm shadow-[#5043aa]/5 sm:text-xs">
              <Sparkles size={14} aria-hidden="true" />
              Freelance work, all in sync
            </div>
            <h1 className="text-[clamp(3.2rem,7vw,5.5rem)] font-black leading-[0.99] tracking-[-0.075em] text-[#1c1a31]">
              Great work
              <br />
              starts with
              <br />
              <span className="relative inline-block text-[#6553ed]">
                great
                <svg
                  aria-hidden="true"
                  viewBox="0 0 170 18"
                  className="absolute -bottom-2 left-0 h-3 w-full text-[#b8abff]"
                  fill="none"
                >
                  <path
                    d="M3 12.5C39 4.5 104 1.5 166 7"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              people.
            </h1>
            <p className="mt-7 max-w-[540px] text-base leading-7 text-[#6e6b80] sm:text-lg sm:leading-8">
              Meet the right collaborators, shape a clear plan, and keep every
              project moving—from the first hello to the final handoff.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="group inline-flex min-h-13 items-center gap-3 rounded-2xl bg-[#6553ed] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#6553ed]/25 transition hover:-translate-y-0.5 hover:bg-[#5542df]"
              >
                Start building together
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-13 items-center gap-2 rounded-2xl border border-[#e7e5ef] bg-white/80 px-5 py-3.5 text-sm font-bold text-[#403d54] transition hover:border-[#c9c1ff] hover:bg-white"
              >
                See how it works <ChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
              {highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#747185] sm:text-[13px]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e8f8ef] text-[#16834d]">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <WorkspacePreview />
        </div>
      </section>

      <section className="relative z-10 px-5 pb-12 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1240px] gap-4 rounded-[26px] border border-[#eeedf4] bg-white px-5 py-6 shadow-[0_20px_60px_-45px_rgba(40,34,90,0.22)] sm:grid-cols-3 sm:px-8">
          {[
            { icon: Users, title: "One account, two ways to work", detail: "Switch between client and freelancer modes" },
            { icon: Layers3, title: "Projects that stay organized", detail: "Keep plans, updates, and deliverables together" },
            { icon: Clock3, title: "A clearer view of progress", detail: "Know what is next and who is involved" },
          ].map(({ icon: Icon, title, detail }, index) => (
            <div
              key={title}
              className={`flex items-center gap-3.5 px-1 sm:px-4 ${
                index > 0 ? "border-t border-[#eeedf4] pt-4 sm:border-l sm:border-t-0 sm:pt-0" : ""
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f1efff] text-[#6553ed]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-[#29263d]">{title}</span>
                <span className="mt-1 block text-xs leading-5 text-[#8a8799]">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="for-you" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto mb-11 max-w-[680px] text-center">
            <Eyebrow>One hub, both sides</Eyebrow>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.055em] text-[#201e35] sm:text-5xl">
              Make your next move{" "}
              <span className="text-[#6553ed]">your way.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777487] sm:text-base">
              Whether you are building a team or building your independent
              career, FreelanceHub keeps the important parts connected.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {roles.map(
              ({
                icon: Icon,
                eyebrow,
                title,
                description,
                link,
                href,
                tone,
                decoration,
                points,
              }) => (
                <article
                  key={eyebrow}
                  className="group relative isolate overflow-hidden rounded-[30px] border border-[#eeedf4] bg-white p-6 shadow-[0_18px_55px_-42px_rgba(40,34,90,0.25)] transition hover:-translate-y-1 hover:shadow-[0_28px_70px_-45px_rgba(40,34,90,0.3)] sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -right-14 -top-16 -z-10 h-56 w-56 rounded-full bg-gradient-to-br ${decoration} opacity-80 blur-2xl transition-transform group-hover:scale-125`}
                  />
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#8a8799]">
                    {eyebrow}
                  </p>
                  <h3 className="mt-2 max-w-[440px] text-2xl font-black leading-tight tracking-[-0.045em] text-[#242139] sm:text-[30px]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[520px] text-sm leading-7 text-[#777487]">
                    {description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {points.map((point) => (
                      <span
                        key={point}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#eeedf4] bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-[#625f73]"
                      >
                        <Check size={12} className="text-[#6553ed]" aria-hidden="true" />
                        {point}
                      </span>
                    ))}
                  </div>
                  <a
                    href={href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#5e4ce3] transition group-hover:gap-3"
                  >
                    {link} <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="relative overflow-hidden bg-[#19172b] px-5 py-18 text-white sm:px-8 sm:py-24 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-48 h-[470px] w-[470px] rounded-full bg-[#6754eb]/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-60 -left-20 h-[400px] w-[400px] rounded-full bg-[#e89767]/10 blur-[100px]"
        />
        <div className="relative mx-auto max-w-[1240px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-[620px]">
              <Eyebrow light>From first hello to done</Eyebrow>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-0.055em] sm:text-5xl">
                A better flow for{" "}
                <span className="text-[#b8adff]">good work.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#b6b3c7]">
              Bring the brief, the people, and the next step into focus—without
              losing the human part of the work.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map(({ number, title, description, icon: Icon }, index) => (
              <article
                key={number}
                className="relative rounded-[24px] border border-white/10 bg-white/[0.045] p-5 transition hover:border-[#a89aff]/40 hover:bg-white/[0.075] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-[0.2em] text-[#a89aff]">
                    {number}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.08] text-[#c8c0ff]">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-7 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#b6b3c7]">{description}</p>
                {index < workflow.length - 1 && (
                  <ArrowRight
                    size={17}
                    className="absolute -right-[13px] top-1/2 z-10 hidden -translate-y-1/2 text-[#8a7bf1] lg:block"
                    aria-hidden="true"
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto mb-11 max-w-[660px] text-center">
            <Eyebrow>Room for the whole journey</Eyebrow>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.055em] text-[#201e35] sm:text-5xl">
              All the little things that{" "}
              <span className="text-[#6553ed]">make it work.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#777487] sm:text-base">
              A connected set of tools for discovering talent, planning projects,
              and keeping collaboration moving.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description, color }) => (
              <article
                key={title}
                className="group rounded-[24px] border border-[#eeedf4] bg-white p-5 shadow-[0_12px_42px_-38px_rgba(40,34,90,0.28)] transition hover:-translate-y-1 hover:border-[#dad5ff] hover:shadow-[0_24px_50px_-38px_rgba(40,34,90,0.34)] sm:p-6"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${color} transition-transform group-hover:rotate-[-5deg]`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-bold tracking-tight text-[#29263d] sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#7b788c]">
                  {description}
                </p>
                <div className="mt-5 h-px w-full bg-[#f0eff5]" />
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6b59e9]">
                  Built into your workspace
                  <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-24 lg:px-10">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[#6553ed] px-6 py-10 text-white shadow-[0_35px_80px_-45px_rgba(80,61,210,0.65)] sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-40 h-[390px] w-[390px] rounded-full border-[60px] border-white/[0.08]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-52 right-[28%] h-[360px] w-[360px] rounded-full bg-[#ad9fff]/20 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-[700px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90">
                <Sparkles size={14} aria-hidden="true" />
                Your next great collaboration starts here
              </span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.055em] sm:text-5xl">
                Bring your next idea to life.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Create your account, choose how you want to work, and make your
                next project feel a little more effortless.
              </p>
            </div>
            <Link
              href="/register"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 text-sm font-extrabold text-[#5140d3] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
            >
              Get started
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1240px] items-start gap-3 rounded-2xl border border-[#eee2ca] bg-[#fffaf0] px-4 py-4 text-[#7b6540] sm:px-5">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#b38537]" aria-hidden="true" />
          <p className="text-xs leading-5 sm:text-sm">
            <span className="font-bold">Payments, clearly explained:</span>{" "}
            Stripe Checkout is currently test-mode only. Payment records are
            not escrow or freelancer payouts.
          </p>
        </div>
      </section>

      <footer className="border-t border-[#eae9f1] bg-white/65 px-5 py-7 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 sm:flex-row">
          <Brand />
          <p className="text-center text-xs text-[#9290a0]">
            Built to keep good freelance work moving.
          </p>
          <div className="flex items-center gap-5 text-sm font-semibold text-[#777487]">
            <Link href="/login" className="transition hover:text-[#6553ed]">
              Log in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 transition hover:text-[#6553ed]"
            >
              Join now <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
