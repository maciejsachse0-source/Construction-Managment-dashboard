export type ProjectStatus = "on-track" | "at-risk" | "delayed" | "completed";
export type ProjectType = "Commercial" | "Residential" | "Infrastructure" | "Healthcare";

export type Project = {
  id: string;
  name: string;
  location: string;
  status: ProjectStatus;
  progress: number;
  phase: string;
  budget: number;
  spent: number;
  startDate: string;
  expectedCompletion: string;
  manager: string;
  team: number;
  type: ProjectType;
};

export const PROJECTS: Project[] = [
  {
    id: "1",
    name: "Downtown Office Complex",
    location: "Berlin, Germany",
    status: "on-track",
    progress: 67,
    phase: "Project Phase",
    budget: 45_000_000,
    spent: 28_500_000,
    startDate: "2024-01-15",
    expectedCompletion: "2025-06-30",
    manager: "Sarah Johnson",
    team: 87,
    type: "Commercial",
  },
  {
    id: "2",
    name: "Riverside Residential Towers",
    location: "Munich, Germany",
    status: "at-risk",
    progress: 42,
    phase: "Proposal Phase",
    budget: 78_000_000,
    spent: 15_600_000,
    startDate: "2024-03-01",
    expectedCompletion: "2025-12-15",
    manager: "Michael Chen",
    team: 124,
    type: "Residential",
  },
  {
    id: "3",
    name: "Central Park Bridge Renovation",
    location: "Hamburg, Germany",
    status: "delayed",
    progress: 31,
    phase: "Acquisition",
    budget: 12_000_000,
    spent: 1_200_000,
    startDate: "2024-02-10",
    expectedCompletion: "2025-04-20",
    manager: "David Martinez",
    team: 45,
    type: "Infrastructure",
  },
  {
    id: "4",
    name: "Harbor Medical Center",
    location: "Frankfurt, Germany",
    status: "on-track",
    progress: 89,
    phase: "Customer Service",
    budget: 95_000_000,
    spent: 82_000_000,
    startDate: "2023-06-01",
    expectedCompletion: "2025-03-30",
    manager: "Emily Rodriguez",
    team: 156,
    type: "Healthcare",
  },
  {
    id: "5",
    name: "Greenfield Shopping Mall",
    location: "Cologne, Germany",
    status: "completed",
    progress: 100,
    phase: "Completion",
    budget: 52_000_000,
    spent: 49_500_000,
    startDate: "2023-01-20",
    expectedCompletion: "2024-10-15",
    manager: "James Wilson",
    team: 98,
    type: "Commercial",
  },
  {
    id: "6",
    name: "Metro Station Expansion",
    location: "Stuttgart, Germany",
    status: "on-track",
    progress: 55,
    phase: "Project Phase",
    budget: 34_000_000,
    spent: 19_000_000,
    startDate: "2024-04-15",
    expectedCompletion: "2026-01-30",
    manager: "Lisa Anderson",
    team: 72,
    type: "Infrastructure",
  },
];

export const STATUS_CONFIG: Record<
  ProjectStatus,
  {
    label: string;
    text: string;
    bg: string;
    border: string;
    dot: string;
    leftBorder: string;
  }
> = {
  "on-track": {
    label: "On Track",
    text: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    dot: "bg-green-500",
    leftBorder: "border-l-green-500",
  },
  "at-risk": {
    label: "At Risk",
    text: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
    dot: "bg-yellow-500",
    leftBorder: "border-l-yellow-500",
  },
  delayed: {
    label: "Delayed",
    text: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    dot: "bg-red-500",
    leftBorder: "border-l-red-500",
  },
  completed: {
    label: "Completed",
    text: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    dot: "bg-blue-500",
    leftBorder: "border-l-blue-500",
  },
};

export const PROJECT_TYPES: ProjectType[] = [
  "Commercial",
  "Residential",
  "Infrastructure",
  "Healthcare",
];

export function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export type MilestoneStatus = "on-track" | "at-risk" | "delayed";

export type Milestone = {
  nr: number;
  status: MilestoneStatus;
  description: string;
};

