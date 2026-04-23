"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Search,
  Plus,
  MapPin,
  Calendar,
  User,
  Users,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Filter,
  Check,
  Clock,
  Layers,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Target,
  X,
  ShieldAlert,
  ArrowLeft,
  FileText,
  AlertCircle,
  Package,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_TYPES,
  STATUS_CONFIG,
  MILESTONES_BY_PROJECT,
  MILESTONE_STATUS_COLOR,
  qualityGateForProject,
  formatCurrency,
  PHASE_MATRIX_ROWS,
  DELAYED_MILESTONES,
  CONSTRUCTION_RISKS,
  LIKELIHOOD_LABELS,
  IMPACT_LABELS,
  getRiskCell,
  type Project,
  type ProjectStatus,
  type ProjectType,
  type PhaseMatrixPillTone,
  type Risk,
} from "./data";

type TabValue = "active" | "completed" | "all";
type StatusFilter = "all" | ProjectStatus;
type TypeFilter = "all" | Project["type"];

const PHASES = [
  "Acquisition",
  "Proposal Phase",
  "Project Phase",
  "Customer Service",
  "Completion",
] as const;

export default function DashboardPage() {
  const [tab, setTab] = useState<TabValue>("active");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewProject, setShowNewProject] = useState(false);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q)) {
        return false;
      }
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (tab === "active" && p.status === "completed") return false;
      if (tab === "completed" && p.status !== "completed") return false;
      return true;
    });
  }, [projects, search, statusFilter, typeFilter, tab]);

  const counts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = projects.filter((p) => {
      if (q && !p.name.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q)) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      return true;
    });
    return {
      all: base.length,
      active: base.filter((p) => p.status !== "completed").length,
      completed: base.filter((p) => p.status === "completed").length,
    };
  }, [projects, search, statusFilter, typeFilter]);

  const stats = useMemo(() => {
    const total = projects.length;
    const active = projects.filter((p) => p.status !== "completed").length;
    const totalBudget = projects.reduce((a, p) => a + p.budget, 0);
    const totalSpent = projects.reduce((a, p) => a + p.spent, 0);
    const avgProgress = total > 0 ? projects.reduce((a, p) => a + p.progress, 0) / total : 0;
    const atRisk = projects.filter((p) => p.status === "at-risk" || p.status === "delayed").length;
    return { total, active, totalBudget, totalSpent, avgProgress, atRisk };
  }, [projects]);

  const handleAddProject = (p: Project) => {
    setProjects((prev) => [p, ...prev]);
    setTab(p.status === "completed" ? "completed" : "active");
    setShowNewProject(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo />
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 leading-tight">
                Construction Dashboard
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Manage and track all your projects
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowNewProject(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-sm font-medium shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            <Plus className="size-4" aria-hidden />
            New Project
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 pt-4 pb-12">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            title="Total Projects"
            value={stats.total.toString()}
            subtitle={`${stats.active} active`}
            icon={<Building2 className="size-4 text-white" aria-hidden />}
            iconBg="bg-blue-500"
          />
          <StatCard
            title="Total Budget"
            value={formatCurrency(stats.totalBudget)}
            subtitle={`${formatCurrency(stats.totalSpent)} spent`}
            icon={<DollarSign className="size-4 text-white" aria-hidden />}
            iconBg="bg-emerald-500"
          />
          <StatCard
            title="Average Progress"
            value={`${stats.avgProgress.toFixed(0)}%`}
            subtitle="Across all projects"
            icon={<TrendingUp className="size-4 text-white" aria-hidden />}
            iconBg="bg-violet-500"
          />
          <StatCard
            title="Projects at Risk"
            value={stats.atRisk.toString()}
            subtitle="Require attention"
            icon={<AlertTriangle className="size-4 text-white" aria-hidden />}
            iconBg="bg-orange-500"
          />
        </section>

        <section className="mt-6 bg-white rounded-xl border border-slate-200 p-3 flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search projects by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg bg-slate-50 border border-transparent pl-11 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-200"
            />
          </div>
          <FilterSelect
            value={statusFilter}
            onChange={(v) => setStatusFilter(v as StatusFilter)}
            label="All Status"
            options={[
              { value: "all", label: "All Status" },
              { value: "on-track", label: "On Track" },
              { value: "at-risk", label: "At Risk" },
              { value: "delayed", label: "Delayed" },
              { value: "completed", label: "Completed" },
            ]}
          />
          <FilterSelect
            value={typeFilter}
            onChange={(v) => setTypeFilter(v as TypeFilter)}
            label="All Types"
            options={[
              { value: "all", label: "All Types" },
              ...PROJECT_TYPES.map((t) => ({ value: t, label: t })),
            ]}
          />
        </section>

        <div
          role="tablist"
          aria-label="Project status tabs"
          className="mt-6 inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm"
        >
          <TabButton active={tab === "active"} onClick={() => setTab("active")}>
            Active Projects ({counts.active})
          </TabButton>
          <TabButton active={tab === "completed"} onClick={() => setTab("completed")}>
            Completed ({counts.completed})
          </TabButton>
          <TabButton active={tab === "all"} onClick={() => setTab("all")}>
            All Projects ({counts.all})
          </TabButton>
        </div>

        <div className="mt-5 flex flex-col gap-5">
          {filteredProjects.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 text-center py-16 text-slate-500">
              {tab === "active"
                ? "No active projects found"
                : tab === "completed"
                ? "No completed projects found"
                : "No projects found"}
            </div>
          ) : (
            filteredProjects.map((p) => (
              <ProjectCard
                key={p.id}
                project={p}
                onViewDetails={() => setSelectedProject(p)}
              />
            ))
          )}
        </div>
      </main>

      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {showNewProject && (
        <NewProjectModal
          onClose={() => setShowNewProject(false)}
          onAdd={handleAddProject}
        />
      )}
    </div>
  );
}

