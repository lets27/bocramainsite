import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ExternalLink,
  FileText,
  FolderKanban,
  Newspaper,
  SearchCheck,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import {
  equipmentApprovalData,
  boardOfDirectors,
  featuredDocumentResources,
  newsEventsData,
  quickTaskLinks,
  tenderItemsData,
} from "@/lib/data";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { createAnchorId } from "@/lib/utils";

function createBoardAvatarDataUri(name: string, role: string) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="board-avatar-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2563eb" />
          <stop offset="100%" stop-color="#0f766e" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="60" fill="url(#board-avatar-gradient)" />
      <text x="60" y="54" text-anchor="middle" font-size="32" font-family="Arial, sans-serif" font-weight="700" fill="white">${initials}</text>
      <text x="60" y="80" text-anchor="middle" font-size="10" font-family="Arial, sans-serif" fill="#dbeafe">${role}</text>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function HomePage() {
  const featuredNews = newsEventsData.slice(0, 3);
  const featuredDocs = featuredDocumentResources.slice(0, 3);
  const featuredTenders = tenderItemsData.slice(0, 2);
  const boardTooltipItems = boardOfDirectors.map((member, index) => ({
    id: index,
    name: member.name,
    designation: member.role,
    image: createBoardAvatarDataUri(member.name, member.role),
    href: `/about/board-of-directors#${createAnchorId(member.name)}`,
  }));

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-blue-950 px-6 pb-10 pt-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_32%),linear-gradient(180deg,_rgba(15,23,42,0.1),_rgba(15,23,42,0.45))]" />
        <div className="container relative z-10 mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-4xl space-y-6">
              <span className="inline-block rounded-full border border-blue-400 bg-blue-900/70 px-3.5 py-1.5 text-sm font-medium">
                Regulating for a Connected Future
              </span>
              <div className="space-y-4">
                <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                  A clearer BOCRA experience for information, services, and public trust
                </h1>
                <p className="max-w-2xl text-base leading-7 text-blue-100 md:text-lg md:leading-8">
                  Designed to reduce navigation friction, strengthen accessibility,
                  and help citizens reach BOCRA resources, documents, tenders, and
                  service pathways faster.
                </p>
              </div>
              <div className="flex flex-col gap-4 pt-2 lg:flex-row lg:items-center">
                <Link
                  href="/documents-legislation"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-blue-900 transition-colors hover:bg-blue-50"
                >
                  Browse Documents <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/tenders"
                  className="inline-flex items-center justify-center rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-blue-900"
                >
                  Tenders
                </Link>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                    Meet The Board
                  </p>
                  <div className="mt-3 flex items-center">
                    <AnimatedTooltip items={boardTooltipItems} />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/10 p-5 shadow-[0_20px_55px_rgba(15,23,42,0.24)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
                Quick Access
              </p>
              <div className="mt-4 grid gap-3">
                {quickTaskLinks.map((task) => (
                  <Link
                    key={task.title}
                    href={task.href}
                    target={task.external ? "_blank" : undefined}
                    rel={task.external ? "noreferrer" : undefined}
                    className="rounded-[1rem] border border-white/10 bg-white/10 p-4 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <p className="text-sm font-semibold text-white">{task.title}</p>
                    <p className="mt-1 text-sm leading-6 text-blue-100">{task.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white py-6">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {quickTaskLinks.map((task) => (
              <Link
                key={`strip-${task.title}`}
                href={task.href}
                target={task.external ? "_blank" : undefined}
                rel={task.external ? "noreferrer" : undefined}
                className="rounded-[1rem] border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{task.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 text-neutral-900">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                About BOCRA
              </h2>
              <h3 className="text-3xl font-semibold leading-tight md:text-4xl">
                Shaping the communications landscape with clearer public access
              </h3>
              <p className="max-w-xl text-base leading-7 text-neutral-600 md:text-lg md:leading-8">
                BOCRA regulates Botswana&apos;s communications sector across
                telecommunications, Internet and ICTs, radio communications,
                broadcasting, postal services, and related matters. This prototype
                emphasizes faster pathways to the information and services people
                use most often.
              </p>
              <div className="grid gap-6 pt-4 sm:grid-cols-2">
                <div className="space-y-3">
                  <ShieldCheck className="mb-2 h-8 w-8 text-blue-600" />
                  <h4 className="text-lg font-semibold">Consumer Protection</h4>
                  <p className="text-sm leading-6 text-neutral-500">
                    Better visibility into complaint guidance, policies, and public-interest resources.
                  </p>
                </div>
                <div className="space-y-3">
                  <Zap className="mb-2 h-8 w-8 text-blue-600" />
                  <h4 className="text-lg font-semibold">Task-Oriented Access</h4>
                  <p className="text-sm leading-6 text-neutral-500">
                    Faster routes to documents, tenders, equipment searches, and media updates.
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-300 hover:bg-blue-50"
              >
                Visit About BOCRA
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex aspect-square items-center justify-center rounded-[1.75rem] border border-neutral-200 bg-neutral-100 p-8 shadow-inner">
              <Users className="h-24 w-24 text-blue-300" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50 py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Regulatory Resources
              </h2>
              <h3 className="text-3xl font-semibold text-neutral-900">
                Documents & Legislation
              </h3>
              <p className="text-base leading-7 text-neutral-600 md:text-lg">
                A clearer entry point for BOCRA acts, policies, guidelines,
                annual reports, and consultation material.
              </p>
            </div>
            <Link
              href="/documents-legislation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Open Document Hub
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredDocs.map((item) => (
              <article key={item.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  <FileText className="h-3.5 w-3.5" />
                  {item.group}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
                <Link
                  href={item.href}
                  target={item.href.startsWith("http") && !item.href.startsWith("/") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") && !item.href.startsWith("/") ? "noreferrer" : undefined}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-900"
                >
                  Explore resource
                  {item.href.startsWith("http") && !item.href.startsWith("/") ? (
                    <ExternalLink className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Procurement Access
              </h2>
              <h3 className="text-3xl font-semibold text-neutral-900">Tenders</h3>
              <p className="text-base leading-7 text-neutral-600 md:text-lg">
                BOCRA tender notices and adjudication decisions surfaced in a clearer layout, with supporting project context available from the destination page.
              </p>
            </div>
            <Link
              href="/tenders"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              View Tenders
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {featuredTenders.map((tender) => (
              <article key={tender.id} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                  <FolderKanban className="h-3.5 w-3.5" />
                  {tender.category}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-slate-900">{tender.title}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">{tender.summary}</p>
                <p className="mt-4 text-sm font-medium text-slate-500">Published closing date: {tender.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50 py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Media Updates
              </h2>
              <h3 className="text-3xl font-semibold text-neutral-900">
                News & Events
              </h3>
              <p className="text-base leading-7 text-neutral-600 md:text-lg">
                Official BOCRA notices and releases surfaced with clearer next-step actions.
              </p>
            </div>
            <Link
              href="/media/news-events"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              View All News & Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredNews.map((item) => (
              <article
                key={`${item.title}-${item.date}`}
                className="flex h-full flex-col rounded-[1.5rem] border border-white bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                    <Newspaper className="h-3.5 w-3.5" />
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs text-neutral-500">
                    <CalendarDays className="h-4 w-4" />
                    {item.date}
                  </span>
                </div>
                <h4 className="mt-4 text-lg font-semibold leading-tight text-neutral-900">
                  {item.title}
                </h4>
                <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">{item.summary}</p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                  >
                    {item.ctaLabel}
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/media/news-events"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition hover:border-blue-300 hover:text-blue-700"
                  >
                    Open Events Page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid gap-8 overflow-hidden rounded-[1.75rem] border border-blue-100 bg-[linear-gradient(135deg,_#eff6ff_0%,_#ffffff_45%,_#ecfeff_100%)] p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 shadow-sm">
                <SearchCheck className="h-4 w-4" />
                BOCRA Tool
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-semibold text-slate-900">
                  {equipmentApprovalData.title}
                </h2>
                {equipmentApprovalData.description.map((paragraph) => (
                  <p key={paragraph} className="text-base leading-7 text-slate-600">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={equipmentApprovalData.searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Search Equipment
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  href={equipmentApprovalData.learnMoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-300"
                >
                  Learn About Type Approval
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/70 bg-slate-950 p-6 text-white shadow-[0_20px_55px_rgba(15,23,42,0.2)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Why It Matters
              </p>
              <div className="mt-5 space-y-4">
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <h3 className="text-base font-semibold">Standards Compliance</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    BOCRA says equipment approval supports compliance with applicable international standards used in Botswana.
                  </p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <h3 className="text-base font-semibold">Consumer Protection</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    The approval process also supports BOCRA&apos;s consumer protection mandate.
                  </p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <h3 className="text-base font-semibold">Direct Search Access</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Visitors can go straight to BOCRA&apos;s customer portal from the homepage without relying on navigation alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