export const MILESTONES_BY_PROJECT: Record<string, Milestone[]> = {
  "1": [
    {
      nr: 18,
      status: "on-track",
      description: "Offer updated after final customer agreement S3 Excavation pit",
    },
    {
      nr: 19,
      status: "delayed",
      description: "Planning schedule created and process planning adjusted S5 Lean",
    },
    {
      nr: 20,
      status: "at-risk",
      description: "Opportunities and risks were analyzed and measures were defined",
    },
  ],
  "2": [
    {
      nr: 12,
      status: "at-risk",
      description: "Foundation drawings approved pending structural engineer review",
    },
    {
      nr: 13,
      status: "on-track",
      description: "Material procurement contracts signed with preferred suppliers",
    },
    {
      nr: 14,
      status: "delayed",
      description: "Site access roads construction delayed due to weather conditions",
    },
  ],
  "3": [
    {
      nr: 7,
      status: "delayed",
      description: "Environmental impact assessment submitted to authorities",
    },
    {
      nr: 8,
      status: "delayed",
      description: "Bridge load capacity recalculation pending third party audit",
    },
    {
      nr: 9,
      status: "at-risk",
      description: "Traffic diversion plan requires coordination with city council",
    },
  ],
  "4": [
    {
      nr: 34,
      status: "on-track",
      description: "Medical equipment installation scheduled per commissioning plan",
    },
    {
      nr: 35,
      status: "on-track",
      description: "Staff training program begins ahead of operational handover",
    },
    {
      nr: 36,
      status: "at-risk",
      description: "Regulatory compliance certification awaiting final inspection",
    },
  ],
  "5": [
    {
      nr: 42,
      status: "on-track",
      description: "Final snagging completed and handover documentation signed",
    },
    {
      nr: 43,
      status: "on-track",
      description: "Tenants inducted and retail units officially opened to public",
    },
    {
      nr: 44,
      status: "on-track",
      description: "Warranty period initiated with maintenance SLAs in place",
    },
  ],
  "6": [
    {
      nr: 21,
      status: "on-track",
      description: "Tunnel boring machine reached intermediate station as planned",
    },
    {
      nr: 22,
      status: "at-risk",
      description: "Overhead line equipment supplier confirmed revised delivery date",
    },
    {
      nr: 23,
      status: "on-track",
      description: "Station architectural concepts approved by municipal design board",
    },
  ],
};

export const MILESTONE_STATUS_COLOR: Record<MilestoneStatus, string> = {
  "on-track": "bg-emerald-500",
  "at-risk": "bg-amber-400",
  delayed: "bg-red-500",
};

export function qualityGateForProject(p: Project): number {
  if (p.status === "completed") return 5;
  const phaseIdx = [
    "Acquisition",
    "Proposal Phase",
    "Project Phase",
    "Customer Service",
    "Completion",
  ].indexOf(p.phase);
  return Math.max(1, phaseIdx + 1);
}

export type PhaseMatrixPillTone = "red" | "green" | "yellow" | "neutral";

export type PhaseMatrixPill = {
  label: string;
  tone: PhaseMatrixPillTone;
  column: 1 | 2 | 3 | 4;
};

export type PhaseMatrixRow = {
  label: string;
  pills: PhaseMatrixPill[];
};

export const PHASE_MATRIX_ROWS: PhaseMatrixRow[] = [
  { label: "Kunde & Interessensgruppen", pills: [] },
  {
    label: "Organisation & Management",
    pills: [
      { label: "Angebotskommunikation", tone: "red", column: 1 },
      { label: "Schlussgespräche Angebotsphase", tone: "neutral", column: 2 },
    ],
  },
  {
    label: "Projektsteuerung, Controlling & Berichtswesen",
    pills: [
      { label: "Projektsteuerung-Initiierung", tone: "green", column: 1 },
      { label: "Grundlagen der Projektsteuerung", tone: "neutral", column: 2 },
    ],
  },
  {
    label: "Beschaffung",
    pills: [{ label: "Umfangsdefinition", tone: "yellow", column: 1 }],
  },
  {
    label: "Planung, Vorbereitung & Ausführung",
    pills: [
      { label: "Beschaffungsübersicht", tone: "yellow", column: 1 },
      { label: "Planung", tone: "neutral", column: 2 },
    ],
  },
  { label: "Qualität", pills: [] },
  { label: "Tools & Systeme", pills: [] },
];

export type DelayedMilestone = {
  nr: number;
  /** Position on the Current Time Progress Bar as a 0-100 percentage. */
  position: number;
  description: string;
};

export type Risk = {
  id: string;
  title: string;
  description: string;
  likelihood: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
};