function Logo() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="size-11"
      fill="none"
      aria-label="Construction Dashboard Logo"
      role="img"
    >
      <text
        x="2"
        y="20"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="18"
        fill="#7a1020"
        letterSpacing="-0.5"
      >
        W
      </text>
      <text
        x="12"
        y="38"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="18"
        fill="#7a1020"
        letterSpacing="-0.5"
      >
        M
      </text>
    </svg>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBg: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <p className="text-sm text-slate-600 font-medium">{title}</p>
        <div className={`${iconBg} size-8 rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <p className="mt-6 text-3xl font-semibold text-slate-900 tracking-tight tabular-nums">
        {value}
      </p>
      <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
    </div>
  );
}

function FilterSelect({
  value,
  onChange,
  label,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative md:w-48">
      <Filter
        className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none"
        aria-hidden
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full rounded-lg bg-slate-50 border border-transparent pl-9 pr-9 py-2.5 text-sm text-slate-700 focus:outline-none focus:bg-white focus:border-slate-200"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none"
        aria-hidden
      />
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
        active
          ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
          : "text-slate-600 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

function StatusPill({ status }: { status: ProjectStatus }) {
  const s = STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${s.bg} border ${s.border}`}
    >
      <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden />
      <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>
    </span>
  );
}

function PhaseStepper({
  phase,
  status,
}: {
  phase: string;
  status: ProjectStatus;
}) {
  const currentIdx =
    status === "completed" ? PHASES.length - 1 : PHASES.findIndex((p) => p === phase);

  return (
    <div className="flex items-start">
      {PHASES.map((p, i) => {
        const isComplete = status === "completed" || i < currentIdx;
        const isCurrent = status !== "completed" && i === currentIdx;
        return (
          <div key={p} className="flex items-start flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`size-9 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                  isComplete
                    ? "bg-emerald-500 text-white"
                    : isCurrent
                    ? "bg-blue-600 text-white ring-4 ring-blue-100"
                    : "bg-white text-slate-400 border border-slate-200"
                }`}
              >
                {isComplete ? <Check className="size-4" aria-hidden /> : i + 1}
              </div>
              <span
                className={`mt-2 text-xs text-center leading-tight max-w-[84px] ${
                  isCurrent
                    ? "text-blue-600 font-semibold"
                    : isComplete
                    ? "text-slate-700"
                    : "text-slate-400"
                }`}
              >
                {p}
              </span>
            </div>
            {i < PHASES.length - 1 && (
              <div
                className={`h-0.5 flex-1 mt-4 mx-1 ${
                  isComplete ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function ProjectCardBody({ project }: { project: Project }) {
  const remaining = project.budget - project.spent;
  const spentPct = Math.min(100, Math.round((project.spent / project.budget) * 100));

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-bold text-slate-900 text-lg leading-tight">
              {project.name}
            </h3>
            <StatusPill status={project.status} />
          </div>
          <div className="flex items-center gap-1.5 mt-1.5 text-slate-500 text-sm">
            <MapPin className="size-3.5" aria-hidden />
            <span>{project.location}</span>
          </div>

          <div className="mt-5 flex items-center gap-2 text-blue-600">
            <Layers className="size-4" aria-hidden />
            <Target className="size-4 hidden" aria-hidden />
            <span className="text-sm font-semibold">Project Phases</span>
          </div>
          <div className="mt-4">
            <PhaseStepper phase={project.phase} status={project.status} />
          </div>
        </div>

        <div className="lg:w-80 grid grid-cols-2 gap-x-6 gap-y-4 content-start">
          <Metric
            icon={<User className="size-4 text-slate-400" aria-hidden />}
            label="Project Manager"
            value={project.manager}
          />
          <Metric
            icon={<Users className="size-4 text-slate-400" aria-hidden />}
            label="Team Size"
            value={`${project.team} members`}
          />
          <Metric
            icon={<Calendar className="size-4 text-slate-400" aria-hidden />}
            label="Start Date"
            value={new Date(project.startDate).toLocaleDateString("en-US")}
          />
          <Metric
            icon={<Clock className="size-4 text-slate-400" aria-hidden />}
            label="Completion"
            value={new Date(project.expectedCompletion).toLocaleDateString("en-US")}
          />
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Budget</span>
          <span className="text-sm font-semibold text-slate-900 tabular-nums">
            {formatCurrency(project.spent)} / {formatCurrency(project.budget)}
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-slate-900 transition-all"
            style={{ width: `${spentPct}%` }}
          />
        </div>
        <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500">
          <CircleDollarSign className="size-3.5" aria-hidden />
          <span>{formatCurrency(remaining)} remaining</span>
        </div>
      </div>
    </>
  );
}

function ProjectCard({
  project,
  onViewDetails,
}: {
  project: Project;
  onViewDetails: () => void;
}) {
  return (
    <article className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-sm transition-shadow">
      <ProjectCardBody project={project} />
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={onViewDetails}
          className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-8 py-2.5 text-sm font-medium text-slate-900 transition-colors"
        >
          View Details
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="mt-0.5">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-900 truncate">{value}</p>
      </div>
    </div>
  );
}

function ProjectDetailsModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [showPhaseDetail, setShowPhaseDetail] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = original;
    };
  }, [onClose]);

  const milestones = MILESTONES_BY_PROJECT[project.id] ?? [];
  const qg = qualityGateForProject(project);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 size-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900"
          aria-label="Close details"
        >
          <X className="size-5" aria-hidden />
        </button>

        <div className="p-6 sm:p-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <ProjectCardBody project={project} />
          </div>

          <h2 className="mt-10 text-3xl font-bold tracking-tight text-slate-900">
            Specific Project overview
          </h2>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Crucial Milestones
              </h3>
              <div className="mt-5">
                <div className="grid grid-cols-[auto_auto_1fr_auto] gap-x-6 gap-y-4 items-center text-sm">
                  <div className="text-slate-500 font-medium">Task status</div>
                  <div className="text-slate-500 font-medium">Nr</div>
                  <div className="text-slate-500 font-medium">Description</div>
                  <div />
                  {milestones.map((m) => (
                    <MilestoneRow key={m.nr} milestone={m} />
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center">
              <QualityGateTriangle value={qg} />
              <p className="mt-4 text-sm text-slate-700 font-medium">
                Upcoming Quality gate
              </p>
            </div>
          </div>

          <div className="mt-5 bg-white rounded-xl border border-slate-200 p-6 overflow-x-auto">
            {showPhaseDetail ? (
              <PhaseDetailPanel onBack={() => setShowPhaseDetail(false)} />
            ) : (
              <>
                <PhaseMatrix />
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowPhaseDetail(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7a1020] hover:bg-[#621019] text-white px-6 py-2.5 text-sm font-semibold shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#7a1020] focus:ring-offset-2"
                  >
                    View Details
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="mt-5 bg-white rounded-xl border border-slate-200 p-6">
            <TimeProgressSection project={project} />
          </div>

          <div className="mt-5">
            <CollapsibleRiskSection />
          </div>
        </div>
      </div>
    </div>
  );
}

function CollapsibleRiskSection() {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl border border-slate-200">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="risk-section-content"
        className="w-full flex items-center justify-between gap-3 p-5 text-left hover:bg-slate-50 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
      >
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
            <ShieldAlert className="size-5 text-red-600" aria-hidden />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Risk Assessment Matrix
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {CONSTRUCTION_RISKS.length} construction risks ·{" "}
              {open ? "click to hide" : "click to view"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
          <span className="hidden sm:inline">{open ? "Hide" : "Show"}</span>
          {open ? (
            <ChevronUp className="size-5" aria-hidden />
          ) : (
            <ChevronDown className="size-5" aria-hidden />
          )}
        </div>
      </button>
      {open && (
        <div
          id="risk-section-content"
          className="px-6 pb-6 pt-2 border-t border-slate-100"
        >
          <RiskSection />
        </div>
      )}
    </div>
  );
}

function MilestoneRow({
  milestone,
}: {
  milestone: {
    nr: number;
    status: "on-track" | "at-risk" | "delayed";
    description: string;
  };
}) {
  return (
    <>
      <div className="flex items-center">
        <span
          className={`size-3 rounded-full ${MILESTONE_STATUS_COLOR[milestone.status]}`}
          aria-label={milestone.status}
        />
      </div>
      <div className="text-sm font-medium text-slate-900 tabular-nums">
        {milestone.nr}
      </div>
      <div className="text-sm text-slate-700 leading-snug">
        {milestone.description}
      </div>
      <button
        type="button"
        className="justify-self-end rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-900 transition-colors"
      >
        View details
      </button>
    </>
  );
}

const PHASE_MATRIX_PILL_STYLES: Record<PhaseMatrixPillTone, string> = {
  red: "border-red-500 text-red-700 bg-red-50/60",
  green: "border-emerald-500 text-emerald-700 bg-emerald-50/60",
  yellow: "border-amber-400 text-amber-800 bg-amber-50/60",
  neutral: "border-slate-200 text-slate-700 bg-slate-50",
};

function PhaseMatrix() {
  return (
    <div className="min-w-[900px]">
      <div className="relative">
        <div className="bg-[#7a1020] text-white text-center py-3 px-6 text-sm font-semibold rounded-l-md">
          Angebotsphase
        </div>
        <div
          aria-hidden
          className="absolute top-0 right-0 translate-x-full h-full w-0"
          style={{
            borderTop: "24px solid transparent",
            borderBottom: "24px solid transparent",
            borderLeft: "16px solid #7a1020",
          }}
        />
      </div>

      <div className="grid grid-cols-2 mt-1.5 gap-1.5">
        <div className="bg-[#7a1020] text-white text-center py-2.5 text-sm font-medium rounded-sm">
          Angebotsbearbeitung
        </div>
        <div className="bg-[#7a1020] text-white text-center py-2.5 text-sm font-medium rounded-sm">
          Vertragsverhandlung &amp; Vergabe
        </div>
      </div>

      <div className="grid grid-cols-[14rem_repeat(4,minmax(0,1fr))] mt-4 items-end">
        <div />
        {[1, 2, 3, 4].map((n) => (
          <QualityGateMarker key={n} number={n} />
        ))}
      </div>

      <div className="border-t border-slate-200 mt-2">
        {PHASE_MATRIX_ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[14rem_repeat(4,minmax(0,1fr))] items-center border-b border-slate-200 min-h-[60px] py-3 gap-2"
          >
            <div className="text-sm font-medium text-slate-700 pr-4">
              {row.label}
            </div>
            {[1, 2, 3, 4].map((col) => {
              const pill = row.pills.find((p) => p.column === col);
              return (
                <div key={col} className="px-1">
                  {pill && (
                    <span
                      className={`inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium ${
                        PHASE_MATRIX_PILL_STYLES[pill.tone]
                      }`}
                    >
                      {pill.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function QualityGateMarker({ number }: { number: number }) {
  return (
    <div className="flex flex-col items-center pb-1">
      <svg
        viewBox="0 0 40 36"
        className="w-7 h-6"
        fill="none"
        aria-label={`Quality gate ${number}`}
        role="img"
      >
        <polygon
          points="20,3 37,32 3,32"
          fill="#22d3ee"
          stroke="#0891b2"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#0f172a"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          !
        </text>
      </svg>
      <span className="mt-1 text-xs font-medium text-slate-700">{number}</span>
    </div>
  );
}

function TimeProgressSection({ project }: { project: Project }) {
  const scheduledPct = 35;
  const currentPct = 37;
  const finalDate = "06.12.2026";

  const start = new Date(project.startDate);
  const dateMarkers = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setMonth(d.getMonth() + i * 4);
    return `${d.getMonth() + 1}/1/${String(d.getFullYear()).slice(-2)}`;
  });

  return (
    <div className="flex flex-col gap-6">
      <TimeBar
        title="Time Progress Bar Based on the Schedule"
        percent={scheduledPct}
        dateMarkers={dateMarkers}
        rightPrimary={`${scheduledPct}%`}
        rightSecondary={
          <>
            <div className="text-xs text-slate-500">final Date:</div>
            <div className="text-sm font-medium text-slate-900">{finalDate}</div>
          </>
        }
      />
      <TimeBar
        title="Current Time Progress Bar"
        percent={currentPct}
        dateMarkers={dateMarkers}
        markers={DELAYED_MILESTONES.map((m) => ({
          position: m.position,
          number: m.nr,
        }))}
        rightPrimary={`${currentPct}%`}
        rightSecondary={
          <div className="text-xs text-red-600 font-medium">
            27 days behind the schedule
          </div>
        }
      />

      <div className="flex flex-col gap-3 pt-2">
        {DELAYED_MILESTONES.map((m) => (
          <div
            key={m.nr}
            className="flex items-start gap-4 rounded-lg border border-slate-200 p-4"
          >
            <div className="shrink-0 size-10 rounded-md bg-red-500 text-white text-sm font-bold flex items-center justify-center">
              {m.nr}
            </div>
            <p className="flex-1 text-sm text-slate-700 leading-relaxed">
              {m.description}
            </p>
            <button
              type="button"
              className="shrink-0 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-5 py-2 text-sm font-medium text-slate-900 transition-colors"
            >
              View details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimeBar({
  title,
  percent,
  dateMarkers,
  markers,
  rightPrimary,
  rightSecondary,
}: {
  title: string;
  percent: number;
  dateMarkers: string[];
  markers?: { position: number; number: number }[];
  rightPrimary: string;
  rightSecondary: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-6">
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-700 mb-3">{title}</p>
        <div className="relative">
          {markers?.map((m) => (
            <div
              key={m.number}
              className="absolute -top-5 -translate-x-1/2 text-xs font-semibold text-red-600"
              style={{ left: `${m.position}%` }}
            >
              {m.number}
            </div>
          ))}
          <div className="relative h-4 rounded-sm bg-slate-100 overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 bg-slate-900"
              style={{ width: `${percent}%` }}
            />
            {markers?.map((m) => (
              <div
                key={m.number}
                className="absolute inset-y-0 w-1.5 bg-red-500"
                style={{ left: `calc(${m.position}% - 3px)` }}
                aria-label={`Delayed milestone ${m.number}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-400">
          {dateMarkers.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </div>
      <div className="w-40 shrink-0 text-right">
        <div className="text-2xl font-semibold text-slate-900 tabular-nums">
          {rightPrimary}
        </div>
        <div className="mt-1">{rightSecondary}</div>
      </div>
    </div>
  );
}

function RiskSection() {
  const [selectedCell, setSelectedCell] = useState<{
    likelihood: 1 | 2 | 3 | 4 | 5;
    impact: 1 | 2 | 3 | 4 | 5;
  } | null>(null);

  const risksInCell = selectedCell
    ? CONSTRUCTION_RISKS.filter(
        (r) =>
          r.likelihood === selectedCell.likelihood &&
          r.impact === selectedCell.impact,
      )
    : [];

  return (
    <div>
      <p className="text-sm text-slate-500 pt-3">
        Click a cell to view risks at that likelihood and impact level
      </p>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-start">
        <RiskMatrix
          selected={selectedCell}
          onSelect={(l, i) =>
            setSelectedCell((prev) =>
              prev && prev.likelihood === l && prev.impact === i
                ? null
                : { likelihood: l, impact: i },
            )
          }
        />
        <RiskLegend />
      </div>

      {selectedCell && (
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-900">
              Risks in Selected Cell
            </h4>
            <span className="text-xs text-slate-500">
              Likelihood: {LIKELIHOOD_LABELS[selectedCell.likelihood]} · Impact:{" "}
              {IMPACT_LABELS[selectedCell.impact]}
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {risksInCell.length === 0 ? (
              <p className="text-sm text-slate-500">No risks in this category</p>
            ) : (
              risksInCell.map((r) => <RiskCard key={r.id} risk={r} />)
            )}
          </div>
        </div>
      )}

      <div className="mt-8">
        <h4 className="text-sm font-semibold text-slate-900">
          All Construction Risks ({CONSTRUCTION_RISKS.length})
        </h4>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONSTRUCTION_RISKS.map((r) => (
            <RiskCard key={r.id} risk={r} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RiskMatrix({
  selected,
  onSelect,
}: {
  selected: { likelihood: 1 | 2 | 3 | 4 | 5; impact: 1 | 2 | 3 | 4 | 5 } | null;
  onSelect: (l: 1 | 2 | 3 | 4 | 5, i: 1 | 2 | 3 | 4 | 5) => void;
}) {
  const likelihoods: (1 | 2 | 3 | 4 | 5)[] = [5, 4, 3, 2, 1];
  const impacts: (1 | 2 | 3 | 4 | 5)[] = [1, 2, 3, 4, 5];

  return (
    <div className="inline-block">
      <div className="flex">
        <div className="w-24 shrink-0" />
        <div className="flex-1 grid grid-cols-5 gap-1 mb-1">
          {impacts.map((i) => (
            <div
              key={i}
              className="text-xs font-medium text-slate-600 text-center py-1"
            >
              {IMPACT_LABELS[i]}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-stretch">
        <div className="w-24 shrink-0 flex flex-col gap-1 pr-2">
          {likelihoods.map((l) => (
            <div
              key={l}
              className="flex-1 flex items-center justify-end text-xs font-medium text-slate-600 text-right"
            >
              {LIKELIHOOD_LABELS[l]}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-1 flex-1">
          {likelihoods.map((l) =>
            impacts.map((i) => {
              const cell = getRiskCell(l, i);
              const risks = CONSTRUCTION_RISKS.filter(
                (r) => r.likelihood === l && r.impact === i,
              );
              const isSelected =
                selected && selected.likelihood === l && selected.impact === i;
              return (
                <button
                  key={`${l}-${i}`}
                  type="button"
                  onClick={() => onSelect(l, i)}
                  className={`${cell.color} relative aspect-square min-h-[72px] rounded-md text-white/90 text-xs font-semibold flex flex-col items-center justify-center transition-all hover:scale-[1.04] hover:z-10 ${
                    isSelected ? "ring-4 ring-slate-900 ring-offset-1" : ""
                  }`}
                  aria-label={`${LIKELIHOOD_LABELS[l]} likelihood, ${IMPACT_LABELS[i]} impact, ${risks.length} risks`}
                >
                  <span className="drop-shadow-sm">{cell.label}</span>
                  {risks.length > 0 && (
                    <span className="mt-1 inline-flex items-center justify-center size-5 rounded-full bg-white/90 text-slate-900 text-[11px] font-bold">
                      {risks.length}
                    </span>
                  )}
                </button>
              );
            }),
          )}
        </div>
      </div>

      <div className="mt-2 text-xs text-slate-500 text-center pl-24">
        Impact →
      </div>
    </div>
  );
}

function RiskLegend() {
  const levels: { label: string; color: string }[] = [
    { label: "Low", color: "bg-emerald-500" },
    { label: "Low Med", color: "bg-lime-400" },
    { label: "Medium", color: "bg-yellow-400" },
    { label: "Med Hi", color: "bg-orange-400" },
    { label: "High", color: "bg-red-500" },
  ];
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 w-44">
      <p className="text-xs font-semibold text-slate-700 mb-3">Risk Level</p>
      <div className="flex flex-col gap-2">
        {levels.map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <span className={`size-4 rounded ${l.color}`} aria-hidden />
            <span className="text-xs text-slate-700">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskCard({ risk }: { risk: Risk }) {
  const cell = getRiskCell(risk.likelihood, risk.impact);
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <h5 className="font-semibold text-slate-900 text-sm leading-tight">
          {risk.title}
        </h5>
        <span
          className={`${cell.color} text-white text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap`}
        >
          {cell.label}
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
        {risk.description}
      </p>
      <div className="mt-3 flex items-center gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
          <span className="text-slate-500">Likelihood:</span>
          <span className="font-semibold">{LIKELIHOOD_LABELS[risk.likelihood]}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
          <span className="text-slate-500">Impact:</span>
          <span className="font-semibold">{IMPACT_LABELS[risk.impact]}</span>
        </span>
      </div>
    </div>
  );
}

function QualityGateTriangle({ value }: { value: number }) {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 180 160"
        className="w-44 h-40"
        aria-label={`Quality gate ${value}`}
        role="img"
      >
        <polygon
          points="90,12 170,148 10,148"
          fill="#34d399"
          stroke="#059669"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="90"
          y="95"
          textAnchor="middle"
          fontSize="26"
          fontWeight="600"
          fill="#0f172a"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          QG
        </text>
        <text
          x="90"
          y="128"
          textAnchor="middle"
          fontSize="26"
          fontWeight="600"
          fill="#0f172a"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {value}
        </text>
      </svg>
    </div>
  );
}

type DetailItem = { label: string; done?: boolean };
type DetailCardTone = "red" | "green" | "yellow" | "neutral";

const DETAIL_CARD_TONE: Record<
  DetailCardTone,
  { border: string; bg: string; title: string; dot: string }
> = {
  red: {
    border: "border-red-300",
    bg: "bg-red-50/60",
    title: "text-slate-900",
    dot: "bg-red-500",
  },
  green: {
    border: "border-emerald-300",
    bg: "bg-emerald-50/60",
    title: "text-slate-900",
    dot: "bg-emerald-500",
  },
  yellow: {
    border: "border-amber-300",
    bg: "bg-amber-50/70",
    title: "text-slate-900",
    dot: "bg-amber-400",
  },
  neutral: {
    border: "border-slate-200",
    bg: "bg-white",
    title: "text-slate-900",
    dot: "bg-slate-300",
  },
};

function PhaseDetailPanel({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-w-[900px]">
      <div className="flex items-center gap-3 mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          aria-label="Back to phase matrix"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back
        </button>
      </div>

      <div className="relative">
        <div className="bg-[#7a1020] text-white text-center py-3 px-6 text-sm font-semibold rounded-md">
          Angebotsphase
        </div>
      </div>

      <div className="grid grid-cols-2 mt-1.5 gap-1.5">
        <div className="bg-[#7a1020] text-white text-center py-2.5 text-sm font-medium rounded-sm">
          Angebotsbearbeitung
        </div>
        <div className="bg-[#7a1020] text-white text-center py-2.5 text-sm font-medium rounded-sm">
          Vertragsverhandlung &amp; Vergabe
        </div>
      </div>

      <div className="mt-6 relative">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">
          Kunde &amp; Interessensgruppen
        </h4>

        <DetailSubsection label="Organisation & Management">
          <DetailCard
            title="Angebotskommunikation"
            tone="red"
            items={[
              { label: "Kommunikationskonzept und Konzept festgelegt", done: true },
              { label: "Startgespräch Angebotserstellung durchgeführt", done: true },
              {
                label: "Projektteam und Aufgabenverteilung in PMP festgelegt",
                done: true,
              },
            ]}
          />
          <DetailCard
            title="Schlüsselgespräche Angebotsphase"
            tone="neutral"
            items={[
              {
                label:
                  "Schlüsselgespräch Angebotsbearbeitung mit Geschäftsführung durchgeführt",
                done: true,
              },
              {
                label:
                  "Schlüsselgespräch Nachbearbeitung Angebot mit Geschäftsführung durchgeführt",
                done: true,
              },
            ]}
          />
        </DetailSubsection>

        <DetailSubsection label="Projektsteuerung, Controlling & Berichtswesen">
          <DetailCard
            title="Projektsteuerung-Initiierung"
            tone="green"
            items={[
              { label: "Budgetplanung erstellt", done: true },
              {
                label: "Projektsteuerung initiiert, PMP vorbereitet",
                done: true,
              },
              { label: "Normierungskosten ausgewählt", done: false },
              { label: "Projekt-in-System angelegt", done: true },
            ]}
          />
          <DetailCard
            title="Grundlagen der Projektsteuerung"
            tone="neutral"
            items={[
              { label: "Termin- und Baustellungsplanung erstellt", done: true },
              { label: "Recht, Prüfung Angebot durchgeführt", done: true },
              {
                label: "Kostenermittlung und Schlüsselstellenliste erstellt",
                done: true,
              },
              { label: "Cost / Cashflow Forecast erstellt", done: true },
              {
                label:
                  "Chancen und Risiken ausgearbeitet und Maßnahmen festgelegt",
                done: true,
              },
              {
                label:
                  "BNP initiiert, FMV erstellt und Projektbegriffe durchgeführt",
                done: true,
              },
            ]}
          />
        </DetailSubsection>

        <DetailSubsection label="Beschaffung">
          <div className="md:col-span-2">
            <BeschaffungCard />
          </div>
        </DetailSubsection>

        <div className="my-6 flex items-center justify-between gap-3 border-t border-b border-slate-200 py-4">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#7a1020] hover:bg-[#621019] text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors"
          >
            <ChevronLeft className="size-3.5" aria-hidden />
            See previous
          </button>
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Navigate phases
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#7a1020] hover:bg-[#621019] text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors"
          >
            See next
            <ChevronRight className="size-3.5" aria-hidden />
          </button>
        </div>

        <h4 className="text-sm font-semibold text-slate-700 mb-3">
          Planung, Verbauung &amp; Ausführung
        </h4>

        <DetailSubsection>
          <DetailCard
            title="Umfangsdefinition"
            tone="yellow"
            items={[
              { label: "Inhalt und Umfang Planung/Leistung definiert", done: true },
              { label: "BIM und Lean Abwicklungsphase definiert", done: true },
            ]}
          />
          <DetailCard
            title="Planung"
            tone="neutral"
            items={[
              { label: "Baustellen- und Logistikkonzept erstellt", done: true },
              {
                label: "BIM und Lean Abwicklungsphase initiiert und überprüft",
                done: true,
              },
              { label: "Technik-Alternativvorschläge erstellt", done: true },
              {
                label:
                  "Vertrag zwischen Gesellschaftern mit Kunden finalisiert",
                done: true,
              },
            ]}
          />
        </DetailSubsection>

        <CollapsedDetailSection label="Qualität" />
        <CollapsedDetailSection label="Tools & Systeme" />
      </div>
    </div>
  );
}

function DetailSubsection({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      {label && (
        <p className="text-xs font-medium text-slate-500 mb-2">{label}</p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function DetailCard({
  title,
  tone,
  items,
}: {
  title: string;
  tone: DetailCardTone;
  items: DetailItem[];
}) {
  const styles = DETAIL_CARD_TONE[tone];
  return (
    <div
      className={`rounded-lg border ${styles.border} ${styles.bg} p-4 flex flex-col`}
    >
      <h5 className={`text-sm font-semibold ${styles.title} mb-3`}>{title}</h5>
      <ul className="flex flex-col divide-y divide-slate-200/70">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 py-2 text-xs text-slate-700"
          >
            <span
              className={`mt-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-sm ${
                item.done ? styles.dot : "border border-slate-300 bg-white"
              }`}
              aria-hidden
            >
              {item.done && <Check className="size-2.5 text-white" aria-hidden />}
            </span>
            <span className="flex-1 leading-snug">{item.label}</span>
            <button
              type="button"
              className="shrink-0 text-[11px] font-medium text-slate-500 hover:text-slate-900 underline-offset-2 hover:underline"
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BeschaffungCard() {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-3.5 items-center justify-center rounded-sm bg-amber-400">
            <Check className="size-2.5 text-white" aria-hidden />
          </span>
          <h5 className="text-sm font-semibold text-slate-900">
            Beschaffungsübersicht und -strategie festgelegt
          </h5>
        </div>
        <span className="inline-flex items-center rounded-md bg-blue-100 text-blue-700 border border-blue-200 px-2 py-0.5 text-[11px] font-semibold">
          Dialog
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
        <div className="flex items-center gap-2">
          <Calendar className="size-3.5 text-slate-500" aria-hidden />
          <span className="text-slate-500">scheduled deadline:</span>
          <span className="font-semibold">01.2026</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="size-3.5 text-slate-500" aria-hidden />
          <span className="text-slate-500">estimated completion:</span>
          <span className="font-semibold">02.2026</span>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <FileText className="size-3.5 text-slate-500" aria-hidden />
          <span>Related documents:</span>
        </div>
        <a
          href="#"
          className="mt-1 inline-block text-xs font-medium text-blue-600 hover:text-blue-700 underline"
        >
          link to Centric database
        </a>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-700">
          <AlertCircle className="size-3.5" aria-hidden />
          <span>Key disruptions:</span>
        </div>
        <ul className="mt-1 pl-5 text-xs text-red-600 list-disc space-y-0.5">
          <li>Missing preparation documentation</li>
          <li>Team absences</li>
        </ul>
        <button
          type="button"
          className="mt-2 text-[11px] font-medium text-slate-500 hover:text-slate-900 underline-offset-2 hover:underline"
        >
          add more
        </button>
      </div>
    </div>
  );
}

function NewProjectModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (p: Project) => void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState<ProjectType | "">("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "">("");
  const [phase, setPhase] = useState<string>("");
  const [team, setTeam] = useState<string>("");
  const [manager, setManager] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = original;
    };
  }, [onClose]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !type ||
      !location.trim() ||
      !budget ||
      !startDate ||
      !endDate ||
      !status ||
      !phase ||
      !team ||
      !manager.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }
    const project: Project = {
      id: `p-${Date.now()}`,
      name: name.trim(),
      location: location.trim(),
      status: status as ProjectStatus,
      progress: 0,
      phase,
      budget: Number(budget),
      spent: 0,
      startDate,
      expectedCompletion: endDate,
      manager: manager.trim(),
      team: Number(team),
      type: type as ProjectType,
    };
    onAdd(project);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="New project form"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 size-9 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900"
          aria-label="Close"
        >
          <X className="size-5" aria-hidden />
        </button>

        <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center gap-3">
          <svg
            viewBox="0 0 44 44"
            className="size-9"
            fill="none"
            aria-hidden
            role="img"
          >
            <text
              x="2"
              y="20"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontWeight="800"
              fontSize="18"
              fill="#7a1020"
              letterSpacing="-0.5"
            >
              W
            </text>
            <text
              x="12"
              y="38"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontWeight="800"
              fontSize="18"
              fill="#7a1020"
              letterSpacing="-0.5"
            >
              M
            </text>
          </svg>
          <h2 className="text-lg font-semibold text-[#7a1020]">
            Construction Project Management
          </h2>
        </div>

        <form onSubmit={onSubmit} className="p-6">
          <h3 className="text-sm font-semibold text-[#7a1020] mb-5">
            Input Construction Project Information
          </h3>

          <div className="flex flex-col gap-4">
            <Field label="Project Name:">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Riverside Office Tower"
                className="w-full rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
              />
            </Field>

            <Field label="Project Type:">
              <SelectWithChevron
                value={type}
                onChange={(v) => setType(v as ProjectType | "")}
              >
                <option value="" disabled>
                  --Select Project Type--
                </option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </SelectWithChevron>
            </Field>

            <Field label="Location:">
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
                  aria-hidden
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Country"
                  className="w-full rounded-md bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
                />
              </div>
            </Field>

            <Field label="Area (m²):">
              <div className="relative">
                <Package
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
                  aria-hidden
                />
                <input
                  type="number"
                  min="0"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-md bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
                />
              </div>
            </Field>

            <Field label="Budget ($):">
              <div className="relative">
                <DollarSign
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
                  aria-hidden
                />
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-md bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
                />
              </div>
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Start Date:">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400"
                />
              </Field>

              <Field label="Expected End Date:">
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-md bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400"
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Status:">
                <SelectWithChevron
                  value={status}
                  onChange={(v) => setStatus(v as ProjectStatus | "")}
                >
                  <option value="" disabled>
                    --Select Status--
                  </option>
                  <option value="on-track">On Track</option>
                  <option value="at-risk">At Risk</option>
                  <option value="delayed">Delayed</option>
                  <option value="completed">Completed</option>
                </SelectWithChevron>
              </Field>

              <Field label="Current Phase:">
                <SelectWithChevron
                  value={phase}
                  onChange={(v) => setPhase(v)}
                >
                  <option value="" disabled>
                    --Select Phase--
                  </option>
                  {PHASES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </SelectWithChevron>
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Team Size:">
                <div className="relative">
                  <Users
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
                    aria-hidden
                  />
                  <input
                    type="number"
                    min="1"
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                    placeholder="1"
                    className="w-full rounded-md bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
                  />
                </div>
              </Field>

              <Field label="Project Lead:">
                <div className="relative">
                  <User
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400"
                    aria-hidden
                  />
                  <input
                    type="text"
                    value={manager}
                    onChange={(e) => setManager(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-md bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400"
                  />
                </div>
              </Field>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-xs text-red-600 font-medium" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            <FileText className="size-4" aria-hidden />
            Submit Data
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function SelectWithChevron({
  children,
  value,
  onChange,
}: {
  children: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none w-full rounded-md bg-slate-50 border border-slate-200 pl-3 pr-9 py-2 text-sm text-slate-700 focus:outline-none focus:bg-white focus:border-slate-400"
      >
        {children}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none"
        aria-hidden
      />
    </div>
  );
}

function CollapsedDetailSection({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 border-t border-slate-200 pt-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 rounded"
      >
        <span className="text-sm font-semibold text-slate-700">{label}</span>
        {open ? (
          <ChevronUp className="size-4 text-slate-400" aria-hidden />
        ) : (
          <ChevronDown className="size-4 text-slate-400" aria-hidden />
        )}
      </button>
      {open && (
        <p className="mt-2 text-xs text-slate-500">
          No further details available in this view.
        </p>
      )}
    </div>
  );
}