export const CONSTRUCTION_RISKS: Risk[] = [
  {
    id: "1",
    title: "Adverse Weather Conditions",
    description:
      "Heavy rain or extreme temperatures causing construction delays and unsafe working conditions",
    likelihood: 4,
    impact: 3,
  },
  {
    id: "2",
    title: "Budget Overrun",
    description:
      "Material cost increases and unexpected site conditions exceeding allocated budget",
    likelihood: 3,
    impact: 5,
  },
  {
    id: "3",
    title: "Worker Safety Incident",
    description:
      "Potential injuries from falls, equipment operation, or hazardous materials",
    likelihood: 2,
    impact: 5,
  },
  {
    id: "4",
    title: "Equipment Failure",
    description: "Breakdown of critical machinery causing project delays",
    likelihood: 3,
    impact: 3,
  },
  {
    id: "5",
    title: "Supply Chain Disruption",
    description: "Delays in material delivery affecting construction timeline",
    likelihood: 4,
    impact: 4,
  },
  {
    id: "6",
    title: "Permit Delays",
    description: "Regulatory approval delays for construction phases",
    likelihood: 2,
    impact: 3,
  },
  {
    id: "7",
    title: "Soil Instability",
    description: "Unexpected ground conditions requiring additional foundation work",
    likelihood: 2,
    impact: 4,
  },
  {
    id: "8",
    title: "Labor Shortage",
    description: "Insufficient skilled workers available for critical construction phases",
    likelihood: 3,
    impact: 4,
  },
  {
    id: "9",
    title: "Subcontractor Performance Issues",
    description: "Quality concerns or delays from subcontracted work",
    likelihood: 3,
    impact: 4,
  },
  {
    id: "10",
    title: "Design Changes During Construction",
    description: "Client-requested modifications requiring rework and additional costs",
    likelihood: 4,
    impact: 3,
  },
  {
    id: "11",
    title: "Electrical System Overload",
    description: "Temporary power supply insufficient for construction equipment needs",
    likelihood: 2,
    impact: 3,
  },
];

export const LIKELIHOOD_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  5: "Very Likely",
  4: "Likely",
  3: "Possible",
  2: "Unlikely",
  1: "Very Unlikely",
};

export const IMPACT_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "Negligible",
  2: "Minor",
  3: "Moderate",
  4: "Significant",
  5: "Severe",
};

export function getRiskCell(
  likelihood: 1 | 2 | 3 | 4 | 5,
  impact: 1 | 2 | 3 | 4 | 5,
): { label: string; color: string } {
  const table: Record<number, Record<number, { label: string; color: string }>> = {
    5: {
      1: { label: "Low Med", color: "bg-lime-400" },
      2: { label: "Medium", color: "bg-yellow-400" },
      3: { label: "Med Hi", color: "bg-orange-400" },
      4: { label: "High", color: "bg-red-500" },
      5: { label: "High", color: "bg-red-500" },
    },
    4: {
      1: { label: "Low", color: "bg-emerald-500" },
      2: { label: "Low Med", color: "bg-lime-400" },
      3: { label: "Medium", color: "bg-yellow-400" },
      4: { label: "Med Hi", color: "bg-orange-400" },
      5: { label: "High", color: "bg-red-500" },
    },
    3: {
      1: { label: "Low", color: "bg-emerald-500" },
      2: { label: "Low Med", color: "bg-lime-400" },
      3: { label: "Medium", color: "bg-yellow-400" },
      4: { label: "Med Hi", color: "bg-orange-400" },
      5: { label: "Med Hi", color: "bg-orange-500" },
    },
    2: {
      1: { label: "Low", color: "bg-emerald-500" },
      2: { label: "Low Med", color: "bg-lime-400" },
      3: { label: "Low Med", color: "bg-lime-300" },
      4: { label: "Medium", color: "bg-yellow-400" },
      5: { label: "Med Hi", color: "bg-orange-400" },
    },
    1: {
      1: { label: "Low", color: "bg-emerald-500" },
      2: { label: "Low", color: "bg-emerald-400" },
      3: { label: "Low Med", color: "bg-lime-300" },
      4: { label: "Medium", color: "bg-yellow-400" },
      5: { label: "Medium", color: "bg-yellow-400" },
    },
  };
  return table[likelihood][impact];
}

export const DELAYED_MILESTONES: DelayedMilestone[] = [
  {
    nr: 8,
    position: 18,
    description:
      'The milestone "Developed opportunities and risks and defined measures" was delayed because unexpectedly additional coordination was required between the involved departments.',
  },
  {
    nr: 12,
    position: 41,
    description:
      'The milestone "Stakeholder Requirements Defined and Approved" was delayed because several key stakeholders were unavailable for the scheduled review sessions, requiring the team to extend the consultation period to gather all necessary approvals.',
  },
];
