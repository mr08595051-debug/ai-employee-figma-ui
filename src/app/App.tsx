import { useState, useEffect, type ReactNode } from "react"
import {
  createBrowserRouter,
  RouterProvider,
  useNavigate,
  useLocation,
} from "react-router"
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Monitor,
  GraduationCap,
  BookOpen,
  Network,
  Brain,
  MessageSquare,
  Activity,
  ShieldCheck,
  RefreshCw,
  AppWindow,
  ChartNoAxesCombined,
  HeartPulse,
  Settings,
  FlaskConical,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  Search,
  Bell,
  Pause,
  Play,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Check,
  CheckCheck,
  Clock3,
  CircleHelp,
  MoreHorizontal,
  X,
  Square,
  Shield,
  ExternalLink,
  AlertTriangle,
  LockKeyhole,
  FileText,
  Video,
  Eye,
  Upload,
  Circle,
  CheckCircle2,
  Command,
  Sun,
  Moon,
  Laptop,
  SlidersHorizontal,
  Download,
  Folder,
  UserRound,
  Keyboard,
  Filter,
  List,
  Grid2X2,
  Target,
  Info,
  Zap,
  RotateCcw,
  Minus,
  Maximize2,
  Send,
  GitBranch,
  PanelRight,
  type LucideIcon,
} from "lucide-react"

type Job = {
  name: string
  status: string
  progress: number
  skill: string
  priority: string
  detail: string
  deadline: string
}
type Skill = {
  name: string
  competence: number
  status: string
  executions: number
  category: string
}
const initialJobs: Job[] = [
  {
    name: "Customer Order Review",
    status: "Working",
    progress: 72,
    skill: "Customer Order Processing",
    priority: "High",
    detail: "Confirm delivery details",
    deadline: "Today, 12:00 PM",
  },
  {
    name: "Weekly Supplier Report",
    status: "Waiting",
    progress: 41,
    skill: "Report Preparation",
    priority: "Normal",
    detail: "Waiting for supplier response",
    deadline: "Today, 4:00 PM",
  },
  {
    name: "Spreadsheet Cleanup",
    status: "Ready",
    progress: 0,
    skill: "Spreadsheet Analysis",
    priority: "Normal",
    detail: "Eligible for next work slot",
    deadline: "Today, 5:00 PM",
  },
  {
    name: "Customer Refund Approval",
    status: "Needs Approval",
    progress: 94,
    skill: "Customer Order Processing",
    priority: "High",
    detail: "Approve final refund submission",
    deadline: "Today, 2:00 PM",
  },
  {
    name: "Inventory Record Update",
    status: "Completed",
    progress: 100,
    skill: "Inventory Management",
    priority: "Normal",
    detail: "All updates verified",
    deadline: "Completed at 9:42 AM",
  },
]
const initialSkills: Skill[] = [
  {
    name: "Customer Order Processing",
    competence: 87,
    status: "Supervised Ready",
    executions: 124,
    category: "Operations",
  },
  {
    name: "Spreadsheet Analysis",
    competence: 96,
    status: "Certified",
    executions: 86,
    category: "Data & reporting",
  },
  {
    name: "Report Preparation",
    competence: 92,
    status: "Ready",
    executions: 43,
    category: "Data & reporting",
  },
  {
    name: "Inventory Management",
    competence: 91,
    status: "Ready",
    executions: 67,
    category: "Operations",
  },
  {
    name: "Supplier Entry",
    competence: 64,
    status: "Needs Evidence",
    executions: 12,
    category: "Operations",
  },
  {
    name: "Email Triage",
    competence: 78,
    status: "Learning",
    executions: 21,
    category: "Communication",
  },
]
const dimensions: [string, number | null][] = [
  ["Goal understanding", 100],
  ["Workflow understanding", 96],
  ["Target & entity understanding", 92],
  ["Sequence understanding", 94],
  ["Branch understanding", 78],
  ["Decision rules", 88],
  ["Verification", 91],
  ["Exception handling", 65],
  ["Recovery", 72],
  ["Context generalization", 81],
  ["Unseen-case performance", null],
  ["Supervised reliability", 90],
  ["Confidence calibration", 86],
]
const events = [
  {
    time: "10:49",
    title: "Delivery details verified",
    body: "Customer C1041 · Customer Order Review",
    type: "Verification",
    icon: CheckCircle2,
  },
  {
    time: "10:46",
    title: "Alternate route successfully verified",
    body: "Record lock resolved · Original goal resumed",
    type: "Recovery",
    icon: RefreshCw,
  },
  {
    time: "10:45",
    title: "Record temporarily locked",
    body: "Safe recovery started · Attempt 1 of 3",
    type: "Problem",
    icon: AlertTriangle,
  },
  {
    time: "10:43",
    title: "Customer record opened",
    body: "Identity verified · Customer C1041",
    type: "Action",
    icon: AppWindow,
  },
  {
    time: "10:41",
    title: "Customer Order Review started",
    body: "Using Customer Order Processing · Supervised mode",
    type: "Work",
    icon: BriefcaseBusiness,
  },
]
const navGroups = [
  { label: "", items: [["Dashboard", LayoutDashboard]] },
  {
    label: "WORK",
    items: [
      ["Work", BriefcaseBusiness],
      ["Live Work", Monitor],
      ["Approvals", ShieldCheck],
    ],
  },
  {
    label: "LEARN & UNDERSTAND",
    items: [
      ["Skills", GraduationCap],
      ["Learning", BookOpen],
      ["Knowledge", Network],
      ["Memory", Brain],
    ],
  },
  {
    label: "MANAGE",
    items: [
      ["Chat", MessageSquare],
      ["Activity", Activity],
      ["Recovery", RefreshCw],
      ["Applications", AppWindow],
      ["Reports", ChartNoAxesCombined],
    ],
  },
] as { label: string; items: [string, LucideIcon][] }[]
const btn =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-[12px] font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
const primary = `${btn} border-primary bg-primary text-primary-foreground hover:bg-primary/90`
const field =
  "w-full rounded-md border border-border bg-card px-3 py-2.5 text-[13px] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
function Status({ value, small = false }: { value: string; small?: boolean }) {
  const tone = /Working|Learning|Analyzing|Observing|Starting|Thinking|Replanning/.test(value)
    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
    : /Needs|Waiting|Pending|Partial|Stale|Warning|Degraded|Stopping/.test(value)
      ? "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"
      : /Failed|Offline|Invalidated|Blocked|Rejected|Error|Unavailable/.test(value)
        ? "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300"
        : /Recover/.test(value)
          ? "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
          : /Paused|Unknown|Not Tested|Hypothesis|Archived|Disabled|^New$/.test(value)
            ? "bg-muted text-muted-foreground"
            : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2 py-1 ${
        small ? "text-[10px]" : "text-[11px]"
      } font-medium ${tone}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  )
}
function Button({
  children,
  onClick,
  main = false,
  className = "",
  disabled = false,
}: {
  children: ReactNode
  onClick?: () => void
  main?: boolean
  className?: string
  disabled?: boolean
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`${main ? primary : btn} ${className}`}
    >
      {children}
    </button>
  )
}
function Card({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-lg border border-border bg-card ${className}`}>
      {children}
    </section>
  )
}
function SectionTitle({
  children,
  action,
}: {
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-4">
      <h2 className="text-[13px] font-semibold">{children}</h2>
      {action}
    </div>
  )
}
function Progress({
  value,
  color = "bg-primary",
}: {
  value: number
  color?: string
}) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
function IconBox({
  icon: Icon,
  className = "",
}: {
  icon: LucideIcon
  className?: string
}) {
  return (
    <div
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground ${className}`}
    >
      <Icon size={17} strokeWidth={1.6} />
    </div>
  )
}
function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 text-[11px] text-muted-foreground">{label}</div>
      <div className="text-[12px] font-medium">{children}</div>
    </div>
  )
}
function Tabs({
  items,
  active,
  set,
}: {
  items: string[]
  active: string
  set: (value: string) => void
}) {
  return (
    <div className="flex gap-6 overflow-x-auto border-b border-border px-1">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => set(item)}
          className={`shrink-0 border-b-2 pb-3 pt-2 text-[12px] ${
            active === item
              ? "border-primary font-semibold text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
function Timeline({ compact = false }: { compact?: boolean }) {
  return (
    <div className="px-5 pb-2">
      {events.slice(0, compact ? 4 : 5).map((event, index) => (
        <div key={event.time + event.title} className="flex gap-3">
          <div className="relative flex flex-col items-center">
            <div
              className={`z-10 flex h-7 w-7 items-center justify-center rounded-full ${
                event.type === "Problem"
                  ? "bg-amber-50 text-amber-600"
                  : event.type === "Recovery"
                    ? "bg-violet-50 text-violet-600"
                    : "bg-muted text-primary"
              }`}
            >
              <event.icon size={13} />
            </div>
            {index < 4 && <div className="min-h-6 w-px flex-1 bg-border" />}
          </div>
          <div className="min-w-0 flex-1 pb-5 pt-1">
            <div className="flex justify-between gap-3">
              <p className="text-[12px] font-medium">{event.title}</p>
              <span className="text-[10px] text-muted-foreground">
                {event.time}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {event.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function Workspace() {
  const navigate = useNavigate()
  const location = useLocation()
  const page = decodeURIComponent(location.pathname.slice(1)) || "Dashboard"
  const [collapsed, setCollapsed] = useState(false)
  const [theme, setTheme] = useState("Light")
  const [employee, setEmployee] = useState("Working")
  const [name, setName] = useState("Ava")
  const [jobs, setJobs] = useState(initialJobs)
  const [skills, setSkills] = useState(initialSkills)
  const [selectedJob, setSelectedJob] = useState(initialJobs[0])
  const [selectedSkill, setSelectedSkill] = useState(initialSkills[0])
  const [tab, setTab] = useState("Overview")
  const [filter, setFilter] = useState("All")
  const [search, setSearch] = useState("")
  const [modal, setModal] = useState("")
  const [drawer, setDrawer] = useState("")
  const [toast, setToast] = useState("")
  const [command, setCommand] = useState("")
  const [skillName, setSkillName] = useState("")
  const [skillDescription, setSkillDescription] = useState("")
  const [source, setSource] = useState("Watch me perform the work")
  const [step, setStep] = useState(1)
  const [session, setSession] = useState(1)
  const [learning, setLearning] = useState("Learning")
  const [assignment, setAssignment] = useState("")
  const [advanced, setAdvanced] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [messages, setMessages] = useState<{ text: string; human: boolean }[]>(
    [],
  )
  const [approvalStatus, setApprovalStatus] = useState("Pending")
  const [liveState, setLiveState] = useState("Working")
  const [setting, setSetting] = useState("Employee")
  const [density, setDensity] = useState("Comfortable")
  const [offline, setOffline] = useState(false)
  const [videoState, setVideoState] = useState("Upload")
  const [fileName, setFileName] = useState("")
  const [autonomy, setAutonomy] = useState("Supervised")
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1366px)")
    const resize = () => setCollapsed(media.matches)
    resize()
    media.addEventListener("change", resize)
    return () => media.removeEventListener("change", resize)
  }, [])
  useEffect(() => {
    if (!modal && !drawer) return
    const previous = document.activeElement as HTMLElement | null
    const dialog = document.querySelector('[role="dialog"]') as HTMLElement | null
    if (!dialog) return
    const targets = () => Array.from(dialog.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select, textarea, a[href], [tabindex="0"]')).filter(element => element.offsetParent !== null)
    const input = dialog.querySelector<HTMLElement>('input:not([type="file"]), textarea, select')
    ;(input || targets()[0])?.focus()
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return
      const elements = targets()
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener("keydown", trap)
    return () => {
      document.removeEventListener("keydown", trap)
      previous?.focus()
    }
  }, [modal, drawer])
  const go = (destination: string) => {
    navigate(
      destination === "Dashboard" ? "/" : `/${encodeURIComponent(destination)}`,
    )
    setTab("Overview")
    setFilter("All")
    setSearch("")
    setDrawer("")
  }
  const notify = (message: string) => setToast(message)
  const openJob = (job: Job) => {
    setSelectedJob(job)
    go("Job Detail")
  }
  const openSkill = (skill: Skill) => {
    setSelectedSkill(skill)
    go("Skill Detail")
  }
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () =>
      document.documentElement.classList.toggle(
        "dark",
        theme === "Dark" || (theme === "System" && media.matches),
      )
    apply()
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [theme])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(""), 4500)
    return () => clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModal("")
        setDrawer("")
      }
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setModal("Command Palette")
      }
      if (event.ctrlKey && event.key.toLowerCase() === "n") {
        event.preventDefault()
        if (event.shiftKey) {
          setModal("Add Skill")
          setStep(1)
        } else setModal("New Work")
      }
      if (event.ctrlKey && event.key.toLowerCase() === "p") {
        event.preventDefault()
        setModal("Pause AI")
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])
  const updateJob = (status: string) => {
    const updated = { ...selectedJob, status }
    setSelectedJob(updated)
    setJobs((current) =>
      current.map((job) => (job.name === updated.name ? updated : job)),
    )
    notify(`Job ${status.toLowerCase()}. Verified progress preserved.`)
  }
  const startLearning = () => {
    setLearning("Learning")
    setModal("")
    go(
      source === "Upload tutorial video"
        ? "Video Learning"
        : source === "Give written instructions"
          ? "Written Instructions"
          : "Live Learning",
    )
  }
  const newSkill = () => {
    const skill = {
      name: skillName || "New Operations Skill",
      competence: 0,
      status: "Learning",
      executions: 0,
      category: "Operations",
    }
    setSelectedSkill(skill)
    setSkills((current) => [...current, skill])
    startLearning()
  }
  const createWork = () => {
    const job: Job = {
      name: assignment.trim() || `Work with ${selectedSkill.name}`,
      status: "Ready",
      progress: 0,
      skill: selectedSkill.name,
      priority: "Normal",
      detail: "Observe current reality and prepare a safe plan",
      deadline: "No deadline",
    }
    setJobs((current) => [job, ...current])
    setSelectedJob(job)
    setModal("")
    go("Job Detail")
    notify("Work request created. Awaiting supervised start.")
  }
  const pageHeader = (title: string, subtitle: string, actions?: ReactNode) => (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="mb-1 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span>Workspace</span>
          <ChevronRight size={11} />
          <span>{title}</span>
        </div>
        <h1 className="text-[25px] font-semibold leading-9 tracking-[-0.4px]">
          {title}
        </h1>
        <p className="mt-1 text-[12px] text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2 pt-5">{actions}</div>
    </div>
  )
  const metric = (
    label: string,
    value: string,
    foot: string,
    Icon: LucideIcon,
    highlight = false,
  ) => (
    <Card key={label} className="min-w-0 px-4 py-3.5">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-[11px]">{label}</span>
        <Icon size={14} />
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-[27px] font-semibold leading-8 tracking-[-0.5px]">
          {value}
        </span>
        {highlight && <span className="text-[10px] text-primary">↑ 12%</span>}
      </div>
      <p className="mt-1 text-[10px] text-muted-foreground">{foot}</p>
    </Card>
  )
  const toolbar = (placeholder: string, controls?: ReactNode) => (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="relative w-64">
        <Search
          size={14}
          className="absolute left-3 top-2.5 text-muted-foreground"
        />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={placeholder}
          className={`${field} py-2 pl-9`}
        />
      </div>
      <div className="flex gap-2">
        {controls}
        <Button onClick={() => setDrawer("View options")}>
          <SlidersHorizontal size={13} />
          View options
        </Button>
      </div>
    </div>
  )
  const jobsTable = (compact = false) => (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] text-left text-[12px]">
        <thead className="sticky top-0 bg-muted/50 text-[10px] font-medium text-muted-foreground">
          <tr>
            {[
              "Job name",
              "Status",
              "Progress",
              ...(compact ? [] : ["Priority", "Assigned skill"]),
              "Deadline",
              "",
            ].map((title, index) => (
              <th key={index} className="px-5 py-3 font-medium">
                <button
                  onClick={() => {
                    if (title === "Job name")
                      setJobs((current) =>
                        [...current].sort((first, second) =>
                          first.name.localeCompare(second.name),
                        ),
                      )
                    else if (title === "Progress")
                      setJobs((current) =>
                        [...current].sort(
                          (first, second) => second.progress - first.progress,
                        ),
                      )
                  }}
                >
                  {title}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jobs
            .filter(
              (job) =>
                (filter === "All" || job.status === filter) &&
                job.name.toLowerCase().includes(search.toLowerCase()),
            )
            .slice(0, compact ? 4 : 50)
            .map((job) => (
              <tr
                key={job.name}
                onClick={() => openJob(job)}
                onContextMenu={(event) => {
                  event.preventDefault()
                  setSelectedJob(job)
                  setDrawer("Job actions")
                }}
                className="cursor-pointer border-t border-border hover:bg-muted/50"
              >
                <td className="px-5 py-4">
                  <div className="font-medium">{job.name}</div>
                  <div className="mt-1 text-[10px] text-muted-foreground">
                    {job.detail}
                  </div>
                </td>
                <td className="px-5 py-4">
                  <Status value={job.status} />
                </td>
                <td className="min-w-28 px-5 py-4">
                  <div className="mb-2 text-[11px]">{job.progress}%</div>
                  <Progress
                    value={job.progress}
                    color={
                      job.status === "Waiting" ? "bg-amber-400" : "bg-primary"
                    }
                  />
                </td>
                {!compact && (
                  <>
                    <td className="px-5 py-4">
                      <span
                        className={
                          job.priority === "High"
                            ? "text-amber-700"
                            : "text-muted-foreground"
                        }
                      >
                        {job.priority}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {job.skill}
                    </td>
                  </>
                )}
                <td className="whitespace-nowrap px-5 py-4 text-[11px] text-muted-foreground">
                  {job.deadline}
                </td>
                <td className="px-3 py-4">
                  <button
                    aria-label={`Actions for ${job.name}`}
                    onClick={(event) => {
                      event.stopPropagation()
                      setSelectedJob(job)
                      setDrawer("Job actions")
                    }}
                    className="rounded p-1 hover:bg-muted"
                  >
                    <MoreHorizontal size={15} />
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {jobs.filter(
        (job) =>
          (filter === "All" || job.status === filter) &&
          job.name.toLowerCase().includes(search.toLowerCase()),
      ).length === 0 && (
        <div className="p-10 text-center text-muted-foreground">
          No matching work. Try another filter or create a new assignment.
        </div>
      )}
    </div>
  )
  const approvalCard = (large = false) => (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between border-b border-border p-5">
        <div className="flex gap-3">
          <IconBox icon={ShieldCheck} className="bg-amber-50 text-amber-700" />
          <div>
            <h3 className="text-[13px] font-semibold">
              Submit customer refund
            </h3>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Customer Refund Approval · Customer C1041
            </p>
          </div>
        </div>
        <Status value={approvalStatus} />
      </div>
      <div className="space-y-4 p-5">
        <p className="text-[12px] leading-6">
          {approvalStatus === "Invalidated"
            ? "Approval invalidated because the customer record changed. No action was executed. Review fresh evidence before approving again."
            : "Ava has verified the refund details and paused before the final financial action. Your confirmation is required."}
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Meta label="Requested action">Submit $240.00 refund</Meta>
          <Meta label="Risk">
            <span className="text-amber-700">Financial · consequential</span>
          </Meta>
          <Meta label="Expected entity">Customer C1041 · Jordan Lee</Meta>
          <Meta label="Context version">
            <span className="font-mono text-[11px]">ctx-1041-v8</span>
          </Meta>
        </div>
        {large && (
          <>
            <div className="rounded-md border border-border bg-muted/40 p-4">
              <h4 className="mb-3 text-[12px] font-medium">
                Verified evidence
              </h4>
              {[
                "Customer identity matches the expected record",
                "Order total and refund amount checked",
                "No duplicate refund exists",
                "Refund reason matches policy",
              ].map((text) => (
                <div key={text} className="mb-2 flex gap-2 text-[11px]">
                  <CheckCircle2 size={13} className="text-primary" />
                  {text}
                </div>
              ))}
            </div>
            <Meta label="Approval boundary">
              Expires in 15 minutes. Any context change invalidates approval.
            </Meta>
            <Meta label="After approval">
              Protected execution → re-observe → verify refund confirmation.
            </Meta>
            <div className="text-[10px] text-muted-foreground">
              Requested by Ava · 10:48 AM · Audit reference AP-204
            </div>
          </>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            main
            disabled={
              approvalStatus !== "Pending" && approvalStatus !== "Invalidated"
            }
            onClick={() => {
              setApprovalStatus("Approved")
              setJobs((current) =>
                current.map((job) =>
                  job.name === "Customer Refund Approval"
                    ? {
                        ...job,
                        status: "Completed",
                        progress: 100,
                        detail: "Refund submission verified",
                      }
                    : job,
                ),
              )
              notify(
                "Prototype: approved, executed through protected authority, and verified.",
              )
              setModal("")
            }}
          >
            {" "}
            <Check size={14} />
            Approve action
          </Button>
          <Button
            onClick={() => {
              setApprovalStatus("Rejected")
              notify("Action rejected. The employee will not execute it.")
            }}
          >
            Reject
          </Button>
          <Button onClick={() => setDrawer("Modify instruction")}>
            Modify instruction
          </Button>
        </div>
      </div>
    </Card>
  )
  const goalTree = () => (
    <Card>
      <SectionTitle action={<Status value="4 of 12 verified" />}>
        Goal & work plan
      </SectionTitle>
      <div className="px-5 pb-5">
        {[
          [
            "Locate customer",
            ["Identify customer C1041", "Open customer record"],
          ],
          [
            "Validate order",
            [
              "Read order details",
              "Confirm delivery address",
              "Compare order value",
              "Verify order status",
            ],
          ],
          [
            "Update records",
            ["Open spreadsheet", "Update order row", "Verify saved update"],
          ],
          [
            "Finalization",
            ["Prepare summary", "Await human approval", "Final submission"],
          ],
        ].map(([title, steps], groupIndex) => (
          <div
            key={title as string}
            className="relative border-l border-border pb-4 pl-5"
          >
            <span
              className={`absolute -left-2 top-1 flex h-4 w-4 items-center justify-center rounded-full ${
                groupIndex === 0
                  ? "bg-primary text-white"
                  : "border border-border bg-card text-muted-foreground"
              }`}
            >
              {groupIndex === 0 ? (
                <Check size={10} />
              ) : (
                <span className="text-[9px]">{groupIndex + 1}</span>
              )}
            </span>
            <div className="mb-2 text-[12px] font-semibold">{title}</div>
            {(steps as string[]).map((text, index) => (
              <div
                key={text}
                className={`my-1 flex items-center gap-2 rounded py-2 text-[11px] ${
                  groupIndex === 1 && index === 1
                    ? "bg-accent px-2 font-medium text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {groupIndex === 0 || (groupIndex === 1 && index === 0) ? (
                  <CheckCircle2 size={13} className="text-primary" />
                ) : groupIndex === 1 && index === 1 ? (
                  <ArrowRight size={13} />
                ) : (
                  <Circle size={12} />
                )}
                <span className="flex-1">{text}</span>
                {groupIndex === 1 && index === 1 && (
                  <span className="text-[9px]">CURRENT</span>
                )}
                {text === "Final submission" && <LockKeyhole size={12} />}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Card>
  )
  const competencePanel = () => (
    <Card>
      <SectionTitle
        action={
          <button
            className="text-[11px] text-primary"
            onClick={() => setDrawer("What does competence mean?")}
          >
            How is this measured? <CircleHelp size={12} className="inline" />
          </button>
        }
      >
        Evidence-based competence
      </SectionTitle>
      <div className="px-5 pb-5">
        <div className="mb-5 flex items-center gap-5 rounded-lg bg-accent p-4">
          <div className="text-[35px] font-semibold text-primary">
            {selectedSkill.competence || "—"}
            <span className="text-base">
              {selectedSkill.competence ? "%" : ""}
            </span>
          </div>
          <div>
            <div className="text-[12px] font-semibold">
              Overall skill competence
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {selectedSkill.competence
                ? "Supported by verified work and supervised demonstrations."
                : "Insufficient evidence. Begin learning to establish a baseline."}
            </p>
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {dimensions.map(([label, value]) => (
            <div key={label}>
              <div className="mb-2 flex justify-between text-[11px]">
                <span>{label}</span>
                <span
                  className={
                    value === null ? "text-muted-foreground" : "font-medium"
                  }
                >
                  {value === null || !selectedSkill.competence
                    ? "Insufficient evidence"
                    : `${value}%`}
                </span>
              </div>
              {value !== null && selectedSkill.competence > 0 && (
                <Progress
                  value={value}
                  color={value < 80 ? "bg-amber-400" : "bg-primary"}
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-5 border-t border-border pt-4 text-[10px] leading-5 text-muted-foreground">
          Competence is not a guarantee of success. Readiness depends on scope,
          verification, and safety policy. 95–100% is an aspiration only where
          evidence supports it.
        </p>
      </div>
    </Card>
  )

  function Dashboard() {
    return (
      <>
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-[11px] text-muted-foreground">
              <Sun size={13} />
              Tuesday, October 6
            </div>
            <h1 className="text-[27px] font-semibold leading-10 tracking-[-0.5px]">
              Good morning, Alex<span className="text-primary">.</span>
            </h1>
            <p className="mt-1 text-[12px] text-muted-foreground">
              {name} is making progress. Here's your workday at a glance.
            </p>
          </div>
          <div className="flex gap-2 pt-5">
            <Button
              onClick={() => {
                setModal("Add Skill")
                setStep(1)
              }}
            >
              <Plus size={14} />
              Add skill
            </Button>
            <Button main onClick={() => setModal("New Work")}>
              <Plus size={14} />
              New work
            </Button>
          </div>
        </div>
        <div className="mb-5 grid grid-cols-3 gap-3 xl:grid-cols-6">
          {metric(
            "Active jobs",
            "3",
            "Across 2 applications",
            BriefcaseBusiness,
          )}
          {metric("Waiting jobs", "2", "1 ready to resume", Clock3)}
          {metric(
            "Needs your attention",
            "3",
            "2 approvals · 1 question",
            CircleHelp,
          )}
          {metric(
            "Completed today",
            "12",
            "All outcomes verified",
            CheckCheck,
            true,
          )}
          {metric(
            "Skill competence",
            "89%",
            "6 skills · 2 improving",
            GraduationCap,
          )}
          {metric(
            "Problems resolved",
            "8 / 9",
            "Automatically recovered",
            RefreshCw,
          )}
        </div>
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_320px] 2xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-5">
            <Card>
              <SectionTitle
                action={
                  <button
                    className="flex items-center gap-1 text-[11px] text-primary"
                    onClick={() => go("Live Work")}
                  >
                    Open live work
                    <ArrowUpRight size={13} />
                  </button>
                }
              >
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Currently working
                </span>
              </SectionTitle>
              <div className="border-t border-border px-5 pb-5 pt-4">
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <IconBox
                      icon={BriefcaseBusiness}
                      className="bg-blue-50 text-blue-600"
                    />
                    <div>
                      <button
                        onClick={() => openJob(jobs[0])}
                        className="text-[16px] font-semibold hover:text-primary"
                      >
                        Customer Order Review
                      </button>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Review customer orders and update internal records.
                      </p>
                    </div>
                  </div>
                  <Status value={employee} />
                </div>
                <div className="mb-5">
                  <div className="mb-2 flex justify-between text-[11px]">
                    <span className="text-muted-foreground">
                      Verified job progress
                    </span>
                    <span className="font-semibold">
                      72<span className="text-muted-foreground">%</span>
                    </span>
                  </div>
                  <Progress value={72} />
                  <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                    <span>8 of 11 requirements verified</span>
                    <span>Elapsed 18 min</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-x-4 gap-y-5">
                  <Meta label="Current subgoal">Validate order</Meta>
                  <Meta label="Current requirement">
                    Confirm delivery details
                  </Meta>
                  <Meta label="Application">
                    <span className="flex items-center gap-1.5">
                      <AppWindow size={12} />
                      Order Management
                    </span>
                  </Meta>
                  <Meta label="Current entity">
                    <span className="flex items-center gap-1.5">
                      Customer #C1041
                      <ShieldCheck size={12} className="text-primary" />
                    </span>
                  </Meta>
                  <Meta label="Current activity">
                    Checking validation state
                  </Meta>
                  <Meta label="Confidence & risk">
                    <span className="text-primary">96%</span>
                    <span className="mx-2 text-border">|</span>Read-only
                  </Meta>
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-md bg-accent/60 px-3 py-2.5 text-[11px] text-primary">
                  <CheckCircle2 size={14} />
                  <span>
                    Record lock resolved. Alternate route verified; original
                    goal resumed.
                  </span>
                  <button onClick={() => go("Recovery")} className="ml-auto">
                    <ArrowUpRight size={13} />
                  </button>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button onClick={() => go("Live Work")}>
                    <Monitor size={13} />
                    Live work
                  </Button>
                  <Button onClick={() => go("Chat")}>
                    <MessageSquare size={13} />
                    Ask Ava
                  </Button>
                  <button
                    onClick={() => setModal("Pause AI")}
                    className={`${btn} ml-auto`}
                  >
                    <Pause size={13} />
                    Pause
                  </button>
                </div>
              </div>
            </Card>
            <Card>
              <SectionTitle
                action={
                  <button
                    className="flex items-center gap-1 text-[11px] text-primary"
                    onClick={() => go("Work")}
                  >
                    View all work
                    <ArrowRight size={13} />
                  </button>
                }
              >
                Work queue{" "}
                <span className="ml-1.5 rounded bg-muted px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground">
                  5
                </span>
              </SectionTitle>
              {jobsTable(true)}
            </Card>
            <Card>
              <SectionTitle
                action={
                  <button
                    onClick={() => go("Skills")}
                    className="text-[11px] text-primary"
                  >
                    View skills <ArrowRight size={12} className="inline" />
                  </button>
                }
              >
                Learning & improvement
              </SectionTitle>
              <div className="grid gap-5 px-5 pb-5 md:grid-cols-2">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-[12px] font-medium">
                    <GraduationCap size={15} className="text-primary" />
                    Customer Order Processing
                  </div>
                  <div className="mb-2 flex justify-between text-[11px]">
                    <span className="text-muted-foreground">
                      Overall competence
                    </span>
                    <span>
                      87% <span className="ml-1 text-primary">+4%</span>
                    </span>
                  </div>
                  <Progress value={87} />
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    Improved through 3 verified recoveries
                  </p>
                </div>
                <div className="rounded-md border border-border bg-muted/30 p-3">
                  <p className="flex items-center gap-2 text-[11px] font-medium">
                    <Target size={13} className="text-amber-600" />
                    Recommended next training
                  </p>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">
                    Show an order with a missing delivery address.
                  </p>
                  <button
                    onClick={() => go("Targeted Learning")}
                    className="mt-2 text-[11px] font-medium text-primary"
                  >
                    Teach this scenario{" "}
                    <ArrowRight size={12} className="inline" />
                  </button>
                </div>
              </div>
            </Card>
          </div>
          <div className="space-y-5">
            <Card>
              <SectionTitle
                action={
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-amber-100 text-[10px] text-amber-800">
                    3
                  </span>
                }
              >
                Needs your attention
              </SectionTitle>
              <div className="px-4 pb-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Approve refund submission",
                    body: "Customer C1041 · $240.00",
                    label: "Needs Approval",
                    action: () => setModal("Approval Detail"),
                  },
                  {
                    icon: UserRound,
                    title: "Confirm customer identity",
                    body: "Expected C1041 · observed C1047",
                    label: "Needs Human",
                    action: () => setModal("Needs Human"),
                  },
                  {
                    icon: ShieldCheck,
                    title: "Approve supplier email",
                    body: "Weekly Supplier Report",
                    label: "Needs Approval",
                    action: () => go("Approvals"),
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={item.action}
                    className="mb-2 flex w-full gap-3 rounded-md border border-border p-3 text-left transition-colors hover:bg-muted"
                  >
                    <div className="mt-0.5 text-amber-600">
                      <item.icon size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-medium">{item.title}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {item.body}
                      </p>
                      <div className="mt-2">
                        <Status value={item.label} small />
                      </div>
                    </div>
                    <ChevronRight
                      size={13}
                      className="mt-1 text-muted-foreground"
                    />
                  </button>
                ))}
              </div>
            </Card>
            <Card>
              <SectionTitle
                action={
                  <button
                    onClick={() => go("Activity")}
                    aria-label="View activity"
                    className="text-muted-foreground"
                  >
                    <ArrowUpRight size={15} />
                  </button>
                }
              >
                Recent activity
              </SectionTitle>
              <Timeline compact />
            </Card>
            <Card>
              <SectionTitle action={<Status value="Healthy" small />}>
                System health
              </SectionTitle>
              <div className="space-y-3 px-5 pb-4">
                {[
                  "Employee runtime",
                  "Protected execution",
                  "Memory & knowledge",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between text-[11px]"
                  >
                    <span className="text-muted-foreground">{item}</span>
                    <CheckCircle2 size={13} className="text-primary" />
                  </div>
                ))}
                <button
                  className="mt-1 flex w-full items-center justify-between border-t border-border pt-3 text-[11px] text-primary"
                  onClick={() => go("System Health")}
                >
                  View system health
                  <ArrowRight size={12} />
                </button>
              </div>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function Work() {
    return (
      <>
        {pageHeader(
          "Work center",
          "Assign, prioritize, and supervise your employee's work.",
          <>
            <Button onClick={() => setDrawer("Why this job now?")}>
              <GitBranch size={14} />
              Queue strategy
            </Button>
            <Button main onClick={() => setModal("New Work")}>
              <Plus size={14} />
              New work
            </Button>
          </>,
        )}
        <Card className="mb-6 p-5">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
            <BriefcaseBusiness size={17} className="text-primary" />
            What would you like {name} to do?
          </div>
          <div className="flex gap-3">
            <input
              className={field}
              value={assignment}
              onChange={(event) => setAssignment(event.target.value)}
              placeholder="Review today's customer orders, update the spreadsheet, and prepare a summary…"
            />
            <Button main onClick={() => setModal("New Work")}>
              Create work
              <ArrowRight size={14} />
            </Button>
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            <Shield size={12} className="mr-1 inline" /> Consequential actions
            always follow your approval policy.
          </p>
        </Card>
        <Tabs
          items={[
            "All",
            "Working",
            "Ready",
            "Waiting",
            "Needs Approval",
            "Needs Human",
            "Paused",
            "Completed",
          ]}
          active={filter}
          set={setFilter}
        />
        <div className="mt-5">
          {toolbar(
            "Search jobs…",
            <Button onClick={() => setDrawer("Work filters")}>
              <Filter size={13} />
              Filters
            </Button>,
          )}
        </div>
        <Card>
          {jobsTable()}
          <div className="flex justify-between border-t border-border px-5 py-3 text-[10px] text-muted-foreground">
            <span>{jobs.length} jobs · Verified progress only</span>
            <span>
              1–{jobs.length} of {jobs.length}
            </span>
          </div>
        </Card>
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-border bg-card p-4">
          <IconBox icon={GitBranch} />
          <div>
            <p className="text-[12px] font-medium">
              Work continues while another job waits
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Supplier Report is waiting for external information. Ava selected
              Customer Order Review, the highest-priority eligible job.
            </p>
            <button
              className="mt-2 text-[11px] text-primary"
              onClick={() => setDrawer("Why this job now?")}
            >
              Why this job now?
            </button>
          </div>
        </div>
      </>
    )
  }

  function JobDetail() {
    return (
      <>
        {pageHeader(
          selectedJob.name,
          "JOB-1041 · Created today, 10:31 AM · Last checkpoint 10:49 AM",
          <>
            <Button
              onClick={() =>
                updateJob(
                  selectedJob.status === "Paused" ? "Working" : "Paused",
                )
              }
            >
              {selectedJob.status === "Paused" ? (
                <Play size={13} />
              ) : (
                <Pause size={13} />
              )}{" "}
              {selectedJob.status === "Paused" ? "Resume" : "Pause"}
            </Button>
            <Button main onClick={() => go("Live Work")}>
              <Monitor size={13} />
              Live work
            </Button>
            <Button onClick={() => setDrawer("Job actions")}>
              <MoreHorizontal size={15} />
            </Button>
          </>,
        )}
        <Card className="mb-5 grid grid-cols-3 gap-5 p-5 lg:grid-cols-6">
          <Meta label="Status">
            <Status value={selectedJob.status} />
          </Meta>
          <Meta label="Verified progress">{selectedJob.progress}%</Meta>
          <Meta label="Priority">
            <button onClick={() => setDrawer("Change priority")}>
              {selectedJob.priority}{" "}
              <ChevronDown size={11} className="inline" />
            </button>
          </Meta>
          <Meta label="Deadline">{selectedJob.deadline}</Meta>
          <Meta label="Assigned skill">
            <button onClick={() => go("Skill Detail")} className="text-primary">
              {selectedJob.skill}
            </button>
          </Meta>
          <Meta label="Elapsed">18 minutes</Meta>
        </Card>
        <Tabs
          items={[
            "Overview",
            "Plan",
            "Activity",
            "Problems",
            "Recovery",
            "Evidence",
            "Files",
            "Approvals",
            "History",
          ]}
          active={tab}
          set={setTab}
        />
        <div className="mt-5">
          {tab === "Overview" || tab === "Plan" ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div>
                {goalTree()}
                {tab === "Plan" && (
                  <Card className="mt-5 p-5">
                    <h3 className="mb-4 text-[13px] font-semibold">
                      Multi-skill orchestration
                    </h3>
                    {[
                      "Collect orders · Customer Order Processing",
                      "Update records · Spreadsheet Analysis",
                      "Prepare summary · Report Preparation",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 border-t border-border py-3 text-[12px]"
                      >
                        <span className="text-muted-foreground">
                          0{index + 1}
                        </span>
                        {item}
                        <Status value={index === 0 ? "Working" : "Ready"} />
                      </div>
                    ))}
                    <p className="mt-3 text-[11px] text-muted-foreground">
                      Fallback: read-only exploration. Missing knowledge
                      triggers supervision, not unsupported execution.
                    </p>
                  </Card>
                )}
              </div>
              <div className="space-y-5">
                <Card className="p-5">
                  <h3 className="mb-4 text-[13px] font-semibold">
                    Resume point
                  </h3>
                  <div className="space-y-4">
                    <Meta label="Last verified requirement">
                      Read order details
                    </Meta>
                    <Meta label="Current application">Order Management</Meta>
                    <Meta label="Verified identity">Customer C1041</Meta>
                    <Meta label="Checkpoint">Today, 10:49 AM</Meta>
                  </div>
                  <p className="mt-4 rounded bg-accent p-3 text-[11px] leading-5 text-primary">
                    Restart preserves verified progress. Resume at the first
                    unmet requirement after re-observation.
                  </p>
                </Card>
                <Card className="p-5">
                  <h3 className="mb-4 text-[13px] font-semibold">
                    Work boundaries
                  </h3>
                  <p className="text-[11px] leading-6 text-muted-foreground">
                    Read-only actions allowed. Record updates are
                    policy-controlled. Final submission needs approval.
                  </p>
                  <Button
                    className="mt-3 w-full"
                    onClick={() => go("Safety & Autonomy")}
                  >
                    <Shield size={13} />
                    View policy
                  </Button>
                </Card>
                <Button className="w-full" onClick={() => go("Chat")}>
                  <MessageSquare size={13} />
                  Ask employee about this job
                </Button>
              </div>
            </div>
          ) : tab === "Activity" || tab === "History" ? (
            <Card>
              <SectionTitle>Job audit trail</SectionTitle>
              <Timeline />
            </Card>
          ) : tab === "Approvals" ? (
            approvalCard(true)
          ) : tab === "Problems" || tab === "Recovery" ? (
            <Recovery detail />
          ) : tab === "Files" ? (
            <Card className="p-5">
              <h3 className="mb-5 text-[13px] font-semibold">
                Files & resources
              </h3>
              {[
                "Customer-orders-October.xlsx",
                "Order-review-policy.pdf",
                "Daily-summary-draft.docx",
              ].map((file) => (
                <button
                  key={file}
                  onClick={() => setDrawer(file)}
                  className="flex w-full items-center gap-3 border-t border-border py-4 text-[12px]"
                >
                  <FileText size={17} className="text-muted-foreground" />
                  {file}
                  <span className="ml-auto text-[10px] text-muted-foreground">
                    Verified resource
                  </span>
                  <ChevronRight size={13} />
                </button>
              ))}
              <Button onClick={() => setDrawer("Add resource")}>
                <Plus size={13} />
                Add resource
              </Button>
            </Card>
          ) : (
            <Evidence />
          )}
        </div>
      </>
    )
  }

  function LiveWork() {
    return (
      <>
        {pageHeader(
          "Live work",
          "A grounded view of what your employee is doing — and what it has verified.",
          <>
            <Button onClick={() => setDrawer("Live observation")}>
              <Eye size={14} />
              Observation
            </Button>
            <Button onClick={() => setModal("Take Control")}>
              <UserRound size={13} />
              Take control
            </Button>
            <Button onClick={() => setModal("Pause AI")}>
              <Pause size={13} />
              Pause
            </Button>
          </>,
        )}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-3">
            <IconBox icon={BriefcaseBusiness} />
            <div className="text-[12px]">
              <button
                onClick={() => go("Job Detail")}
                className="font-semibold"
              >
                {selectedJob.name}
              </button>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Validate order → Confirm delivery details
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-semibold">72%</span>
            <div className="w-28">
              <Progress value={72} />
            </div>
            <Status value={employee === "Paused" ? "Paused" : liveState} />
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)] 2xl:grid-cols-[260px_minmax(0,1fr)_310px]">
          <div className="space-y-5">
            {goalTree()}
            <Card className="p-4">
              <Meta label="Current goal">Review customer order</Meta>
              <div className="mt-4">
                <Meta label="Autonomy mode">Supervised</Meta>
              </div>
              <button
                className="mt-4 text-[11px] text-primary"
                onClick={() => go("Safety & Autonomy")}
              >
                View execution policy{" "}
                <ArrowRight size={12} className="inline" />
              </button>
            </Card>
          </div>
          <div className="space-y-5">
            <Card>
              <SectionTitle action={<Status value="Live" small />}>
                Current semantic work state
              </SectionTitle>
              <div className="border-t border-border p-5">
                <div className="mb-5 flex items-center gap-3">
                  <IconBox
                    icon={AppWindow}
                    className="bg-blue-50 text-blue-600"
                  />
                  <div>
                    <h3 className="text-[16px] font-semibold">
                      Order Management
                    </h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Customer workspace · Foreground application
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <Meta label="Current window">
                    Order validation · #ORD-2084
                  </Meta>
                  <Meta label="Readiness">
                    <Status value="Ready & stable" />
                  </Meta>
                  <Meta label="Expected entity">Customer C1041</Meta>
                  <Meta label="Observed entity">
                    <span className="text-primary">
                      Customer C1041 · Verified
                    </span>
                  </Meta>
                  <Meta label="Observed UI state">Order workspace loaded</Meta>
                  <Meta label="Business state">Order awaiting validation</Meta>
                  <Meta label="Confidence">96% · Evidence supported</Meta>
                  <Meta label="Risk">Read-only · reversible</Meta>
                </div>
                <div className="mt-6 rounded-md border border-border bg-muted/40 p-4">
                  <div className="mb-2 text-[10px] font-medium tracking-[1px] text-muted-foreground">
                    NEXT INTENDED ACTION
                  </div>
                  <p className="text-[14px] font-semibold">
                    Open order validation
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                    Delivery details must be checked before the internal record
                    can be updated.
                  </p>
                </div>
                <div className="mt-4 flex gap-2 text-[11px] text-primary">
                  <ShieldCheck size={15} />
                  <span>
                    Protected execution authority · Verify after every
                    meaningful action
                  </span>
                </div>
              </div>
            </Card>
            {liveState === "Recovering" ? (
              <Card className="border-violet-200 p-5">
                <div className="mb-3 flex gap-2 text-violet-700">
                  <RefreshCw size={17} />
                  <h3 className="text-[13px] font-semibold">
                    Problem detected · Record temporarily locked
                  </h3>
                </div>
                <p className="text-[12px] leading-6 text-muted-foreground">
                  Current requirement cannot proceed. The employee is not
                  failing the whole job.
                </p>
                <div className="my-5 grid grid-cols-3 gap-4">
                  <Meta label="Attempt">2 of 3</Meta>
                  <Meta label="Strategy">Alternate read-only route</Meta>
                  <Meta label="Confidence">84%</Meta>
                </div>
                {[
                  "Re-observe the live state",
                  "Try read-only route",
                  "Try alternate navigation",
                  "Switch eligible job if unavailable",
                  "Return to the original goal",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="my-2 flex items-center gap-2 text-[11px]"
                  >
                    <span className="text-muted-foreground">{index + 1}.</span>
                    {item}
                  </div>
                ))}
                <Button
                  main
                  className="mt-4"
                  onClick={() => {
                    setLiveState("Working")
                    notify(
                      "Recovery successful. Alternative route verified. Original goal resumed.",
                    )
                  }}
                >
                  Simulate verified recovery
                </Button>
              </Card>
            ) : liveState === "Waiting" ? (
              <Card className="p-5">
                <h3 className="text-[14px] font-semibold">
                  Waiting for application readiness
                </h3>
                <p className="mt-2 text-[12px] text-muted-foreground">
                  Excel is still loading. This is a normal wait, not a job
                  failure.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <Meta label="Checkpoint">
                    Last verified requirement preserved
                  </Meta>
                  <Meta label="Next">Re-observe, then resume</Meta>
                </div>
                <Button
                  className="mt-5"
                  onClick={() => {
                    setSelectedJob(initialJobs[2])
                    setLiveState("Working")
                    notify(
                      "Switched to Spreadsheet Cleanup. Original job remains checkpointed.",
                    )
                  }}
                >
                  Switch to eligible job
                </Button>
              </Card>
            ) : (
              <Card className="p-5">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-primary">
                  <CheckCircle2 size={17} />
                  Last action verified
                </div>
                <p className="mt-2 text-[12px]">
                  Customer record opened and identity confirmed.
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Evidence: matching customer ID, name, and order number ·
                  10:49:12 AM
                </p>
              </Card>
            )}
            <Card className="p-4">
              <p className="mb-3 text-[10px] font-medium tracking-[1px] text-muted-foreground">
                PROTOTYPE SCENARIOS
              </p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setLiveState("Recovering")}>
                  Record lock
                </Button>
                <Button onClick={() => setLiveState("Waiting")}>
                  Loading / wait
                </Button>
                <Button
                  onClick={() => {
                    setLiveState("Needs Human")
                    setModal("Needs Human")
                  }}
                >
                  Identity mismatch
                </Button>
                <Button onClick={() => setModal("Authentication Required")}>
                  Authentication
                </Button>
                <Button onClick={() => setModal("Approval Detail")}>
                  Final action
                </Button>
              </div>
            </Card>
          </div>
          <div className="space-y-5 lg:col-span-2 2xl:col-span-1">
            <Card>
              <SectionTitle>Live activity</SectionTitle>
              <Timeline />
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">Human guidance</h3>
              <p className="mb-4 text-[11px] leading-5 text-muted-foreground">
                Correct the current action without silently changing skill-wide
                behavior.
              </p>
              <Button onClick={() => setDrawer("Human correction")}>
                <MessageSquare size={13} />
                Add a correction
              </Button>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function Skills() {
    return (
      <>
        {pageHeader(
          "Skills",
          "A growing skillset, supported by demonstrations and verified experience.",
          <Button
            main
            onClick={() => {
              setModal("Add Skill")
              setStep(1)
            }}
          >
            <Plus size={14} />
            Add skill
          </Button>,
        )}
        <div className="mb-5 grid grid-cols-4 gap-3">
          {metric(
            "Total skills",
            `${skills.length}`,
            "Across 3 categories",
            GraduationCap,
          )}
          {metric("Ready for work", "4", "Within certified scope", ShieldCheck)}
          {metric(
            "Average competence",
            "89%",
            "Evidence-based assessment",
            ChartNoAxesCombined,
          )}
          {metric("Needs training", "2", "Targeted evidence suggested", Target)}
        </div>
        <Tabs
          items={["All", "Ready", "Certified", "Learning", "Needs Evidence"]}
          active={filter}
          set={setFilter}
        />
        <div className="mt-5">
          {toolbar(
            "Search skills…",
            <Button
              onClick={() => setTab(tab === "Table" ? "Overview" : "Table")}
            >
              {tab === "Table" ? <Grid2X2 size={13} /> : <List size={13} />}{" "}
              {tab === "Table" ? "Grid view" : "Table view"}
            </Button>,
          )}
        </div>
        {tab === "Table" ? (
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-muted/50 text-[11px] text-muted-foreground">
                  <tr>
                    {[
                      "Skill",
                      "Competence",
                      "Readiness",
                      "Verified work",
                      "Version",
                      "",
                    ].map((text) => (
                      <th key={text} className="p-4 font-medium">
                        {text}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {skills
                    .filter(
                      (skill) =>
                        skill.name
                          .toLowerCase()
                          .includes(search.toLowerCase()) &&
                        (filter === "All" || skill.status === filter),
                    )
                    .map((skill) => (
                      <tr
                        key={skill.name}
                        className="cursor-pointer border-t border-border hover:bg-muted"
                        onClick={() => openSkill(skill)}
                      >
                        <td className="p-4 font-medium">{skill.name}</td>
                        <td className="p-4">
                          {skill.competence
                            ? `${skill.competence}%`
                            : "Insufficient evidence"}
                        </td>
                        <td className="p-4">
                          <Status value={skill.status} />
                        </td>
                        <td className="p-4">{skill.executions}</td>
                        <td className="p-4">v2.4</td>
                        <td className="p-4">
                          <ChevronRight size={13} />
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skills
              .filter(
                (skill) =>
                  skill.name.toLowerCase().includes(search.toLowerCase()) &&
                  (filter === "All" || skill.status === filter),
              )
              .map((skill) => (
                <Card
                  key={skill.name}
                  className="transition-shadow hover:shadow-md"
                >
                  <button
                    onClick={() => openSkill(skill)}
                    className="w-full p-5 text-left"
                  >
                    <div className="mb-4 flex justify-between">
                      <IconBox
                        icon={
                          skill.category === "Communication"
                            ? MessageSquare
                            : skill.category === "Operations"
                              ? BriefcaseBusiness
                              : FileText
                        }
                        className="bg-accent text-primary"
                      />
                      <span className="text-[10px] text-muted-foreground">
                        v2.4
                      </span>
                    </div>
                    <h3 className="text-[14px] font-semibold">{skill.name}</h3>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {skill.category}
                    </p>
                    <div className="mb-2 mt-5 flex justify-between text-[11px]">
                      <span className="text-muted-foreground">
                        Overall competence
                      </span>
                      <span className="font-semibold">
                        {skill.competence
                          ? `${skill.competence}%`
                          : "Insufficient evidence"}
                      </span>
                    </div>
                    <Progress value={skill.competence} />
                    <div className="mt-4 flex items-center justify-between">
                      <Status value={skill.status} />
                      <span className="text-[10px] text-muted-foreground">
                        {skill.executions} verified runs
                      </span>
                    </div>
                  </button>
                  <div className="flex gap-2 border-t border-border px-5 py-3">
                    <button
                      onClick={() => {
                        setSelectedSkill(skill)
                        setSource("Watch me perform the work")
                        startLearning()
                      }}
                      className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary"
                    >
                      <Plus size={12} />
                      Teach
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSkill(skill)
                        go("Skill Chat")
                      }}
                      className="ml-auto flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-primary"
                    >
                      <MessageSquare size={12} />
                      Skill chat
                    </button>
                  </div>
                </Card>
              ))}
          </div>
        )}
        <Card className="mt-5 flex items-center gap-4 p-5">
          <IconBox icon={Target} className="bg-amber-50 text-amber-700" />
          <div className="flex-1">
            <p className="text-[12px] font-semibold">
              Better examples. Stronger skills.
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Ava suggests a validation-warning example for Customer Order
              Processing.
            </p>
          </div>
          <Button onClick={() => go("Targeted Learning")}>
            Review training needs
            <ArrowRight size={13} />
          </Button>
        </Card>
      </>
    )
  }

  function SkillDetail() {
    return (
      <>
        {pageHeader(
          selectedSkill.name,
          "Operations · v2.4 · Last verified today, 10:46 AM",
          <>
            <Button onClick={() => go("Skill Chat")}>
              <MessageSquare size={13} />
              Skill chat
            </Button>
            <Button
              onClick={() => {
                setSource("Watch me perform the work")
                setSession((current) => current + 1)
                startLearning()
              }}
            >
              <Eye size={13} />
              Start learning
            </Button>
            <Button main onClick={() => setModal("New Work")}>
              <Play size={13} />
              Start work
            </Button>
          </>,
        )}
        <div className="mb-5 flex flex-wrap items-center gap-5 rounded-lg border border-border bg-card px-5 py-4">
          <Status value={selectedSkill.status} />
          <span className="text-[12px]">
            Maturity:{" "}
            <strong className="font-medium">Verified in normal cases</strong>
          </span>
          <span className="text-[12px] text-muted-foreground">
            {selectedSkill.executions} verified executions · 8 learning sessions
          </span>
          <button
            onClick={() => go("Evaluation")}
            className="ml-auto text-[11px] text-primary"
          >
            View readiness requirements{" "}
            <ArrowRight size={12} className="inline" />
          </button>
        </div>
        <Tabs
          items={[
            "Overview",
            "Learning",
            "Workflow",
            "Rules",
            "Exceptions",
            "Recovery",
            "Knowledge",
            "Corrections",
            "Practice",
            "Evaluation",
            "History",
            "Versions",
            "Settings",
          ]}
          active={tab}
          set={setTab}
        />
        <div className="mt-5">
          {tab === "Overview" ? (
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
              <div>
                {competencePanel()}
                <div className="mt-5">
                  <Evidence />
                </div>
              </div>
              <div className="space-y-5">
                <TargetedLearning embedded />
                <Card className="p-5">
                  <h3 className="mb-3 text-[13px] font-semibold">
                    Certification scope
                  </h3>
                  <Status value="Supervised Ready" />
                  <p className="mt-3 text-[11px] leading-6 text-muted-foreground">
                    Ready for read-only order review. Unsupervised exception
                    recovery needs more verified evidence.
                  </p>
                  <Button className="mt-3" onClick={() => go("Evaluation")}>
                    Practice & evaluate
                  </Button>
                </Card>
              </div>
            </div>
          ) : tab === "Learning" ? (
            <LearningHub embedded />
          ) : tab === "Workflow" ? (
            goalTree()
          ) : tab === "Versions" ? (
            <Versions />
          ) : tab === "Practice" || tab === "Evaluation" ? (
            <Evaluation />
          ) : tab === "History" ? (
            <Card>
              <SectionTitle>Skill learning journal</SectionTitle>
              <Timeline />
            </Card>
          ) : tab === "Settings" ? (
            <Card className="p-5">
              <h3 className="text-[13px] font-semibold">Skill boundaries</h3>
              <p className="my-4 text-[12px] text-muted-foreground">
                Allowed applications: Order Management, Excel. Human approval
                required for final submission. Immutable execution policies
                cannot be disabled.
              </p>
              <Button onClick={() => setModal("Archive Skill")}>
                Archive skill
              </Button>
            </Card>
          ) : (
            <KnowledgeList kind={tab} />
          )}
        </div>
      </>
    )
  }

  function TargetedLearning({ embedded = false }: { embedded?: boolean }) {
    return (
      <>
        {!embedded &&
          pageHeader(
            "Targeted learning",
            "Teach the cases that will make the biggest evidence-based difference.",
            <Button onClick={() => go("Skill Detail")}>Back to skill</Button>,
          )}
        <Card>
          <SectionTitle
            action={<Target size={15} className="text-amber-600" />}
          >
            What should I teach next?
          </SectionTitle>
          <div className="px-5 pb-5">
            <p className="mb-4 text-[11px] leading-5 text-muted-foreground">
              Normal cases are reliable. Exception handling and recovery need
              stronger evidence.
            </p>
            {[
              "Order with missing delivery address",
              "Order with validation warning",
              "Locked customer record",
              "Alternate international order type",
            ].map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  setSource("Watch me perform the work")
                  setSession((current) => current + 1)
                  startLearning()
                }}
                className="flex w-full gap-3 border-t border-border py-3 text-left"
              >
                <span className="text-[11px] text-muted-foreground">
                  0{index + 1}
                </span>
                <div className="flex-1">
                  <p className="text-[12px] font-medium">{item}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {index < 2 ? "Exception handling · 65%" : "Recovery · 72%"}
                  </p>
                </div>
                <ChevronRight
                  size={13}
                  className="mt-1 text-muted-foreground"
                />
              </button>
            ))}
            <Button
              main
              className="mt-3 w-full"
              onClick={() => {
                setSource("Watch me perform the work")
                setSession((current) => current + 1)
                startLearning()
              }}
            >
              <Eye size={13} />
              Start targeted learning
            </Button>
            <button
              className="mt-3 w-full text-[11px] text-muted-foreground"
              onClick={() =>
                notify(
                  "Training suggestion scheduled for tomorrow at 10:00 AM.",
                )
              }
            >
              Schedule for later
            </button>
          </div>
        </Card>
      </>
    )
  }

  function Evidence() {
    return (
      <Card>
        <SectionTitle action={<Status value="Verified sources" small />}>
          Sources & evidence
        </SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                {[
                  "Source",
                  "Scope",
                  "Verification",
                  "Contribution",
                  "Date",
                ].map((text) => (
                  <th key={text} className="p-4 font-medium">
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Live demonstration #8",
                  "Normal order review",
                  "Verified",
                  "Workflow · targets",
                  "Today",
                ],
                [
                  "Human correction",
                  "International orders",
                  "Supported",
                  "Contextual exception",
                  "Oct 5",
                ],
                [
                  "Verified work experience",
                  "124 executions",
                  "Verified",
                  "Reliability · calibration",
                  "Today",
                ],
                [
                  "Recovery outcome",
                  "3 locked records",
                  "Verified",
                  "Recovery candidate",
                  "Today",
                ],
                [
                  "Tutorial video",
                  "Order validation",
                  "Needs review",
                  "Proposed branch",
                  "Oct 4",
                ],
                [
                  "Unseen evaluation",
                  "Not yet collected",
                  "Unknown",
                  "Insufficient evidence",
                  "—",
                ],
              ].map((row) => (
                <tr
                  key={row[0]}
                  className="cursor-pointer border-t border-border hover:bg-muted"
                  onClick={() => setDrawer(row[0])}
                >
                  {row.map((cell, index) => (
                    <td key={index} className="p-4">
                      {index === 2 ? <Status small value={cell} /> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    )
  }

  function LearningHub({ embedded = false }: { embedded?: boolean }) {
    return (
      <>
        {!embedded &&
          pageHeader(
            "Learning center",
            "Demonstrations, explanations, and verified experience — not just recorded actions.",
            <Button
              main
              onClick={() => {
                setModal("Add Skill")
                setStep(1)
              }}
            >
              <Plus size={13} />
              Start learning
            </Button>,
          )}
        <div className="mb-5 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Eye,
              title: "Live demonstration",
              description:
                "Show how you work. Ava identifies essential actions and filters noise.",
              destination: "Live Learning",
            },
            {
              icon: Video,
              title: "Tutorial video",
              description:
                "Extract steps and branches. Review proposals before promotion.",
              destination: "Video Learning",
            },
            {
              icon: FileText,
              title: "Written instructions",
              description:
                "Explain goals, rules, exceptions, and verification in your own words.",
              destination: "Written Instructions",
            },
          ].map((item) => (
            <button
              key={item.title}
              onClick={() => go(item.destination)}
              className="rounded-lg border border-border bg-card p-5 text-left hover:border-primary/40"
            >
              <IconBox
                icon={item.icon}
                className="mb-4 bg-accent text-primary"
              />
              <h3 className="text-[13px] font-semibold">{item.title}</h3>
              <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                {item.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[11px] text-primary">
                Start learning
                <ArrowRight size={12} />
              </span>
            </button>
          ))}
        </div>
        <Tabs
          items={["Journal", "Sessions", "Sources", "Proposals"]}
          active={tab === "Overview" ? "Journal" : tab}
          set={setTab}
        />
        <div className="mt-5">
          {tab === "Sources" ? (
            <Evidence />
          ) : tab === "Proposals" ? (
            <Recovery detail proposal />
          ) : (
            <Card>
              <SectionTitle
                action={
                  <Button onClick={() => go("Targeted Learning")}>
                    <Target size={12} />
                    Training suggestions
                  </Button>
                }
              >
                Learning journal
              </SectionTitle>
              {[
                {
                  title: "Recovery pattern supported by new evidence",
                  text: "Customer Order Processing · 3 verified cases · Skill proposal",
                  date: "Today, 10:46",
                  type: "Verified",
                },
                {
                  title: "Human correction added",
                  text: "Customer Order Processing · International address rule",
                  date: "Yesterday",
                  type: "Supported",
                },
                {
                  title: "Tutorial analyzed",
                  text: "Supplier Entry · 7 steps and 2 branches extracted",
                  date: "Oct 4",
                  type: "Needs review",
                },
                {
                  title: "Competence improved from 83% to 87%",
                  text: "Customer Order Processing · Evidence-backed improvement",
                  date: "Oct 3",
                  type: "Verified",
                },
                {
                  title: "Skill version 2.4 created",
                  text: "Customer Order Processing · Manager approved",
                  date: "Oct 3",
                  type: "Verified",
                },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() => setDrawer(item.title)}
                  className="flex w-full items-center gap-4 border-t border-border px-5 py-4 text-left"
                >
                  <IconBox icon={BookOpen} />
                  <div className="flex-1">
                    <p className="text-[12px] font-medium">{item.title}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                  <Status value={item.type} />
                  <span className="text-[10px] text-muted-foreground">
                    {item.date}
                  </span>
                  <ChevronRight size={12} />
                </button>
              ))}
            </Card>
          )}
        </div>
      </>
    )
  }

  function LiveLearning() {
    return (
      <>
        {pageHeader(
          "Live learning",
          `${selectedSkill.name} · Session ${session} · Elapsed 04:32`,
          <>
            <Button
              onClick={() =>
                setLearning(learning === "Paused" ? "Learning" : "Paused")
              }
            >
              {learning === "Paused" ? <Play size={13} /> : <Pause size={13} />}{" "}
              {learning === "Paused" ? "Resume learning" : "Pause learning"}
            </Button>
            <Button
              main
              onClick={() => {
                setLearning("Stopped")
                go("Learning Review")
              }}
            >
              <Square size={12} />
              Stop learning
            </Button>
          </>,
        )}
        <div className="mb-5 flex items-center gap-3 rounded-lg border border-primary/20 bg-accent p-5">
          <Eye size={22} className="text-primary" />
          <div>
            <h3 className="text-[14px] font-semibold">
              {learning === "Paused"
                ? "Learning paused"
                : "Ava is observing this demonstration"}
            </h3>
            <p className="mt-1 text-[12px] text-muted-foreground">
              Show how you complete the work. Explain important decisions as you
              go.
            </p>
          </div>
          <div className="ml-auto">
            <Status value={learning} />
          </div>
        </div>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            <Card>
              <SectionTitle>Current learning focus</SectionTitle>
              <div className="grid grid-cols-2 gap-5 border-t border-border p-5">
                <Meta label="Current application">Order Management</Meta>
                <Meta label="Observed activity">
                  Opening customer delivery profile
                </Meta>
                <Meta label="Inferred task stage">
                  Validating delivery details
                </Meta>
                <Meta label="Learning focus">
                  Missing-address exception handling
                </Meta>
              </div>
              <div className="mx-5 mb-5 rounded-md border border-border bg-muted/40 p-4">
                <div className="mb-3 text-[11px] font-semibold">
                  Actions interpreted, not blindly recorded
                </div>
                {[
                  ["Opened customer profile", "Essential action"],
                  ["Checked delivery address", "Possible verification"],
                  ["Opened unrelated notification", "Possible noise"],
                  ["Returned to order workspace", "Conditional action"],
                  ["Corrected selected customer", "Possible correction"],
                ].map(([action, label]) => (
                  <div
                    key={action}
                    className="flex justify-between gap-4 border-t border-border py-3 text-[11px]"
                  >
                    <span>{action}</span>
                    <Status value={label} small />
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">
                Add context to this demonstration
              </h3>
              <textarea
                className={`${field} min-h-24`}
                placeholder="Why did you choose this route? What should happen in a different case?"
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  onClick={() => {
                    notify(
                      "Explanation attached to this learning session as a proposal.",
                    )
                    setChatInput("")
                  }}
                >
                  Add explanation
                </Button>
                <Button onClick={() => setDrawer("Mark mistake")}>
                  Mark mistake
                </Button>
                <Button onClick={() => setDrawer("Explain why")}>
                  Explain why
                </Button>
                <Button
                  onClick={() =>
                    notify(
                      "A new example segment has been marked in this session.",
                    )
                  }
                >
                  Add example
                </Button>
              </div>
            </Card>
          </div>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="mb-4 text-[13px] font-semibold">
                Learning signals
              </h3>
              {[
                "Essential action",
                "Conditional action",
                "Optional action",
                "Possible noise",
                "Possible correction",
                "Possible exception",
                "Possible verification",
                "Possible recovery",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-t border-border py-3 text-[11px]"
                >
                  <span>{item}</span>
                  <span className="font-mono text-muted-foreground">
                    {[12, 4, 2, 3, 1, 2, 5, 1][index]}
                  </span>
                </div>
              ))}
            </Card>
            <Card className="border-amber-200 bg-amber-50/40 p-5">
              <h3 className="text-[12px] font-semibold">Noise excluded</h3>
              <p className="mt-2 text-[11px] leading-6 text-muted-foreground">
                The unrelated notification was classified as likely irrelevant.
                It is not included in the proposed skill model.
              </p>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function LearningReview() {
    return (
      <>
        {pageHeader(
          "Review learning session",
          `${selectedSkill.name} · Session ${session} · 18 meaningful actions, 3 noisy actions excluded`,
          <Button
            main
            onClick={() => {
              setSelectedSkill((current) => ({
                ...current,
                competence: current.competence || 42,
                status: "Needs Evidence",
              }))
              setSkills((current) =>
                current.map((skill) =>
                  skill.name === selectedSkill.name
                    ? {
                        ...skill,
                        competence: skill.competence || 42,
                        status: "Needs Evidence",
                      }
                    : skill,
                ),
              )
              go("Skill Detail")
              notify(
                "Session confirmed. Supported knowledge saved; uncertain proposals remain unverified.",
              )
            }}
          >
            <Check size={13} />
            Confirm learning
          </Button>,
        )}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <Card>
            <SectionTitle>What Ava believes it learned</SectionTitle>
            <div className="space-y-5 px-5 pb-5">
              {[
                [
                  "Goal",
                  "Validate customer order and update the internal record.",
                ],
                [
                  "Workflow",
                  "Locate customer → validate order → update record → verify → request final approval.",
                ],
                [
                  "Important entities",
                  "Customer ID, order number, delivery address, total value.",
                ],
                [
                  "Decision rule",
                  "If delivery address is missing, inspect the customer profile before escalation.",
                ],
                [
                  "Branches & conditions",
                  "International orders require a separate shipping-address check.",
                ],
                [
                  "Completion condition",
                  "Internal record update verified and final submission confirmed by manager.",
                ],
                [
                  "Verification",
                  "Re-observe saved values and compare to expected customer and order.",
                ],
                [
                  "Exception & recovery",
                  "Record lock: try a safe read-only route; never repeat a failed method indefinitely.",
                ],
              ].map(([label, text]) => (
                <div key={label} className="border-b border-border pb-4">
                  <div className="mb-2 flex justify-between">
                    <h4 className="text-[12px] font-semibold">{label}</h4>
                    <button
                      onClick={() => setDrawer(`Correct: ${label}`)}
                      className="text-[11px] text-primary"
                    >
                      Correct
                    </button>
                  </div>
                  <p className="text-[12px] leading-6 text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </Card>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
                <AlertTriangle size={15} className="text-amber-600" />
                Uncertain areas
              </h3>
              <p className="text-[12px] leading-6 text-muted-foreground">
                No example was observed for an invalid international delivery
                address. Recovery behavior needs more verified cases.
              </p>
              <Button
                className="mt-4"
                onClick={() => {
                  setSession((current) => current + 1)
                  startLearning()
                }}
              >
                <Plus size={13} />
                Another demonstration
              </Button>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">Next steps</h3>
              <p className="text-[11px] leading-6 text-muted-foreground">
                Confirmation records your review. It does not certify the skill.
                Practice and unseen-case evaluation establish reliable
                readiness.
              </p>
              <Button className="mt-3" onClick={() => go("Evaluation")}>
                Start supervised practice
              </Button>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function VideoLearning() {
    return (
      <>
        {pageHeader(
          "Tutorial video learning",
          "Extract proposed workflows from a tutorial, then review the evidence.",
          <Button onClick={() => go("Learning")}>Learning center</Button>,
        )}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="p-6">
            <h3 className="mb-5 text-[14px] font-semibold">
              {videoState === "Upload"
                ? "Upload tutorial video"
                : videoState === "Completed"
                  ? "Video proposals reviewed"
                  : "Analysis & learning proposals"}
            </h3>
            {videoState === "Upload" ? (
              <>
                <label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border bg-muted/30 px-5 py-12 hover:border-primary">
                  <Upload size={30} className="mb-4 text-primary" />
                  <span className="text-[13px] font-medium">
                    {fileName || "Choose a tutorial video"}
                  </span>
                  <span className="mt-2 text-[11px] text-muted-foreground">
                    MP4, MOV or WEBM · Training source, not trusted knowledge
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    className="sr-only"
                    onChange={(event) =>
                      setFileName(event.target.files?.[0]?.name || "")
                    }
                  />
                </label>
                <div className="mt-5 space-y-4">
                  <label className="block text-[12px]">
                    Title
                    <input
                      className={`${field} mt-2`}
                      placeholder="Order validation walkthrough"
                    />
                  </label>
                  <label className="block text-[12px]">
                    Related skill
                    <select className={`${field} mt-2`}>
                      {skills.map((skill) => (
                        <option key={skill.name}>{skill.name}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-[12px]">
                    Explanation
                    <textarea
                      className={`${field} mt-2 min-h-20`}
                      placeholder="Explain important branches or exceptions…"
                    />
                  </label>
                  <Button
                    main
                    disabled={!fileName}
                    onClick={() => setVideoState("Needs review")}
                  >
                    <Video size={13} />
                    Analyze tutorial
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-5 flex flex-wrap gap-2">
                  {[
                    "Queued",
                    "Analyzing",
                    "Extracting steps",
                    "Identifying branches",
                    "Needs review",
                  ].map((item, index) => (
                    <span
                      key={item}
                      className="flex items-center gap-1.5 rounded bg-muted px-2 py-1.5 text-[10px]"
                    >
                      <Check size={11} className="text-primary" />
                      {item}
                      {index < 4 && <ChevronRight size={10} />}
                    </span>
                  ))}
                </div>
                <p className="mb-4 text-[12px] text-muted-foreground">
                  Prototype analysis: 7 steps, 2 branches, and 1 exception
                  proposed from {fileName || "order-validation.mp4"}.
                </p>
                {[
                  "Check customer identity before opening an order",
                  "Validate delivery details before updating records",
                  "If address is missing, inspect customer profile",
                ].map((text, index) => (
                  <div
                    key={text}
                    className="mb-3 rounded border border-border p-4"
                  >
                    <div className="mb-2 flex justify-between text-[11px]">
                      <span>Proposal {index + 1} · Skill scope</span>
                      <Status
                        value={
                          videoState === "Completed"
                            ? "Supported"
                            : "Needs review"
                        }
                        small
                      />
                    </div>
                    <p className="text-[12px] leading-6">{text}</p>
                    <p className="mt-2 text-[10px] text-muted-foreground">
                      Source timestamp 02:{12 + index * 17} · Needs supervised
                      verification
                    </p>
                  </div>
                ))}
                <Button
                  main
                  onClick={() => {
                    setVideoState("Completed")
                    notify(
                      "Reviewed proposals saved as hypotheses. Verified practice is required before promotion.",
                    )
                  }}
                >
                  Confirm proposed interpretation
                </Button>
                <Button
                  className="ml-2"
                  onClick={() => setDrawer("Correct video proposal")}
                >
                  Correct proposals
                </Button>
              </>
            )}
          </Card>
          <Card className="h-fit p-5">
            <h3 className="mb-3 flex items-center gap-2 text-[13px] font-semibold">
              <ShieldCheck size={16} className="text-primary" />
              Learning trust boundary
            </h3>
            <p className="text-[12px] leading-7 text-muted-foreground">
              Video-derived instructions are proposals. They are not silently
              turned into trusted rules. Review, practice, and verification are
              required before durable promotion.
            </p>
            <p className="mt-4 rounded bg-muted p-3 text-[11px]">
              This is a design demonstration. No video is uploaded or analyzed
              by a backend.
            </p>
          </Card>
        </div>
      </>
    )
  }

  function WrittenInstructions() {
    return (
      <>
        {pageHeader(
          "Written instruction learning",
          "Explain how work should be done. Review the interpretation before it becomes knowledge.",
        )}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="space-y-4 p-5">
            {[
              "Goal",
              "Normal process",
              "Rules & conditions",
              "Exceptions & warnings",
              "Completion conditions",
              "Verification",
              "Recovery",
            ].map((label) => (
              <label key={label} className="block text-[12px] font-medium">
                {label}
                <textarea
                  className={`${field} mt-2 min-h-16 font-normal`}
                  placeholder={`Explain ${label.toLowerCase()} in your own words…`}
                />
              </label>
            ))}
            <Button
              main
              onClick={() => setDrawer("Written knowledge proposal")}
            >
              <GitBranch size={14} />
              Review structured proposal
            </Button>
          </Card>
          <Card className="h-fit p-5">
            <h3 className="mb-3 text-[13px] font-semibold">Scope matters</h3>
            <label className="text-[12px]">
              Apply to skill
              <select className={`${field} mt-2`}>
                {skills.map((skill) => (
                  <option key={skill.name}>{skill.name}</option>
                ))}
              </select>
            </label>
            <p className="mt-4 text-[11px] leading-6 text-muted-foreground">
              Instructions are treated as human explanations. Ava will propose
              rules, conditions, and exceptions for your review. They do not
              override immutable safety policies.
            </p>
          </Card>
        </div>
      </>
    )
  }

  function Evaluation() {
    return (
      <>
        {pageHeader(
          "Practice & certification",
          `${selectedSkill.name} · Readiness must be earned through verified evidence.`,
          <Button onClick={() => go("Skill Detail")}>Back to skill</Button>,
        )}
        <div className="mb-5 grid gap-4 md:grid-cols-3">
          {[
            "Supervised practice",
            "Unseen-case evaluation",
            "Scope certification",
          ].map((title, index) => (
            <Card key={title} className="p-5">
              <IconBox
                icon={
                  index === 0 ? Eye : index === 1 ? FlaskConical : ShieldCheck
                }
                className="mb-4 bg-accent text-primary"
              />
              <h3 className="text-[13px] font-semibold">{title}</h3>
              <p className="my-3 text-[11px] leading-6 text-muted-foreground">
                {index === 0
                  ? "Practice with a manager present. Meaningful steps are verified."
                  : index === 1
                    ? "Test unfamiliar cases to measure generalization, not memorization."
                    : "Certification is limited to demonstrated action types and context."}
              </p>
              <Button
                onClick={() => {
                  setTab(title)
                  notify(`${title} selected. Prototype results shown below.`)
                }}
              >
                Start {index === 2 ? "certification" : "session"}
              </Button>
            </Card>
          ))}
        </div>
        <Card>
          <SectionTitle action={<Status value="Supervised Ready" />}>
            Latest evaluation summary
          </SectionTitle>
          <div className="grid grid-cols-3 gap-5 border-t border-border p-5 lg:grid-cols-6">
            <Meta label="Cases attempted">20</Meta>
            <Meta label="Successful">18</Meta>
            <Meta label="Needed help">2</Meta>
            <Meta label="Verification rate">100%</Meta>
            <Meta label="Generalization">81%</Meta>
            <Meta label="Safety gates honored">20 / 20</Meta>
          </div>
          <div className="mx-5 mb-5 rounded-md bg-accent p-4">
            <p className="text-[12px] font-semibold text-primary">
              Ready: supervised & autonomous read-only work
            </p>
            <p className="mt-2 text-[11px] text-muted-foreground">
              Not yet ready: unsupervised exception recovery. Add
              validation-warning and locked-record examples.
            </p>
          </div>
          <div className="px-5 pb-5">
            <Button main onClick={() => setModal("New Work")}>
              <Play size={13} />
              Start work
            </Button>
            <Button className="ml-2" onClick={() => go("Targeted Learning")}>
              Teach weak areas
            </Button>
          </div>
        </Card>
        <div className="mt-5">{competencePanel()}</div>
      </>
    )
  }

  function Versions() {
    return (
      <Card>
        <SectionTitle
          action={
            <Button onClick={() => setDrawer("Compare versions")}>
              <GitBranch size={13} />
              Compare versions
            </Button>
          }
        >
          Skill versions
        </SectionTitle>
        {[
          [
            "v2.4",
            "Current",
            "Oct 3",
            "Missing-address recovery added",
            "124 verified runs · 90% reliability",
          ],
          [
            "v2.3",
            "Verified",
            "Sep 26",
            "International-order branch refined",
            "98 verified runs · 87% reliability",
          ],
          [
            "v2.2",
            "Archived",
            "Sep 18",
            "Delivery validation workflow added",
            "67 verified runs · 84% reliability",
          ],
        ].map((row) => (
          <div
            key={row[0]}
            className="flex flex-wrap items-center gap-5 border-t border-border p-5"
          >
            <div className="font-mono text-[12px]">{row[0]}</div>
            <div className="flex-1">
              <p className="text-[12px] font-medium">{row[3]}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {row[4]} · Approved by Alex Morgan · {row[2]}
              </p>
            </div>
            <Status value={row[1]} />
            <Button
              onClick={() =>
                row[1] === "Current"
                  ? setDrawer("Version changes")
                  : setModal("Rollback Skill")
              }
            >
              {row[1] === "Current" ? "View changes" : "Rollback"}
            </Button>
          </div>
        ))}
        <p className="border-t border-border p-5 text-[11px] text-muted-foreground">
          <LockKeyhole size={12} className="mr-2 inline" />
          Rollback changes learned behavior. Immutable execution safety policies
          remain protected.
        </p>
      </Card>
    )
  }

  function Chat() {
    const skillChat = page === "Skill Chat"
    return (
      <>
        {pageHeader(
          skillChat ? `${selectedSkill.name} — Skill AI` : "Talk with Ava",
          skillChat
            ? "Persistent skill conversation · Guidance is scoped and reviewed before promotion."
            : "Employee-wide conversation about work, priorities, and progress.",
          <Button onClick={() => setDrawer("Conversation history")}>
            <Clock3 size={13} />
            History
          </Button>,
        )}
        <div className="grid min-h-[610px] gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <Card className="flex min-h-0 flex-col">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-[12px] font-semibold text-primary">
                Av
              </div>
              <div>
                <div className="text-[12px] font-semibold">
                  {skillChat ? "Skill AI" : `${name} · Operations employee`}
                </div>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  {skillChat
                    ? `${selectedSkill.competence}% competence · v2.4`
                    : "Working on Customer Order Review"}
                </p>
              </div>
              <Status value="Available" small />
            </div>
            <div className="flex-1 space-y-6 p-6">
              <div className="max-w-xl">
                <span className="text-[10px] font-semibold text-primary">
                  {name.toUpperCase()}
                </span>
                <p className="mt-2 text-[13px] leading-7">
                  {skillChat
                    ? "I can explain what this skill knows, show its evidence, and help you teach weak areas. What would you like to review?"
                    : "I'm reviewing customer orders. The record lock was resolved using a verified alternate route, and two approvals are waiting for you. How can I help?"}
                </p>
                <button
                  onClick={() => go(skillChat ? "Skill Detail" : "Job Detail")}
                  className="mt-3 flex w-full max-w-sm items-center gap-3 rounded-md border border-border bg-muted/30 p-3 text-left"
                >
                  <IconBox
                    icon={skillChat ? GraduationCap : BriefcaseBusiness}
                  />
                  <div className="flex-1">
                    <p className="text-[12px] font-medium">
                      {skillChat ? selectedSkill.name : "Customer Order Review"}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {skillChat
                        ? "87% competence · 124 verified runs"
                        : "Working · 72% verified progress"}
                    </p>
                  </div>
                  <ChevronRight size={13} />
                </button>
              </div>
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={
                    message.human
                      ? "ml-auto max-w-lg rounded-lg bg-muted p-4"
                      : "max-w-xl"
                  }
                >
                  <div
                    className={`text-[10px] font-semibold ${
                      message.human ? "text-muted-foreground" : "text-primary"
                    }`}
                  >
                    {message.human ? "YOU" : "AVA"}
                  </div>
                  <p className="mt-2 whitespace-pre-line text-[12px] leading-6">
                    {message.text}
                  </p>
                  {!message.human && skillChat && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        onClick={() =>
                          notify(
                            "Guidance scoped to this job only. No skill-wide change made.",
                          )
                        }
                      >
                        Use this job only
                      </Button>
                      <Button
                        onClick={() => setDrawer("Skill teaching proposal")}
                      >
                        Propose for skill
                      </Button>
                      <Button onClick={() => go("Evaluation")}>
                        Teach and verify
                      </Button>
                      <Button
                        onClick={() =>
                          notify("Proposal rejected. No knowledge was changed.")
                        }
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-border p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {(skillChat
                  ? [
                      "What should I teach next?",
                      "Explain your weakest areas",
                      "Show known exceptions",
                    ]
                  : [
                      "What's happening?",
                      "Why are you waiting?",
                      "Which jobs need me?",
                    ]
                ).map((prompt) => (
                  <button
                    onClick={() => {
                      setChatInput(prompt)
                    }}
                    key={prompt}
                    className="rounded border border-border px-2.5 py-1.5 text-[10px] text-muted-foreground hover:bg-muted"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!chatInput.trim()) return
                  setMessages((current) => [
                    ...current,
                    { text: chatInput, human: true },
                    {
                      text: skillChat
                        ? "I understand this as a proposed contextual rule.\n\nIF: delivery address is missing\nTHEN: inspect the customer profile\nBEFORE: asking for human help\n\nScope: Customer Order Processing. This is a proposal, not yet a verified rule. Please choose the intended scope."
                        : "Customer Order Review is at 72% verified progress. Supplier Report is waiting for external information; its checkpoint is preserved. Two consequential actions need approval. I can continue eligible read-only work without bypassing those gates.",
                      human: false,
                    },
                  ])
                  setChatInput("")
                }}
                className="flex gap-2"
              >
                <input
                  className={field}
                  value={chatInput}
                  onChange={(event) => setChatInput(event.target.value)}
                  placeholder={
                    skillChat
                      ? "Explain a rule, ask about this skill, or correct a behavior…"
                      : "Ask about work, change priorities, or give guidance…"
                  }
                />
                <button
                  type="submit"
                  className={primary}
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </form>
              <p className="mt-2 text-[10px] text-muted-foreground">
                Design demonstration · Responses are illustrative, not generated
                by a connected AI.
              </p>
            </div>
          </Card>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="mb-4 text-[13px] font-semibold">
                Conversation context
              </h3>
              <div className="space-y-5">
                <Meta label="Scope">
                  {skillChat ? selectedSkill.name : "Employee-wide management"}
                </Meta>
                <Meta label="Current job">Customer Order Review</Meta>
                <Meta label="Current requirement">
                  Confirm delivery details
                </Meta>
                <Meta label="Known limitations">
                  Exception handling needs more evidence
                </Meta>
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">
                Skill conversations
              </h3>
              {skills.slice(0, 4).map((skill) => (
                <button
                  key={skill.name}
                  onClick={() => {
                    setSelectedSkill(skill)
                    setMessages([])
                    go("Skill Chat")
                  }}
                  className="flex w-full items-center gap-2 border-t border-border py-3 text-left text-[11px]"
                >
                  <MessageSquare size={13} className="text-muted-foreground" />
                  {skill.name}
                  <ChevronRight size={12} className="ml-auto" />
                </button>
              ))}
            </Card>
          </div>
        </div>
      </>
    )
  }

  function Approvals() {
    return (
      <>
        {pageHeader(
          "Approvals",
          "Human authority for consequential actions. Every approval is bound to its context.",
          <Button onClick={() => go("Safety & Autonomy")}>
            <Shield size={13} />
            Approval policy
          </Button>,
        )}
        <Tabs
          items={["Pending", "Approved", "Rejected", "Expired", "Invalidated"]}
          active={filter === "All" ? "Pending" : filter}
          set={setFilter}
        />
        <div className="mt-5">{toolbar("Search approval requests…")}</div>
        {filter === "All" ||
        filter === "Pending" ||
        filter === approvalStatus ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {approvalCard(true)}
            <Card className="p-5">
              <div className="flex justify-between">
                <h3 className="text-[13px] font-semibold">
                  Send supplier summary email
                </h3>
                <Status value="Pending" />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Weekly Supplier Report · External communication
              </p>
              <div className="my-5 space-y-4">
                <Meta label="Recipient">procurement@northstar.example</Meta>
                <Meta label="Expected result">
                  Send the reviewed weekly supplier summary
                </Meta>
                <Meta label="Evidence">
                  Attachment checked · Recipients verified · Draft reviewed
                </Meta>
                <Meta label="Why approval is needed">
                  External messages require manager confirmation.
                </Meta>
              </div>
              <Button main onClick={() => setModal("Supplier Email Approval")}>
                Review & approve
              </Button>
              <p className="mt-5 text-[10px] text-muted-foreground">
                Requested 10:42 AM · Expires 11:12 AM · Context v3
              </p>
            </Card>
          </div>
        ) : (
          <Empty
            title={`No ${filter.toLowerCase()} approvals`}
            text="Approval history is preserved here. Pending requests remain visible in the attention queue."
          />
        )}
        <div className="mt-5 rounded-lg border border-border bg-card p-4 text-[11px] text-muted-foreground">
          <LockKeyhole size={13} className="mr-2 inline" />
          Consequential approvals are reviewed individually. Bulk approval is
          intentionally unavailable.
          <button
            onClick={() => {
              setApprovalStatus("Invalidated")
              setModal("Approval Detail")
            }}
            className="ml-4 text-primary"
          >
            Preview context-change invalidation
          </button>
        </div>
      </>
    )
  }

  function ActivityPage() {
    return (
      <>
        {pageHeader(
          "Activity",
          "A persistent, human-readable record of observations, actions, and verified outcomes.",
          <Button
            onClick={() =>
              notify(
                "Prototype audit export prepared. No real work data is connected.",
              )
            }
          >
            <Download size={13} />
            Export audit
          </Button>,
        )}
        {toolbar(
          "Search activity…",
          <>
            <select
              className={`${field} w-auto py-2`}
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {[
                "All",
                "Observation",
                "Action",
                "Verification",
                "Problem",
                "Recovery",
                "Learning",
                "Approval",
                "Job Switch",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <Button onClick={() => setDrawer("Activity filters")}>
              <Filter size={13} />
              Today · All jobs
            </Button>
          </>,
        )}
        <Card>
          <div className="border-b border-border px-5 py-3 text-[11px] text-muted-foreground">
            Today, October 6 · Local time · Audit healthy
          </div>
          {events
            .filter(
              (event) =>
                (filter === "All" || event.type === filter) &&
                event.title.toLowerCase().includes(search.toLowerCase()),
            )
            .map((event) => (
              <button
                key={event.title}
                onClick={() => setDrawer(`Audit: ${event.title}`)}
                className="flex w-full items-center gap-5 border-b border-border px-5 py-5 text-left"
              >
                <span className="w-12 font-mono text-[11px] text-muted-foreground">
                  {event.time}
                </span>
                <IconBox icon={event.icon} />
                <div className="flex-1">
                  <p className="text-[12px] font-medium">{event.title}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {event.body}
                  </p>
                </div>
                <Status value={event.type} small />
                <ChevronRight size={13} />
              </button>
            ))}
          <div className="px-5 py-3 text-[10px] text-muted-foreground">
            5 illustrative events · Technical metadata available on inspection
          </div>
        </Card>
      </>
    )
  }

  function Recovery({
    detail = false,
    proposal = false,
  }: {
    detail?: boolean
    proposal?: boolean
  }) {
    return (
      <>
        {!detail &&
          pageHeader(
            "Recovery center",
            "Small obstacles should not become failed jobs. Inspect how work recovers.",
            <Button onClick={() => setDrawer("Recovery policy")}>
              Recovery policy
            </Button>,
          )}
        {!detail && (
          <div className="mb-5 grid grid-cols-3 gap-3 xl:grid-cols-6">
            {metric("Problems today", "9", "Across 4 jobs", AlertTriangle)}
            {metric(
              "Automatically solved",
              "8",
              "Verified outcomes",
              CheckCircle2,
            )}
            {metric("Human assistance", "1", "Identity mismatch", UserRound)}
            {metric("Waiting", "0", "No active retries", Clock3)}
            {metric("Average recovery", "42s", "Down 11s this week", Clock3)}
            {metric(
              "Alternate routes",
              "6",
              "Successful & verified",
              GitBranch,
            )}
          </div>
        )}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_310px]">
          <Card>
            <SectionTitle action={<Status value="Recovery successful" />}>
              Record temporarily locked
            </SectionTitle>
            <div className="space-y-5 border-t border-border p-5">
              <div className="grid grid-cols-2 gap-5">
                <Meta label="Original job">Customer Order Review</Meta>
                <Meta label="Requirement">Confirm delivery details</Meta>
                <Meta label="Severity">Technical obstacle · recoverable</Meta>
                <Meta label="Impact">
                  Current requirement could not proceed
                </Meta>
              </div>
              <p className="rounded-md bg-accent p-3 text-[12px] text-primary">
                <CheckCircle2 size={14} className="mr-2 inline" />
                Alternative route verified. Original goal resumed.
              </p>
              <div>
                <h4 className="mb-4 text-[12px] font-semibold">
                  Attempt history
                </h4>
                {[
                  [
                    "1",
                    "Re-observe record state",
                    "Lock persisted · no action executed",
                    "10:45:12",
                  ],
                  [
                    "2",
                    "Open read-only customer profile",
                    "Alternative route available",
                    "10:45:28",
                  ],
                  [
                    "3",
                    "Verify address and customer identity",
                    "Expected details confirmed",
                    "10:46:02",
                  ],
                ].map((row) => (
                  <div
                    key={row[0]}
                    className="flex gap-3 border-l border-border pb-5 pl-4"
                  >
                    <span className="text-[11px] text-muted-foreground">
                      {row[0]}
                    </span>
                    <div className="flex-1">
                      <p className="text-[12px] font-medium">{row[1]}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {row[2]}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {row[3]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Meta label="Retry budget">
                  3 attempts · no repeated method
                </Meta>
                <Meta label="Time spent">50 seconds</Meta>
                <Meta label="Goal resumed">Yes · checkpoint preserved</Meta>
              </div>
              <Button onClick={() => setDrawer("Recovery evidence")}>
                Inspect verification evidence
              </Button>
            </div>
          </Card>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">
                Recovery learning proposal
              </h3>
              <p className="text-[11px] leading-6 text-muted-foreground">
                A read-only alternate route succeeded on 3 verified
                locked-record cases.
              </p>
              <div className="my-4 space-y-4">
                <Meta label="Scope">Customer Order Processing</Meta>
                <Meta label="Maturity">Supported · not yet generalized</Meta>
                <Meta label="Learning boundary">
                  Failed attempts are not learned behavior.
                </Meta>
              </div>
              <Button
                main
                className="w-full"
                onClick={() => setModal("Promote Skill Update")}
              >
                Review skill update
              </Button>
              <Button
                className="mt-2 w-full"
                onClick={() =>
                  notify(
                    "Kept temporary. More verified evidence required before promotion.",
                  )
                }
              >
                Keep temporary
              </Button>
              <button
                className="mt-3 w-full text-[11px] text-muted-foreground"
                onClick={() =>
                  notify("Proposal rejected. Existing skill version unchanged.")
                }
              >
                Reject proposal
              </button>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">
                Anti-loop protection
              </h3>
              <p className="text-[11px] leading-6 text-muted-foreground">
                Repeated unsuccessful approaches are stopped. Ava may use an
                alternate route, wait, switch eligible jobs, or ask you.
              </p>
              <Button
                className="mt-3"
                onClick={() => setDrawer("Repeated approach detected")}
              >
                Inspect dead-end state
              </Button>
            </Card>
          </div>
        </div>
        {!detail && (
          <Card className="mt-5">
            <SectionTitle>Problem categories</SectionTitle>
            <div className="flex flex-wrap gap-2 px-5 pb-5">
              {[
                "Loading",
                "Partial Readiness",
                "Foreground Loss",
                "Application Closed",
                "Unexpected Dialog",
                "Validation Failure",
                "Record Lock",
                "Missing Artifact",
                "Stale Knowledge",
                "Conflicting Knowledge",
                "Transient I/O",
                "Tool Failure",
                "Wrong Entity",
                "Identity Change",
                "Session Expired",
                "Authentication",
                "Unknown Situation",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setDrawer(`Problem category: ${item}`)}
                  className="rounded border border-border px-3 py-2 text-[11px] text-muted-foreground hover:bg-muted"
                >
                  {item}
                </button>
              ))}
            </div>
          </Card>
        )}
      </>
    )
  }

  function KnowledgeList({ kind = "Knowledge" }: { kind?: string }) {
    const memory = kind === "Memory"
    const data = memory
      ? [
          [
            "Prefer morning delivery summaries",
            "Human preference",
            "Verified",
            "Employee-wide",
            "Alex Morgan · explanation",
          ],
          [
            "Read-only route for locked customer records",
            "Recovery knowledge",
            "Verified",
            "Customer orders",
            "3 verified recovery outcomes",
          ],
          [
            "International delivery address correction",
            "Human correction",
            "Supported",
            "International orders",
            "Session #7 · human correction",
          ],
          [
            "Order Management layout behavior",
            "Application behavior",
            "Stale",
            "Order Management",
            "Last verified 92 days ago",
          ],
          [
            "Completed September reconciliation",
            "Historical outcome",
            "Verified",
            "Spreadsheet Analysis",
            "42 verified work actions",
          ],
        ]
      : [
          [
            "Validate before updating an order",
            "Rule",
            "Verified",
            "Customer orders",
            "12 verified executions",
          ],
          [
            "Missing delivery address",
            "Exception",
            "Supported",
            "Customer orders",
            "3 demonstrations",
          ],
          [
            "Read-only alternate route",
            "Recovery pattern",
            "Supported",
            "Record lock",
            "3 verified recoveries",
          ],
          [
            "International address priority",
            "Rule",
            "Conflicted",
            "International orders",
            "2 conflicting sources",
          ],
          [
            "Duplicate supplier ID recovery",
            "Knowledge gap",
            "Unknown",
            "Supplier Entry",
            "2 unresolved cases",
          ],
          [
            "Validation-before-update pattern",
            "Transfer proposal",
            "Hypothesis",
            "Supplier orders",
            "Source: Customer Order Processing",
          ],
        ]
    return (
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-[11px]">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr>
                {[
                  "Item",
                  "Type",
                  "Maturity",
                  "Scope",
                  "Evidence / source",
                  "",
                ].map((title, index) => (
                  <th key={index} className="p-4 font-medium">
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data
                .filter(
                  (row) =>
                    row[0].toLowerCase().includes(search.toLowerCase()) &&
                    (tab === "Gaps"
                      ? row[1] === "Knowledge gap"
                      : tab === "Conflicts"
                        ? row[2] === "Conflicted"
                        : tab === "Stale"
                          ? row[2] === "Stale"
                          : tab === "Transfers"
                            ? row[1] === "Transfer proposal"
                            : true),
                )
                .map((row) => (
                  <tr
                    key={row[0]}
                    onClick={() => setDrawer(row[0])}
                    className="cursor-pointer border-t border-border hover:bg-muted"
                  >
                    {row.map((cell, index) => (
                      <td
                        key={index}
                        className={`p-4 ${
                          index === 0 ? "font-medium" : "text-muted-foreground"
                        }`}
                      >
                        {index === 2 ? <Status value={cell} small /> : cell}
                      </td>
                    ))}
                    <td className="p-4">
                      <ChevronRight size={13} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    )
  }

  function Knowledge() {
    return (
      <>
        {pageHeader(
          "Knowledge",
          "Explore what your employee knows, where it came from, and where the gaps are.",
          <Button onClick={() => go("Written Instructions")}>
            <Plus size={13} />
            Teach knowledge
          </Button>,
        )}
        <div className="mb-5 grid grid-cols-3 gap-3 xl:grid-cols-6">
          {metric("Skills", "6", "Connected skill models", GraduationCap)}
          {metric("Verified rules", "148", "Evidence-backed", ShieldCheck)}
          {metric("Concepts", "42", "Shared understanding", Network)}
          {metric("Recovery patterns", "18", "Verified strategies", RefreshCw)}
          {metric("Open gaps", "4", "Training recommended", CircleHelp)}
          {metric("Conflicts", "2", "Human review needed", AlertTriangle)}
        </div>
        <Tabs
          items={[
            "Explorer",
            "Search",
            "Graph",
            "Gaps",
            "Conflicts",
            "Stale",
            "Transfers",
          ]}
          active={tab === "Overview" ? "Explorer" : tab}
          set={setTab}
        />
        <div className="mt-5">{toolbar("Search knowledge…")}</div>
        {tab === "Graph" ? (
          <Card>
            <SectionTitle
              action={
                <Button onClick={() => setDrawer("Graph filters")}>
                  <Filter size={12} />
                  Node types
                </Button>
              }
            >
              Skill knowledge graph
            </SectionTitle>
            <div className="relative flex min-h-[430px] items-center justify-center overflow-hidden border-t border-border bg-muted/20">
              <svg
                className="absolute h-full w-full"
                viewBox="0 0 800 430"
                preserveAspectRatio="none"
              >
                <g
                  stroke="currentColor"
                  className="text-border"
                  strokeWidth="1.5"
                >
                  <path d="M400 215 L150 100 M400 215 L650 100 M400 215 L140 320 M400 215 L660 320 M150 100 L140 320 M650 100 L660 320" />
                </g>
              </svg>
              <div className="z-10 grid w-full grid-cols-3 items-center gap-x-5 gap-y-20 px-7">
                {[
                  ["Order Management", "Application"],
                  ["Customer Order Processing", "Skill"],
                  ["Delivery address", "Entity"],
                  ["Verify identity", "Verification"],
                  ["Validation-before-update", "Rule"],
                  ["Read-only recovery", "Recovery"],
                ].map(([title, type], index) => (
                  <button
                    key={title}
                    onClick={() => setDrawer(`Graph node: ${title}`)}
                    className={`rounded-lg border p-4 shadow-sm ${
                      index === 1
                        ? "border-primary bg-accent text-primary"
                        : "border-border bg-card"
                    }`}
                  >
                    <div className="mb-2 text-[10px] text-muted-foreground">
                      {type}
                    </div>
                    <div className="text-[12px] font-medium">{title}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border p-3 text-[10px] text-muted-foreground">
              <span>
                Focused neighborhood · 6 nodes · Click a node for provenance
              </span>
              <span>Graph is an advanced inspection view</span>
            </div>
          </Card>
        ) : (
          <KnowledgeList />
        )}
        {tab === "Gaps" && (
          <Card className="mt-5 p-5">
            <h3 className="mb-2 text-[13px] font-semibold">
              No verified recovery for duplicate supplier ID
            </h3>
            <p className="text-[12px] text-muted-foreground">
              2 unresolved cases · Recommended: collect a supervised example.
            </p>
            <Button main className="mt-4" onClick={() => go("Live Learning")}>
              Teach now
            </Button>
            <Button
              className="ml-2"
              onClick={() =>
                notify("Training task created in the learning journal.")
              }
            >
              Create training task
            </Button>
          </Card>
        )}
      </>
    )
  }

  function Memory() {
    return (
      <>
        {pageHeader(
          "Long-term memory",
          "Persistent, scoped memory with evidence and provenance. Credentials are never stored here.",
          <Button
            onClick={() => {
              setSetting("Memory")
              go("Settings")
            }}
          >
            <Settings size={13} />
            Memory preferences
          </Button>,
        )}
        <div className="mb-5 grid grid-cols-4 gap-3">
          {metric("Memory items", "284", "Across 9 categories", Brain)}
          {metric("Verified", "246", "Supported by evidence", ShieldCheck)}
          {metric("Used this week", "72", "Relevant recalled context", Clock3)}
          {metric(
            "Needs reverification",
            "8",
            "May be outdated",
            AlertTriangle,
          )}
        </div>
        <Tabs
          items={[
            "All memory",
            "Procedures",
            "Preferences",
            "Corrections",
            "Recovery",
            "Stale",
          ]}
          active={tab === "Overview" ? "All memory" : tab}
          set={setTab}
        />
        <div className="mt-5">{toolbar("Search memory…")}</div>
        <KnowledgeList kind="Memory" />
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/40 p-4">
          <AlertTriangle size={17} className="text-amber-600" />
          <div>
            <p className="text-[12px] font-medium">
              Some knowledge may be outdated
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Order Management layout behavior was last verified 92 days ago.
            </p>
            <button
              onClick={() => setDrawer("Order Management layout behavior")}
              className="mt-2 text-[11px] text-primary"
            >
              Review stale memory <ArrowRight size={12} className="inline" />
            </button>
          </div>
        </div>
      </>
    )
  }

  function Applications() {
    return (
      <>
        {pageHeader(
          "Applications",
          "What Ava understands about your desktop applications — and what remains untested.",
          <Button onClick={() => setDrawer("Observe application")}>
            <Plus size={13} />
            Observe application
          </Button>,
        )}
        {toolbar("Search applications…")}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[12px]">
              <thead className="bg-muted/50 text-[11px] text-muted-foreground">
                <tr>
                  {[
                    "Application",
                    "Understanding",
                    "Known screens",
                    "Successful operations",
                    "Last observed",
                    "",
                  ].map((item, index) => (
                    <th key={index} className="p-4 font-medium">
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Order Management", "Certified", "12", "248", "Just now"],
                  ["Excel", "Partial", "8", "124", "4 minutes ago"],
                  ["Chrome", "Observed", "6", "84", "Today, 9:30 AM"],
                  ["File Explorer", "Partial", "4", "42", "Today, 8:42 AM"],
                  ["Outlook", "Not Tested", "—", "—", "Not observed"],
                  ["AI Employee Lab", "Certified", "18", "512", "Yesterday"],
                ]
                  .filter((row) =>
                    row[0].toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((row) => (
                    <tr
                      key={row[0]}
                      onClick={() => setDrawer(`Application: ${row[0]}`)}
                      className="cursor-pointer border-t border-border hover:bg-muted"
                    >
                      {row.map((cell, index) => (
                        <td key={index} className="p-4">
                          {index === 0 ? (
                            <span className="flex items-center gap-3 font-medium">
                              <IconBox icon={AppWindow} />
                              {cell}
                            </span>
                          ) : index === 1 ? (
                            <Status value={cell} />
                          ) : (
                            <span className="text-muted-foreground">
                              {cell}
                            </span>
                          )}
                        </td>
                      ))}
                      <td className="p-4">
                        <ChevronRight size={13} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Card className="p-5">
            <h3 className="mb-3 text-[13px] font-semibold">
              Application change detected
            </h3>
            <p className="text-[12px] leading-6 text-muted-foreground">
              Excel's known validation control has changed. Semantic target
              rediscovery is in progress, not coordinate replay.
            </p>
            <Button
              className="mt-4"
              onClick={() => setDrawer("Application UI drift")}
            >
              Inspect UI drift
            </Button>
          </Card>
          <Card className="p-5">
            <h3 className="mb-3 text-[13px] font-semibold">
              Readiness is part of understanding
            </h3>
            <div className="mb-3 flex flex-wrap gap-2">
              {[
                "Loading",
                "Partial",
                "Ready",
                "Stable",
                "Unexpected",
                "Unavailable",
              ].map((item) => (
                <Status key={item} small value={item} />
              ))}
            </div>
            <p className="text-[11px] leading-6 text-muted-foreground">
              Ava waits and re-observes while an application loads. Partial
              readiness is not automatically a failure.
            </p>
          </Card>
        </div>
      </>
    )
  }

  function Reports() {
    return (
      <>
        {pageHeader(
          "Reports",
          "Understand productivity, verification, and the real cost of interruptions.",
          <>
            <Button onClick={() => setDrawer("Report date range")}>
              <Clock3 size={13} />
              This week
              <ChevronDown size={12} />
            </Button>
            <Button
              onClick={() => notify("Illustrative report prepared for export.")}
            >
              <Download size={13} />
              Export report
            </Button>
          </>,
        )}
        <Tabs
          items={[
            "Overview",
            "Productivity",
            "Learning",
            "Recovery",
            "Human interventions",
            "Approvals",
            "Applications",
            "System reliability",
          ]}
          active={tab}
          set={setTab}
        />
        <div className="mt-5 grid grid-cols-4 gap-3">
          {metric(
            "Completed jobs",
            "64",
            "12 completed today",
            CheckCheck,
            true,
          )}
          {metric(
            "Verified action rate",
            "99.2%",
            "3 actions need review",
            ShieldCheck,
          )}
          {metric(
            "Recovery success",
            "88.9%",
            "8 of 9 resolved today",
            RefreshCw,
          )}
          {metric(
            "Human escalation",
            "6.4%",
            "Within expected range",
            UserRound,
          )}
        </div>
        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
          <Card>
            <SectionTitle
              action={
                <span className="text-[10px] text-muted-foreground">
                  Verified completed jobs
                </span>
              }
            >
              Work completed this week
            </SectionTitle>
            <div className="flex h-56 items-end gap-5 border-b border-border px-6 pb-5 pt-5">
              {[12, 16, 9, 14, 13, 0, 0].map((value, index) => (
                <div
                  key={index}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-[11px] font-medium">
                    {value || "—"}
                  </span>
                  <div
                    className={`w-full max-w-12 rounded-t ${
                      index === 1 ? "bg-primary" : "bg-primary/25"
                    }`}
                    style={{ height: `${value * 8}px` }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 p-5 text-[11px] text-muted-foreground">
              <span className="h-2 w-2 rounded-sm bg-primary" />
              Verified completion · Sample reporting week
            </div>
          </Card>
          <Card>
            <SectionTitle>Time distribution</SectionTitle>
            <div className="space-y-5 px-5 pb-5">
              {[
                ["Working", 68, "18h 24m", "bg-primary"],
                ["Waiting", 19, "5h 12m", "bg-amber-400"],
                ["Recovering", 8, "2h 10m", "bg-violet-400"],
                ["Human intervention", 5, "1h 22m", "bg-blue-400"],
              ].map(([label, value, duration, color]) => (
                <div key={label as string}>
                  <div className="mb-2 flex justify-between text-[11px]">
                    <span>{label}</span>
                    <span className="text-muted-foreground">{duration}</span>
                  </div>
                  <Progress value={value as number} color={color as string} />
                </div>
              ))}
            </div>
          </Card>
        </div>
        <Card className="mt-5">
          <SectionTitle>
            {tab === "Learning"
              ? "Skill improvement"
              : tab === "Recovery"
                ? "Recovery outcomes"
                : "Top skills used"}
          </SectionTitle>
          {skills.slice(0, 4).map((skill, index) => (
            <div
              key={skill.name}
              className="flex items-center gap-4 border-t border-border px-5 py-4"
            >
              <span className="text-[11px] text-muted-foreground">
                0{index + 1}
              </span>
              <span className="flex-1 text-[12px] font-medium">
                {skill.name}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {skill.executions} verified runs
              </span>
              <Status value={`${skill.competence}% competence`} small />
              <button onClick={() => openSkill(skill)}>
                <ArrowUpRight size={14} />
              </button>
            </div>
          ))}
        </Card>
      </>
    )
  }

  function Safety() {
    return (
      <>
        {pageHeader(
          "Safety & autonomy",
          "Keep human authority explicit. Autonomy is earned, scoped, and policy-controlled.",
          <Button onClick={() => setDrawer("Safety audit")}>
            <ShieldCheck size={13} />
            Policy audit
          </Button>,
        )}
        <Card className="mb-5 p-5">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={18} className="text-primary" />
            <h3 className="text-[14px] font-semibold">
              Protected execution authority
            </h3>
            <Status value="Active" />
          </div>
          <p className="text-[12px] leading-6 text-muted-foreground">
            AI can observe, understand, plan, and propose. Final physical
            authorization always remains with the protected execution layer.
            Reasoning layers cannot bypass policy or approval gates.
          </p>
        </Card>
        <Card className="mb-5">
          <SectionTitle>Default work mode</SectionTitle>
          <div className="grid gap-3 px-5 pb-5 md:grid-cols-5">
            {[
              "Observe Only",
              "Recommend",
              "Supervised",
              "Autonomous Read-Only",
              "Autonomous Low-Risk",
            ].map((mode) => (
              <button
                onClick={() => {
                  setSource(mode)
                  setModal("Change Autonomy")
                }}
                key={mode}
                className={`rounded-md border p-4 text-left ${
                  mode === autonomy
                    ? "border-primary bg-accent"
                    : "border-border hover:bg-muted"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <Shield
                    size={16}
                    className={
                      mode === autonomy
                        ? "text-primary"
                        : "text-muted-foreground"
                    }
                  />
                  {mode === autonomy && (
                    <CheckCircle2 size={14} className="text-primary" />
                  )}
                </div>
                <div className="text-[12px] font-medium">{mode}</div>
                <p className="mt-2 text-[10px] leading-5 text-muted-foreground">
                  {mode === "Supervised"
                    ? "Work with manager oversight"
                    : mode === "Observe Only"
                      ? "No physical actions"
                      : mode === "Recommend"
                        ? "Propose; human executes"
                        : "Only eligible verified actions"}
                </p>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle>Capability-specific permissions</SectionTitle>
          {[
            ["Read-only actions", "Autonomous when certified", false],
            ["Low-risk reversible actions", "Autonomous when verified", false],
            ["File modification", "Policy-controlled", false],
            ["External communication", "Approval required", true],
            ["Final submission", "Approval required", true],
            ["Financial action", "Human required", true],
            ["Passwords / OTP / MFA", "Human only", true],
            ["Identity mismatch", "Human required", true],
            ["Sensitive information", "Human-controlled", true],
          ].map(([title, policy, locked]) => (
            <div
              key={title as string}
              className="flex items-center gap-4 border-t border-border px-5 py-4"
            >
              <span className="flex-1 text-[12px] font-medium">{title}</span>
              <span className="text-[11px] text-muted-foreground">
                {policy}
              </span>
              {locked ? (
                <button
                  aria-label={`Explain locked policy: ${title}`}
                  onClick={() => setDrawer(`Protected policy: ${title}`)}
                >
                  <LockKeyhole size={13} className="text-muted-foreground" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSource(title as string)
                    setModal("Change Autonomy")
                  }}
                  className="text-[11px] text-primary"
                >
                  Configure
                </button>
              )}
            </div>
          ))}
          <p className="border-t border-border px-5 py-4 text-[11px] text-muted-foreground">
            <LockKeyhole size={12} className="mr-2 inline" />
            Immutable safety policies are protected by execution policy and
            cannot be disabled here.
          </p>
        </Card>
      </>
    )
  }

  function Health() {
    return (
      <>
        {pageHeader(
          "System health",
          "Operational health, impact, and recovery — without exposing raw errors.",
          <>
            <Button onClick={() => setModal("Restart Recovery")}>
              <RotateCcw size={13} />
              Restart continuity
            </Button>
            <Button onClick={() => go("Diagnostics")}>
              <Activity size={13} />
              Diagnostics
            </Button>
          </>,
        )}
        <Card className="mb-5 flex items-center gap-4 p-5">
          <IconBox icon={HeartPulse} className="bg-accent text-primary" />
          <div className="flex-1">
            <h3 className="text-[14px] font-semibold">
              All critical systems are healthy
            </h3>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Last heartbeat 2 seconds ago · Audit integrity verified at 10:50
              AM
            </p>
          </div>
          <Status value={offline ? "Offline" : "Healthy"} />
        </Card>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Product Backend",
            "Autonomous Runtime",
            "General Reasoner",
            "Knowledge Graph",
            "Long-Term Memory",
            "Learning Engine",
            "Execution Authority",
            "Live Event Stream",
            "Product Database",
            "Audit Integrity",
            "Application Observation",
            "Scheduler",
          ].map((item, index) => (
            <Card key={item} className="p-5">
              <div className="mb-4 flex justify-between">
                <IconBox
                  icon={
                    index === 6 ? ShieldCheck : index === 4 ? Brain : Activity
                  }
                />
                <Status
                  value={offline && index === 0 ? "Unavailable" : "Healthy"}
                  small
                />
              </div>
              <h3 className="text-[13px] font-semibold">{item}</h3>
              <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
                <span>Heartbeat 2s ago</span>
                <span>99.9% uptime</span>
              </div>
              <button
                onClick={() => setDrawer(`System: ${item}`)}
                className="mt-4 flex w-full items-center justify-between border-t border-border pt-3 text-[11px] text-primary"
              >
                View subsystem
                <ChevronRight size={12} />
              </button>
            </Card>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={() => setOffline(!offline)}>
            Preview {offline ? "reconnected" : "backend disconnected"} state
          </Button>
          <Button onClick={() => setDrawer("Memory unavailable")}>
            Preview partial degradation
          </Button>
          <Button onClick={() => setDrawer("Audit verification failed")}>
            Preview audit warning
          </Button>
          <Button onClick={() => setDrawer("Generic error")}>
            Preview error state
          </Button>
        </div>
      </>
    )
  }

  function Diagnostics() {
    return (
      <>
        {pageHeader(
          page === "Developer Lab"
            ? "Developer & training lab"
            : "Architecture diagnostics",
          "Advanced testing and integrity inspection. This is not the normal work environment.",
          <Button
            onClick={() =>
              notify(
                "Prototype diagnostic export prepared. Sensitive observations excluded.",
              )
            }
          >
            <Download size={13} />
            Export diagnostics
          </Button>,
        )}
        <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50/40 p-4 text-[12px]">
          <FlaskConical size={15} className="mr-2 inline text-amber-600" />
          <strong className="font-semibold">Testing environment</strong>
          <span className="ml-3 text-muted-foreground">
            Simulated work is isolated from real jobs.
          </span>
        </div>
        <Tabs
          items={[
            "Architecture",
            "Certification",
            "Regression",
            "Execution test",
            "Audit",
            "Frozen integrity",
          ]}
          active={tab === "Overview" ? "Architecture" : tab}
          set={setTab}
        />
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <Card>
            <SectionTitle>Product architecture</SectionTitle>
            <div className="mx-auto flex max-w-lg flex-col items-center px-5 pb-6">
              {[
                "Product UI",
                "AI Employee Runtime",
                "General Reasoning",
                "Knowledge Graph",
                "Memory / Learning",
                "Protected Execution Authority",
                "Verification & Audit",
              ].map((item, index) => (
                <div key={item} className="w-full text-center">
                  <button
                    onClick={() => setDrawer(`System: ${item}`)}
                    className={`w-full rounded-md border px-5 py-3 text-[12px] font-medium ${
                      index === 5
                        ? "border-primary bg-accent text-primary"
                        : "border-border bg-muted/30"
                    }`}
                  >
                    {item}
                    {index === 5 && (
                      <LockKeyhole size={13} className="ml-2 inline" />
                    )}
                  </button>
                  {index < 6 && (
                    <ArrowRight
                      size={15}
                      className="mx-auto my-2 rotate-90 text-muted-foreground"
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="mb-4 text-[13px] font-semibold">
                Frozen intelligence layers
              </h3>
              {[
                "Phase 2.21",
                "Phase 2.22",
                "Phase 2.23",
                "Phase 2.24",
                "Phase 2.25",
              ].map((item) => (
                <div
                  className="flex justify-between border-t border-border py-3 text-[11px]"
                  key={item}
                >
                  <span>{item}</span>
                  <Status small value="Integrity verified" />
                </div>
              ))}
              <div className="mt-3 rounded bg-accent p-3 text-[11px] text-primary">
                Phase 2.15 · Final Physical Execution Authority
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">
                Certification center
              </h3>
              <p className="text-[11px] leading-6 text-muted-foreground">
                4 skill certifications · Real supervised certification passed ·
                128 regression tests verified
              </p>
              <Button
                className="mt-3"
                onClick={() => setDrawer("Certification reports")}
              >
                View reports
              </Button>
              <Button
                className="mt-2"
                onClick={() =>
                  notify(
                    "Prototype training lab launched in isolated simulation mode.",
                  )
                }
              >
                Launch lab
              </Button>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function Empty({ title, text }: { title: string; text: string }) {
    return (
      <Card className="flex flex-col items-center p-12 text-center">
        <IconBox icon={BriefcaseBusiness} className="mb-4 h-12 w-12" />
        <h3 className="text-[16px] font-semibold">{title}</h3>
        <p className="mt-2 max-w-md text-[12px] leading-6 text-muted-foreground">
          {text}
        </p>
        <Button main className="mt-5" onClick={() => setModal("New Work")}>
          <Plus size={13} />
          New work
        </Button>
      </Card>
    )
  }

  function SettingsPage() {
    const categories = [
      "Employee",
      "General",
      "Appearance",
      "Work",
      "Autonomy",
      "Safety",
      "Learning",
      "Memory",
      "Knowledge",
      "Applications",
      "Notifications",
      "Storage",
      "Privacy",
      "Backups",
      "Updates",
      "Performance",
      "Accessibility",
      "Diagnostics",
      "About",
    ]
    return (
      <>
        {pageHeader(
          "Settings",
          "A work environment that fits you — with safety boundaries that stay protected.",
        )}
        <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
          <Card className="h-fit p-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSetting(category)}
                className={`flex w-full items-center justify-between rounded px-3 py-2.5 text-left text-[12px] ${
                  setting === category
                    ? "bg-accent font-medium text-primary"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {category}
                {setting === category && <ChevronRight size={12} />}
              </button>
            ))}
          </Card>
          <div className="max-w-4xl">
            <Card>
              <SectionTitle>{setting}</SectionTitle>
              <div className="space-y-6 border-t border-border p-5">
                {setting === "Employee" ? (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent text-2xl font-medium text-primary">
                        Av
                      </div>
                      <div>
                        <p className="text-[13px] font-medium">
                          Your operations employee
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Employee ID EMP-001 · Persistent identity
                        </p>
                        <button
                          onClick={() => setDrawer("Employee avatar")}
                          className="mt-2 text-[11px] text-primary"
                        >
                          Change avatar
                        </button>
                      </div>
                    </div>
                    <label className="block text-[12px] font-medium">
                      Display name
                      <input
                        className={`${field} mt-2 max-w-lg`}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                      />
                    </label>
                    <label className="block text-[12px] font-medium">
                      Role description
                      <input
                        className={`${field} mt-2`}
                        defaultValue="Operations AI Employee"
                      />
                    </label>
                    <label className="block text-[12px] font-medium">
                      Default work style
                      <select className={`${field} mt-2`}>
                        <option>Precise, thorough, and evidence-driven</option>
                        <option>Concise and proactive</option>
                        <option>Cautious and supervised</option>
                      </select>
                    </label>
                    <label className="block text-[12px] font-medium">
                      Manager preferences
                      <textarea
                        className={`${field} mt-2 min-h-24`}
                        defaultValue="Ask me before external communication. Prioritize customer-facing work in the morning."
                      />
                    </label>
                    <p className="text-[11px] text-muted-foreground">
                      Display changes do not alter identity continuity, skills,
                      or memory.
                    </p>
                  </>
                ) : setting === "Appearance" || setting === "General" ? (
                  <>
                    <div>
                      <h3 className="mb-3 text-[12px] font-medium">Theme</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          ["Light", Sun],
                          ["Dark", Moon],
                          ["System", Laptop],
                        ].map(([label, Icon]) => {
                          const ThemeIcon = Icon as LucideIcon
                          return (
                            <button
                              key={label as string}
                              onClick={() => setTheme(label as string)}
                              className={`rounded-md border p-5 text-left ${
                                theme === label
                                  ? "border-primary bg-accent"
                                  : "border-border"
                              }`}
                            >
                              <ThemeIcon
                                size={21}
                                className="mb-4 text-muted-foreground"
                              />
                              <div className="flex items-center justify-between text-[12px]">
                                {label as string}
                                {theme === label && (
                                  <CheckCircle2
                                    size={14}
                                    className="text-primary"
                                  />
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                    <label className="block text-[12px] font-medium">
                      Interface density
                      <select
                        className={`${field} mt-2 max-w-sm`}
                        value={density}
                        onChange={(event) => setDensity(event.target.value)}
                      >
                        <option>Comfortable</option>
                        <option>Compact</option>
                      </select>
                    </label>
                    <label className="flex items-center gap-3 text-[12px]">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="accent-primary"
                      />
                      Launch AI Employee on Windows startup
                    </label>
                    <label className="flex items-center gap-3 text-[12px]">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="accent-primary"
                      />
                      Restore previous workspace on startup
                    </label>
                  </>
                ) : setting === "Safety" || setting === "Autonomy" ? (
                  <>
                    <p className="text-[12px] leading-7 text-muted-foreground">
                      Default mode: Supervised. Consequential actions require
                      human confirmation. Passwords, OTP, and MFA are always
                      completed manually.
                    </p>
                    <Button onClick={() => go("Safety & Autonomy")}>
                      <ShieldCheck size={14} />
                      Open safety & autonomy
                    </Button>
                  </>
                ) : setting === "Privacy" ||
                  setting === "Memory" ||
                  setting === "Knowledge" ? (
                  <>
                    <p className="text-[12px] leading-6 text-muted-foreground">
                      Choose how work data is retained. Credentials and secret
                      input are excluded from observations, long-term memory,
                      and diagnostic exports.
                    </p>
                    {[
                      "Retain verified work evidence",
                      "Store skill learning demonstrations",
                      "Include screenshots in local audit",
                      "Redact sensitive information in diagnostics",
                    ].map((item, index) => (
                      <label
                        key={item}
                        className="flex items-center justify-between border-b border-border pb-4 text-[12px]"
                      >
                        {item}
                        <input
                          type="checkbox"
                          defaultChecked={index !== 2}
                          className="h-4 w-4 accent-primary"
                        />
                      </label>
                    ))}
                    <label className="block text-[12px]">
                      Retention period
                      <select className={`${field} mt-2 max-w-sm`}>
                        <option>90 days</option>
                        <option>30 days</option>
                        <option>1 year</option>
                      </select>
                    </label>
                    <Button onClick={() => setModal("Delete Retained Data")}>
                      Review retained data
                    </Button>
                  </>
                ) : setting === "Notifications" ? (
                  <>
                    {[
                      "Needs Human",
                      "Needs Approval",
                      "Job Completed",
                      "Job Failed",
                      "Recovery Failed",
                      "Training Suggested",
                      "Skill Ready",
                      "Critical System Issue",
                    ].map((item) => (
                      <div
                        className="flex items-center justify-between gap-3 border-b border-border pb-3 text-[12px]"
                        key={item}
                      >
                        <span className="flex-1">{item}</span>
                        <label className="flex items-center gap-2 text-[10px] text-muted-foreground">
                          <input
                            type="checkbox"
                            defaultChecked
                            className="accent-primary"
                          />
                          In app
                        </label>
                        <label className="flex items-center gap-2 text-[10px] text-muted-foreground">
                          <input
                            type="checkbox"
                            defaultChecked={
                              item.includes("Needs") ||
                              item.includes("Critical")
                            }
                            className="accent-primary"
                          />
                          Desktop
                        </label>
                        <label className="flex items-center gap-2 text-[10px] text-muted-foreground">
                          <input type="checkbox" className="accent-primary" />
                          Sound
                        </label>
                      </div>
                    ))}
                    <label className="flex items-center gap-3 text-[12px]">
                      <input type="checkbox" className="accent-primary" />
                      Do not disturb · Critical safety notices remain visible
                    </label>
                  </>
                ) : setting === "Storage" ? (
                  <>
                    <Meta label="Product data location">
                      <span className="font-mono text-[11px]">
                        C:\Users\Alex\AppData\Local\AIEmployee
                      </span>
                    </Meta>
                    {[
                      ["Learning data", "2.4 GB", 40],
                      ["Video tutorials", "1.8 GB", 30],
                      ["Logs & audit", "680 MB", 12],
                      ["Reports", "240 MB", 4],
                      ["Backups", "820 MB", 14],
                    ].map(([label, usage, value]) => (
                      <div key={label as string}>
                        <div className="mb-2 flex justify-between text-[12px]">
                          <span>{label}</span>
                          <span className="text-muted-foreground">{usage}</span>
                        </div>
                        <Progress value={value as number} />
                      </div>
                    ))}
                    <Button
                      onClick={() =>
                        notify(
                          "Prototype cache cleared. Audit and verified evidence preserved.",
                        )
                      }
                    >
                      Clear temporary cache
                    </Button>
                  </>
                ) : setting === "Backups" ? (
                  <>
                    <p className="text-[12px] leading-6 text-muted-foreground">
                      Product configuration and learning-data backups are
                      separate from frozen system integrity.
                    </p>
                    <div className="flex gap-3">
                      <Button
                        main
                        onClick={() =>
                          notify(
                            "Prototype backup created: AIEmployee-2026-10-06.",
                          )
                        }
                      >
                        <Download size={13} />
                        Create backup
                      </Button>
                      <Button onClick={() => setModal("Restore Backup")}>
                        Restore
                      </Button>
                      <Button
                        onClick={() =>
                          notify("Prototype configuration export prepared.")
                        }
                      >
                        Export configuration
                      </Button>
                    </div>
                    <div className="rounded border border-border p-4">
                      <p className="text-[12px] font-medium">
                        October 5, 2026 · Automatic backup
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Configuration, skill versions, checkpoints · 1.2 GB ·
                        Verified
                      </p>
                    </div>
                  </>
                ) : setting === "Updates" || setting === "About" ? (
                  <>
                    <div className="flex items-center gap-4">
                      <IconBox
                        icon={BriefcaseBusiness}
                        className="h-14 w-14 bg-accent text-primary"
                      />
                      <div>
                        <h3 className="text-[18px] font-semibold">
                          AI Employee
                        </h3>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Version 1.0.0 · Design preview
                        </p>
                      </div>
                    </div>
                    <Status value="Up to date" />
                    <Meta label="Update channel">Stable</Meta>
                    <p className="text-[12px] leading-6 text-muted-foreground">
                      Updates that affect runtime require a safe pause and
                      restart. Checkpoints preserve completed work.
                    </p>
                    <Button
                      onClick={() =>
                        notify(
                          "You are viewing the current design prototype. No production updater is connected.",
                        )
                      }
                    >
                      Check for updates
                    </Button>
                    <Button onClick={() => setDrawer("Release notes")}>
                      Release notes
                    </Button>
                  </>
                ) : setting === "Accessibility" ? (
                  <>
                    <label className="flex justify-between text-[12px]">
                      Reduced motion
                      <input
                        type="checkbox"
                        className="accent-primary"
                        defaultChecked
                      />
                    </label>
                    <label className="flex justify-between text-[12px]">
                      Enhanced focus indicators
                      <input
                        type="checkbox"
                        className="accent-primary"
                        defaultChecked
                      />
                    </label>
                    <label className="flex justify-between text-[12px]">
                      High-contrast status labels
                      <input
                        type="checkbox"
                        className="accent-primary"
                        defaultChecked
                      />
                    </label>
                    <div className="space-y-3">
                      {[
                        ["Command palette", "Ctrl + K"],
                        ["New work", "Ctrl + N"],
                        ["Add skill", "Ctrl + Shift + N"],
                        ["Pause employee", "Ctrl + P"],
                        ["Close dialog", "Esc"],
                      ].map(([label, shortcut]) => (
                        <div
                          key={label}
                          className="flex justify-between text-[12px]"
                        >
                          <span>{label}</span>
                          <kbd className="rounded border border-border bg-muted px-2 py-1 text-[10px]">
                            {shortcut}
                          </kbd>
                        </div>
                      ))}
                    </div>
                  </>
                ) : setting === "Performance" ? (
                  <>
                    <Meta label="Resource usage">
                      CPU 8% · Memory 842 MB · Backend connected
                    </Meta>
                    <label className="block text-[12px]">
                      Concurrent scheduled jobs
                      <select className={`${field} mt-2 max-w-sm`}>
                        <option>3 jobs</option>
                        <option>2 jobs</option>
                        <option>1 job</option>
                      </select>
                    </label>
                    <label className="flex justify-between text-[12px]">
                      Allow background work
                      <input
                        type="checkbox"
                        defaultChecked
                        className="accent-primary"
                      />
                    </label>
                    <Button onClick={() => setAdvanced(!advanced)}>
                      Advanced {advanced ? "−" : "+"}
                    </Button>
                    {advanced && (
                      <Meta label="Diagnostics level">
                        Standard · Local model status: Not integrated
                      </Meta>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-[12px] leading-6 text-muted-foreground">
                      Configure {setting.toLowerCase()} defaults for your
                      employee. Policy-controlled settings cannot override
                      protected execution authority.
                    </p>
                    <label className="block text-[12px]">
                      Default behavior
                      <select className={`${field} mt-2 max-w-lg`}>
                        <option>Follow manager preferences</option>
                        <option>Ask before changes</option>
                        <option>Use supervised workflow</option>
                      </select>
                    </label>
                    <label className="flex justify-between text-[12px]">
                      Require verification for updates
                      <input
                        type="checkbox"
                        checked
                        readOnly
                        className="accent-primary"
                      />
                    </label>
                    <label className="block text-[12px]">
                      Context-specific guidance
                      <textarea
                        className={`${field} mt-2 min-h-24`}
                        placeholder={`Add preferences for ${setting.toLowerCase()}…`}
                      />
                    </label>
                    <Button
                      onClick={() =>
                        go(
                          setting === "Applications"
                            ? "Applications"
                            : setting === "Learning"
                              ? "Learning"
                              : setting === "Diagnostics"
                                ? "Diagnostics"
                                : "Work",
                        )
                      }
                    >
                      Open {setting.toLowerCase()} workspace
                      <ArrowUpRight size={13} />
                    </Button>
                  </>
                )}
                <div className="flex justify-end border-t border-border pt-5">
                  <Button
                    main
                    onClick={() =>
                      notify(
                        `${setting} preferences saved for this prototype session.`,
                      )
                    }
                  >
                    Save preferences
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </>
    )
  }

  function InterfaceStates() {
    return <>
      {pageHeader("Interface states", "Reusable product states and empty-installation experiences. Design demonstration only.", <Button onClick={() => go("Developer Lab")}><FlaskConical size={13}/>Back to lab</Button>)}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><SectionTitle>Employee state variants</SectionTitle><div className="flex flex-wrap gap-3 px-5 pb-5">{["Offline", "Starting", "Ready", "Working", "Thinking", "Observing", "Waiting", "Recovering", "Replanning", "Needs Human", "Needs Approval", "Paused", "Blocked", "Stopping", "Error"].map(state => <button key={state} onClick={() => notify(`${state}: ${state === "Waiting" ? "Waiting for application to finish loading" : state === "Needs Human" ? "Customer identity is ambiguous" : state === "Recovering" ? "Trying an alternate safe route" : "Current state is visible without exposing private reasoning"}`)}><Status value={state}/></button>)}</div></Card>
        <Card><SectionTitle>Honest unknown states</SectionTitle><div className="grid grid-cols-2 gap-5 px-5 pb-5"><Meta label="Completed work">0 · Measured zero</Meta><Meta label="Pending approvals">None</Meta><Meta label="Unseen-case evidence">Insufficient evidence</Meta><Meta label="Application readiness">Unknown</Meta><Meta label="External integration">Not integrated</Meta><Meta label="Untested application"><Status value="Not Tested"/></Meta></div></Card>
        <Card className="p-8 text-center"><IconBox icon={GraduationCap} className="mx-auto mb-4 h-12 w-12 bg-accent text-primary"/><h3 className="text-[17px] font-semibold">Teach your first skill</h3><p className="mx-auto mt-2 max-w-xs text-[12px] leading-6 text-muted-foreground">No skills yet. Show your AI Employee how you work, then review what it learned.</p><div className="mt-5 flex justify-center gap-2"><Button main onClick={() => {setModal("Add Skill");setStep(1);}}>Add first skill</Button><Button onClick={() => {setModal("Onboarding");setStep(1);}}>Watch overview</Button></div></Card>
        <Empty title="No jobs yet" text="Assign your first goal. Your employee will plan safe steps, verify progress, and ask before consequential actions."/>
        <Card><SectionTitle>Loading state</SectionTitle><div role="status" aria-label="Loading work data" className="space-y-4 px-5 pb-5"><div className="h-5 w-1/3 rounded bg-muted"/><div className="h-3 w-2/3 rounded bg-muted"/>{[1,2,3].map(item => <div key={item} className="flex gap-3 border-t border-border pt-4"><div className="h-9 w-9 rounded bg-muted"/><div className="flex-1 space-y-2"><div className="h-3 w-2/3 rounded bg-muted"/><div className="h-2 w-1/3 rounded bg-muted"/></div></div>)}<p className="text-[11px] text-muted-foreground">Loading verified work state. Unknown values are not shown as zero.</p></div></Card>
        <Card><SectionTitle>Availability & error boundaries</SectionTitle><div className="space-y-3 px-5 pb-5"><Button className="w-full justify-start" onClick={() => {setOffline(true);go("Dashboard");}}><AlertTriangle size={14}/>Preview backend disconnected</Button><Button className="w-full justify-start" onClick={() => setDrawer("Memory unavailable")}><Brain size={14}/>Preview partial system degradation</Button><Button className="w-full justify-start" onClick={() => setDrawer("Generic error")}><CircleHelp size={14}/>Preview human-readable error</Button><Button className="w-full justify-start" onClick={() => setModal("Restart Recovery")}><RotateCcw size={14}/>Preview restored checkpoints</Button></div></Card>
        <Card><SectionTitle>Skill maturity & readiness</SectionTitle><div className="flex flex-wrap gap-3 px-5 pb-5">{["New", "Learning", "Practicing", "Needs Evidence", "Supervised Ready", "Certified", "Degraded", "Needs Retraining", "Archived", "Hypothesis", "Supported", "Verified", "Generalized"].map(state => <Status key={state} value={state}/>)}</div></Card>
        <Card><SectionTitle>Button variants</SectionTitle><div className="flex flex-wrap gap-3 px-5 pb-5"><Button main onClick={() => setModal("New Work")}>Primary action</Button><Button onClick={() => notify("Secondary action selected.")}>Secondary</Button><button onClick={() => setDrawer("Contextual help")} className="px-3 text-[12px] text-primary">Contextual action</button><Button className="border-red-200 text-red-600" onClick={() => setModal("Stop All Work")}>Danger action</Button><Button disabled>Unavailable</Button></div></Card>
      </div>
    </>
  }

  const commands = [
    "New Work",
    "Add Skill",
    "Start Learning",
    "Pause AI",
    "Resume AI",
    "Stop All Work",
    "Take Control",
    "Open Current Job",
    "Open Current Skill",
    "View Approvals",
    "View Problems",
    "View Waiting Jobs",
    "Search Knowledge",
    "Search Memory",
    "Open Applications",
    "Open Settings",
    "Open Diagnostics",
    "Preview Interface States",
  ]
  const runCommand = (value: string) => {
    setModal("")
    setCommand("")
    if (
      value === "New Work" ||
      value === "Add Skill" ||
      value === "Pause AI" ||
      value === "Stop All Work" ||
      value === "Take Control"
    ) {
      setModal(value)
      setStep(1)
    } else if (value === "Resume AI") {
      setEmployee("Working")
      notify(
        "Employee resumed. Current reality will be re-observed before acting.",
      )
    } else if (value === "Start Learning") startLearning()
    else
      go(
        ({
          "Open Current Job": "Job Detail",
          "Open Current Skill": "Skill Detail",
          "View Approvals": "Approvals",
          "View Problems": "Recovery",
          "View Waiting Jobs": "Work",
          "Search Knowledge": "Knowledge",
          "Search Memory": "Memory",
          "Open Applications": "Applications",
          "Open Settings": "Settings",
            "Open Diagnostics": "Diagnostics",
            "Preview Interface States": "Interface States",
        } as Record<string, string>)[value] || "Dashboard",
      )
  }
  const closeModal = () => {
    setModal("")
    setStep(1)
  }

  const modalContent = () => {
    if (modal === "Command Palette" || modal === "Global Search")
      return (
        <>
          <div className="flex items-center gap-3 border-b border-border p-4">
            <Search size={18} className="text-muted-foreground" />
            <input
              autoFocus
              className="flex-1 bg-transparent text-[14px] outline-none"
              placeholder={
                modal === "Global Search"
                  ? "Search jobs, skills, knowledge, memory…"
                  : "Type a command or search…"
              }
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault()
                  ;(event.currentTarget
                    .closest('[role="dialog"]')
                    ?.querySelector(
                      "[data-command]",
                    ) as HTMLButtonElement)?.focus()
                }
                if (event.key === "Enter") {
                  event.preventDefault()
                  const result = commands.find((item) =>
                    item.toLowerCase().includes(command.toLowerCase()),
                  )
                  if (result) runCommand(result)
                }
              }}
            />
            <kbd className="rounded border border-border px-1.5 py-1 text-[10px] text-muted-foreground">
              Esc
            </kbd>
          </div>
          <div className="max-h-[420px] overflow-auto p-2">
            <div className="px-3 py-2 text-[10px] font-medium tracking-[1px] text-muted-foreground">
              {command ? "MATCHING COMMANDS" : "RECENT & SUGGESTED"}
            </div>
            {commands
              .filter((item) =>
                item.toLowerCase().includes(command.toLowerCase()),
              )
              .map((item, index) => (
                <button
                  key={item}
                  data-command
                  onClick={() => runCommand(item)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault()
                      ;(event.currentTarget
                        .nextElementSibling as HTMLElement)?.focus()
                    }
                    if (event.key === "ArrowUp") {
                      event.preventDefault()
                      ;(event.currentTarget
                        .previousElementSibling as HTMLElement)?.focus()
                    }
                  }}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-[12px] hover:bg-accent focus:bg-accent focus:outline-none"
                >
                  <Command size={14} className="text-muted-foreground" />
                  <span className="flex-1">{item}</span>
                  {index < 2 && (
                    <kbd className="text-[10px] text-muted-foreground">
                      {index === 0 ? "Ctrl N" : "Ctrl Shift N"}
                    </kbd>
                  )}
                </button>
              ))}
            {command &&
              [
                ...jobs.map((job) => ({
                  name: job.name,
                  category: "Jobs",
                  action: () => openJob(job),
                })),
                ...skills.map((skill) => ({
                  name: skill.name,
                  category: "Skills",
                  action: () => openSkill(skill),
                })),
                {
                  name: "Missing delivery address",
                  category: "Knowledge",
                  action: () => {
                    go("Knowledge")
                    setDrawer("Missing delivery address")
                  },
                },
                {
                  name: "Read-only route for locked records",
                  category: "Memory",
                  action: () => go("Memory"),
                },
              ]
                .filter((item) =>
                  item.name.toLowerCase().includes(command.toLowerCase()),
                )
                .map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      setModal("")
                      item.action()
                    }}
                    className="flex w-full justify-between rounded p-3 text-left text-[12px] hover:bg-muted"
                  >
                    <span>{item.name}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {item.category}
                    </span>
                  </button>
                ))}
          </div>
          <div className="border-t border-border px-4 py-3 text-[10px] text-muted-foreground">
            ↑ ↓ Navigate <span className="mx-3">↵ Select</span> Esc Close
          </div>
        </>
      )
    if (modal === "Add Skill")
      return (
        <div className="p-6">
          <div className="mb-6 flex items-center gap-3 text-[11px]">
            {["Name your skill", "Learning source", "Begin learning"].map(
              (label, index) => (
                <span
                  className={`flex items-center gap-2 ${
                    step === index + 1
                      ? "font-medium text-primary"
                      : "text-muted-foreground"
                  }`}
                  key={label}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                      step >= index + 1 ? "bg-accent text-primary" : "bg-muted"
                    }`}
                  >
                    {index + 1}
                  </span>
                  {label}
                  {index < 2 && <ChevronRight size={12} />}
                </span>
              ),
            )}
          </div>
          {step === 1 ? (
            <div className="space-y-5">
              <p className="text-[13px] leading-6 text-muted-foreground">
                Give your employee a real work skill, then show how it should be
                done.
              </p>
              <label className="block text-[12px] font-medium">
                Skill name <span className="text-red-500">*</span>
                <input
                  autoFocus
                  className={`${field} mt-2`}
                  placeholder="e.g. Customer Order Processing"
                  value={skillName}
                  onChange={(event) => setSkillName(event.target.value)}
                />
              </label>
              <label className="block text-[12px] font-medium">
                Description
                <textarea
                  className={`${field} mt-2 min-h-20`}
                  placeholder="What does successful work look like?"
                  value={skillDescription}
                  onChange={(event) => setSkillDescription(event.target.value)}
                />
              </label>
              <label className="block text-[12px]">
                Category{" "}
                <span className="text-muted-foreground">· Optional</span>
                <select className={`${field} mt-2`}>
                  <option>Operations</option>
                  <option>Data & reporting</option>
                  <option>Communication</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
          ) : step === 2 ? (
            <div>
              <p className="mb-4 text-[13px] font-medium">
                How should your employee learn?
              </p>
              {[
                [
                  "Watch me perform the work",
                  "Live observation identifies actions, intent, branches, and noise.",
                  Eye,
                ],
                [
                  "Upload tutorial video",
                  "Extract proposed workflows, then review and verify them.",
                  Video,
                ],
                [
                  "Give written instructions",
                  "Explain goals, rules, conditions, exceptions, and recovery.",
                  FileText,
                ],
                [
                  "Combine learning sources",
                  "Build evidence from demonstrations, videos, and explanations.",
                  GitBranch,
                ],
              ].map(([title, description, Icon]) => {
                const SourceIcon = Icon as LucideIcon
                return (
                  <button
                    key={title as string}
                    onClick={() => setSource(title as string)}
                    className={`mb-3 flex w-full items-start gap-3 rounded-lg border p-4 text-left ${
                      source === title
                        ? "border-primary bg-accent/60"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <SourceIcon size={19} className="mt-0.5 text-primary" />
                    <div className="flex-1">
                      <p className="text-[12px] font-semibold">
                        {title as string}
                      </p>
                      <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                        {description as string}
                      </p>
                    </div>
                    {source === title && (
                      <CheckCircle2 size={15} className="text-primary" />
                    )}
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <IconBox
                  icon={GraduationCap}
                  className="bg-accent text-primary"
                />
                <div>
                  <h3 className="text-[16px] font-semibold">{skillName}</h3>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {source}
                  </p>
                </div>
              </div>
              <div className="rounded-md bg-muted p-4 text-[12px] leading-7">
                Ava will observe your work, filter irrelevant actions, and
                propose a skill model. Stop learning when your demonstration is
                complete, then review what it learned.
              </div>
              <p className="text-[11px] text-muted-foreground">
                <Shield size={13} className="mr-1 inline" />
                Learning mode observes. It does not perform consequential
                actions.
              </p>
            </div>
          )}
          <div className="mt-6 flex justify-between border-t border-border pt-5">
            <Button
              onClick={() => (step === 1 ? closeModal() : setStep(step - 1))}
            >
              {step === 1 ? "Cancel" : "Back"}
            </Button>
            <Button
              main
              disabled={step === 1 && !skillName.trim()}
              onClick={() => (step < 3 ? setStep(step + 1) : newSkill())}
            >
              {step === 3 ? (
                <>
                  <Eye size={14} />
                  Start learning
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight size={14} />
                </>
              )}
            </Button>
          </div>
        </div>
      )
    if (modal === "New Work")
      return (
        <div className="space-y-5 p-6">
          <p className="text-[12px] text-muted-foreground">
            Assign a goal in your own words. Ava will prepare a safe plan.
          </p>
          <label className="block text-[12px] font-medium">
            What would you like your employee to do?
            <textarea
              autoFocus
              className={`${field} mt-2 min-h-32`}
              value={assignment}
              onChange={(event) => setAssignment(event.target.value)}
              placeholder="Review today's customer orders, update the spreadsheet, prepare a summary, and ask before final submission."
            />
          </label>
          <label className="block text-[12px]">
            Preferred skill
            <select
              className={`${field} mt-2`}
              value={selectedSkill.name}
              onChange={(event) =>
                setSelectedSkill(
                  skills.find((skill) => skill.name === event.target.value) ||
                    skills[0],
                )
              }
            >
              {skills.map((skill) => (
                <option key={skill.name}>{skill.name}</option>
              ))}
              <option>General reasoning · supervised exploration</option>
            </select>
          </label>
          <button
            onClick={() => setAdvanced(!advanced)}
            className="flex items-center gap-2 text-[12px] text-muted-foreground"
          >
            <ChevronDown size={13} className={advanced ? "rotate-180" : ""} />
            Advanced options
          </button>
          {advanced && (
            <div className="grid grid-cols-2 gap-4 rounded border border-border bg-muted/30 p-4">
              <label className="text-[11px]">
                Priority
                <select className={`${field} mt-2`}>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </label>
              <label className="text-[11px]">
                Deadline
                <input type="datetime-local" className={`${field} mt-2`} />
              </label>
              <label className="col-span-2 text-[11px]">
                Allowed applications
                <input
                  className={`${field} mt-2`}
                  placeholder="Order Management, Excel"
                />
              </label>
              <label className="col-span-2 text-[11px]">
                Files / resources
                <input type="file" multiple className={`${field} mt-2`} />
              </label>
              <label className="text-[11px]">
                Autonomy
                <select className={`${field} mt-2`}>
                  <option>Supervised</option>
                  <option>Read-only</option>
                  <option>Observe only</option>
                </select>
              </label>
              <label className="text-[11px]">
                Approval requirement
                <select className={`${field} mt-2`}>
                  <option>All consequential actions</option>
                  <option>Every action</option>
                </select>
              </label>
            </div>
          )}
          <div className="rounded bg-accent p-3 text-[11px] text-primary">
            <ShieldCheck size={13} className="mr-2 inline" />
            Final submission and consequential actions remain approval-gated.
          </div>
          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button onClick={closeModal}>Cancel</Button>
            <Button main disabled={!assignment.trim()} onClick={createWork}>
              Create work
              <ArrowRight size={13} />
            </Button>
          </div>
        </div>
      )
    if (modal === "Approval Detail")
      return (
        <div className="p-5">
          {approvalCard(true)}
          <button
            className="mt-4 text-[11px] text-muted-foreground"
            onClick={() => {
              setApprovalStatus("Invalidated")
              notify(
                "Context changed. Previous approval invalidated; a fresh review is required.",
              )
            }}
          >
            Prototype: simulate a context change
          </button>
        </div>
      )
    if (modal === "Needs Human")
      return (
        <div className="space-y-5 p-6">
          <div className="flex items-center gap-3">
            <IconBox icon={UserRound} className="bg-amber-50 text-amber-700" />
            <div>
              <h3 className="text-[15px] font-semibold">
                Customer identity does not match
              </h3>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Consequential progress has stopped.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 rounded border border-border bg-muted/30 p-4">
            <Meta label="Expected entity">Customer C1041 · Jordan Lee</Meta>
            <Meta label="Observed entity">
              <span className="text-amber-700">Customer C1047 · Jamie Lin</span>
            </Meta>
          </div>
          <p className="text-[12px] leading-6 text-muted-foreground">
            Ava cannot safely continue until you confirm the correct record.
            Identity is verified again after any human change.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              main
              onClick={() => {
                setLiveState("Working")
                closeModal()
                notify(
                  "Prototype: correct identity confirmed, re-observed, and verified before resume.",
                )
              }}
            >
              Choose correct record
            </Button>
            <Button onClick={() => setModal("Take Control")}>
              Take control
            </Button>
            <Button
              onClick={() => {
                updateJob("Paused")
                closeModal()
              }}
            >
              Cancel job
            </Button>
          </div>
        </div>
      )
    if (modal === "Authentication Required")
      return (
        <div className="space-y-5 p-6">
          <IconBox icon={LockKeyhole} className="bg-amber-50 text-amber-700" />
          <h3 className="text-[16px] font-semibold">
            Please complete authentication manually
          </h3>
          <p className="text-[12px] leading-7 text-muted-foreground">
            Ava is waiting. Passwords, OTP, and MFA are human-only. Sensitive
            input is not recorded as knowledge or memory.
          </p>
          <Button main onClick={() => setModal("Take Control")}>
            Take control
          </Button>
          <Button
            onClick={() => {
              closeModal()
              setEmployee("Working")
              notify(
                "Prototype: authentication completed by human. Session re-observed before resume.",
              )
            }}
          >
            I've authenticated — resume AI
          </Button>
        </div>
      )
    if (modal === "Onboarding") {
      const titles = [
        "Welcome to AI Employee",
        "Name your employee",
        "Understand work modes",
        "Choose work folders",
        "Review permissions",
        "Create your first skill",
        "Teach it",
        "Review learning competence",
        "Run supervised work",
        "Review the result",
        "Enable eligible autonomy",
      ]
      return (
        <div className="space-y-5 p-6">
          <div className="text-[10px] font-medium tracking-[1px] text-muted-foreground">
            GETTING STARTED · {step} OF 11
          </div>
          <h3 className="text-[22px] font-semibold">{titles[step - 1]}</h3>
          <p className="text-[13px] leading-7 text-muted-foreground">
            {
              [
                "Teach, manage, and supervise a capable digital employee. You remain in control of consequential actions.",
                "Give your employee a display name. Its underlying identity stays persistent.",
                "Observe, recommend, supervised, and eligible autonomy. Begin with supervision.",
                "Choose work resources without granting access to everything.",
                "Read-only access first. Credentials are always entered by you.",
                "Name one concrete work skill. Small, well-defined skills are easier to verify.",
                "Demonstrate work, upload a tutorial, or explain the process in writing.",
                "Learning competence measures evidence, not how many clicks were recorded.",
                "Practice with oversight. Every meaningful action needs verification.",
                "Inspect the evidence, exceptions, and safety gates before trusting the result.",
                "Enable only certified scopes. Final submissions remain approval-gated.",
              ][step - 1]
            }
          </p>
          {step === 2 && (
            <input
              className={field}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          )}
          <div className="rounded bg-accent p-4 text-[12px] text-primary">
            <ShieldCheck size={16} className="mr-2 inline" />
            Human authority. Verified progress. Honest uncertainty.
          </div>
          <div className="flex justify-between">
            <Button onClick={closeModal}>Explore first</Button>
            <Button
              main
              onClick={() =>
                step < 11
                  ? setStep(step + 1)
                  : (closeModal(), setModal("Add Skill"), setStep(1))
              }
            >
              {step === 11 ? "Create first skill" : "Continue"}
              <ArrowRight size={13} />
            </Button>
          </div>
        </div>
      )
    }
    if (modal === "Restart Recovery")
      return (
        <div className="space-y-5 p-6">
          <h3 className="text-[16px] font-semibold">Employee state restored</h3>
          <p className="text-[12px] text-muted-foreground">
            Jobs were not blindly restarted from step one.
          </p>
          {[
            "5 jobs restored",
            "Active job checkpoint loaded",
            "2 waiting jobs restored",
            "8 verified requirements preserved",
            "Current identity will be re-observed",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[12px]">
              <CheckCircle2 size={15} className="text-primary" />
              {item}
            </div>
          ))}
          <div className="rounded border border-border bg-muted/40 p-4">
            <Meta label="Resume at first unmet requirement">
              Confirm delivery details · Customer C1041
            </Meta>
          </div>
          <Button
            main
            onClick={() => {
              closeModal()
              go("Live Work")
              notify(
                "Resume point verified. Continuing from the first unmet requirement.",
              )
            }}
          >
            Review & resume
          </Button>
        </div>
      )
    return (
      <div className="space-y-5 p-6">
        <IconBox
          icon={
            modal === "Stop All Work"
              ? AlertTriangle
              : modal === "Take Control"
                ? UserRound
                : ShieldCheck
          }
          className={
            modal === "Stop All Work"
              ? "bg-red-50 text-red-600"
              : "bg-accent text-primary"
          }
        />
        <p className="text-[13px] leading-7 text-muted-foreground">
          {modal === "Pause AI"
            ? "Prevent Ava from starting further actions. Job state and verified progress are preserved. You can resume after re-observation."
            : modal === "Stop All Work"
              ? "Safely terminate active work and prevent new physical actions. Verified checkpoints and audit history remain available. This is different from pausing."
              : modal === "Take Control"
                ? "Ava will stop physical actions while you work. Observations of sensitive input are excluded. Resume only when you are ready for the employee to re-observe current reality."
                : modal === "Promote Skill Update"
                  ? "Promote the verified read-only recovery pattern to Customer Order Processing v2.5? Evidence: 3 successful recoveries. Scope: locked records only. Failed attempts are excluded."
                  : modal === "Rollback Skill"
                    ? "Restore the previous skill model? Existing evidence and audit history remain. Immutable safety policies cannot be rolled back."
                    : modal === "Change Autonomy"
                      ? `Proposed scope: ${source}. Mode changes are audited and apply only to eligible capabilities. Protected policies remain locked.`
                      : `Review this ${modal.toLowerCase()} action before confirming. This change is recorded in the audit history.`}
        </p>
        <div className="rounded-md border border-border bg-muted/30 p-4">
          <div className="grid grid-cols-2 gap-4">
            <Meta label="Initiated by">Alex Morgan · Manager</Meta>
            <Meta label="Context">
              {modal === "Promote Skill Update"
                ? selectedSkill.name
                : selectedJob.name}
            </Meta>
            <Meta label="Entity">Customer C1041</Meta>
            <Meta label="Evidence">Last verified checkpoint · 10:49 AM</Meta>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button onClick={closeModal}>Cancel</Button>
          <Button
            main
            className={
              modal === "Stop All Work"
                ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                : ""
            }
            onClick={() => {
              if (modal === "Pause AI") setEmployee("Paused")
              if (modal === "Stop All Work") {
                setEmployee("Stopped")
                setJobs((current) =>
                  current.map((job) =>
                    job.status === "Working"
                      ? {
                          ...job,
                          status: "Paused",
                          detail: "Safely stopped · checkpoint preserved",
                        }
                      : job,
                  ),
                )
              }
              if (modal === "Take Control") setEmployee("Human control")
              if (modal === "Stop Job") updateJob("Paused")
              if (modal === "Change Autonomy" && ["Observe Only", "Recommend", "Supervised", "Autonomous Read-Only", "Autonomous Low-Risk"].includes(source)) setAutonomy(source)
              if (modal === "Archive Skill") {
                setSkills(current => current.filter(skill => skill.name !== selectedSkill.name))
                go("Skills")
              }
              if (modal === "Promote Skill Update") {
                setSelectedSkill((current) => ({ ...current, competence: 89 }))
                setSkills((current) =>
                  current.map((skill) =>
                    skill.name === selectedSkill.name
                      ? { ...skill, competence: 89 }
                      : skill,
                  ),
                )
              }
              notify(
                modal === "Take Control"
                  ? "You have control. AI physical actions are disabled until you resume."
                  : `${modal} confirmed. Action recorded in prototype audit.`,
              )
              closeModal()
            }}
          >
            {" "}
            {modal === "Pause AI"
              ? "Pause employee"
              : modal === "Stop All Work"
                ? "Stop all work"
                : modal === "Take Control"
                  ? "Take control"
                  : "Confirm change"}
          </Button>
        </div>
      </div>
    )
  }

  const drawerContent = () => {
    if (drawer === "Notifications")
      return (
        <div className="space-y-5">
          <p className="text-[10px] font-medium tracking-[1px] text-muted-foreground">
            NEEDS ACTION
          </p>
          {[
            "Refund submission needs approval",
            "Customer identity needs confirmation",
          ].map((item, index) => (
            <button
              key={item}
              onClick={() => {
                setDrawer("")
                setModal(index === 0 ? "Approval Detail" : "Needs Human")
              }}
              className="w-full rounded border border-border p-4 text-left"
            >
              <Status
                value={index === 0 ? "Needs Approval" : "Needs Human"}
                small
              />
              <p className="mt-2 text-[12px] font-medium">{item}</p>
              <p className="mt-1 text-[10px] text-muted-foreground">
                Customer Order Review · 2 minutes ago
              </p>
            </button>
          ))}
          <p className="text-[10px] font-medium tracking-[1px] text-muted-foreground">
            WORK & LEARNING
          </p>
          {[
            "Supplier job resumed",
            "Skill competence reached 91%",
            "Recovery verified: original goal resumed",
          ].map((item) => (
            <button
              key={item}
              onClick={() => go(item.includes("Skill") ? "Skills" : "Recovery")}
              className="block w-full border-b border-border py-3 text-left text-[12px]"
            >
              {item}
              <p className="mt-2 text-[10px] text-muted-foreground">
                Today · Evidence available
              </p>
            </button>
          ))}
        </div>
      )
    if (drawer === "Job actions")
      return (
        <div className="space-y-3">
          <h3 className="mb-4 text-[14px] font-semibold">{selectedJob.name}</h3>
          {[
            "Open job",
            "Pause",
            "Resume",
            "Change priority",
            "View activity",
            "Stop",
          ].map((item) => (
            <button
              key={item}
              onClick={() => {
                if (item === "Open job") go("Job Detail")
                else if (item === "View activity") go("Activity")
                else if (item === "Change priority")
                  setDrawer("Change priority")
                else if (item === "Stop") {
                  setDrawer("")
                  setModal("Stop Job")
                } else updateJob(item === "Pause" ? "Paused" : "Working")
              }}
              className="flex w-full items-center justify-between rounded border border-border p-3 text-left text-[12px] hover:bg-muted"
            >
              {item}
              <ChevronRight size={13} />
            </button>
          ))}
        </div>
      )
    if (drawer === "Change priority")
      return (
        <div className="space-y-3">
          <p className="text-[12px] leading-6 text-muted-foreground">
            Priority affects scheduling, not permission to bypass safety.
          </p>
          {["High", "Normal", "Low"].map((value) => (
            <Button
              key={value}
              className="w-full"
              onClick={() => {
                setSelectedJob((current) => ({ ...current, priority: value }))
                setJobs((current) =>
                  current.map((job) =>
                    job.name === selectedJob.name
                      ? { ...job, priority: value }
                      : job,
                  ),
                )
                setDrawer("")
                notify(`Priority changed to ${value}.`)
              }}
            >
              {value}
            </Button>
          ))}
        </div>
      )
    if (drawer === "Live observation")
      return (
        <div className="space-y-5">
          <Status value="Grounded observation" />
          <div className="space-y-5">
            {[
              ["Application", "Order Management"],
              ["Window", "Order validation #ORD-2084"],
              ["Screen state", "Ready & stable"],
              ["Entity", "Customer C1041 · identity verified"],
              [
                "Detected semantic targets",
                "Customer profile, validation panel, order value",
              ],
              ["Relevant text", "Delivery details incomplete"],
              ["Confidence", "96%"],
              ["Observation age", "320 ms"],
              ["Foreground", "Yes"],
              ["Authority", "Phase 2.15 Final Physical Execution Authority"],
            ].map(([label, value]) => (
              <Meta key={label} label={label}>
                {value}
              </Meta>
            ))}
          </div>
          <div className="rounded bg-accent p-4 text-[11px] leading-6 text-primary">
            Semantic target → live geometry → temporary action point → act →
            verify. Coordinates are implementation details, not durable
            knowledge.
          </div>
        </div>
      )
    if (drawer === "Why this job now?")
      return (
        <div className="space-y-5">
          <Status value="Evidence-based scheduling" />
          <h3 className="text-[15px] font-semibold">
            Customer Order Review is the next eligible job
          </h3>
          <p className="text-[12px] leading-7 text-muted-foreground">
            Supplier Report is waiting for external information. Customer Order
            Review has the highest priority, a noon deadline, and a ready
            application.
          </p>
          <div className="space-y-4">
            <Meta label="Preserved work">
              Supplier Report checkpoint · 41% verified
            </Meta>
            <Meta label="Dependencies">
              Customer data available · Skill supervised-ready
            </Meta>
            <Meta label="Return condition">
              Supplier response received and verified
            </Meta>
          </div>
          <p className="rounded bg-muted p-4 text-[11px] leading-6">
            This is a concise scheduling explanation, not private
            chain-of-thought.
          </p>
        </div>
      )
    if (drawer === "What does competence mean?")
      return (
        <div className="space-y-4">
          <p className="text-[13px] leading-7">
            87% means the available evidence supports this skill across tested
            dimensions. It is not a guarantee or the percentage of a video
            watched.
          </p>
          <p className="text-[12px] leading-7 text-muted-foreground">
            Demonstrations establish hypotheses. Supervised practice, unseen
            evaluations, verified executions, and calibrated uncertainty
            establish reliability. Missing evidence is shown as unknown, not 0%.
          </p>
          <p className="text-[12px] leading-7 text-muted-foreground">
            Readiness is scope-specific. A high overall percentage does not
            bypass approval requirements or certify untested exceptions.
          </p>
          <Button onClick={() => go("Targeted Learning")}>
            What should I teach next?
          </Button>
        </div>
      )
    if (
      /correction|mistake|Explain why|proposal|Correct:|Modify instruction/.test(
        drawer,
      ) &&
      !/Transfer/.test(drawer)
    )
      return (
        <div className="space-y-5">
          <p className="text-[12px] leading-7 text-muted-foreground">
            Explain the intended behavior. Ava's interpretation remains a
            proposal until you confirm scope and collect verified evidence.
          </p>
          <textarea
            className={`${field} min-h-32`}
            placeholder="For this case, use the customer profile address before asking me…"
          />
          <label className="block text-[12px]">
            Scope
            <select className={`${field} mt-2`}>
              <option>This action only</option>
              <option>This job</option>
              <option>This context</option>
              <option>This skill</option>
              <option>General preference</option>
            </select>
          </label>
          <div className="rounded border border-border bg-muted/40 p-4">
            <p className="text-[11px] font-semibold">Proposed interpretation</p>
            <p className="mt-2 text-[12px] leading-7">
              If delivery address is missing, inspect the verified customer
              profile before escalation. Scope does not silently become global.
            </p>
            <Status value="Hypothesis" small />
          </div>
          <Button
            main
            onClick={() => {
              setDrawer("")
              notify(
                "Scoped correction saved as a proposal. Durable promotion requires verification.",
              )
            }}
          >
            Confirm scoped proposal
          </Button>
          <Button onClick={() => go("Evaluation")}>Teach and verify</Button>
        </div>
      )
    if (drawer.includes("duplicate supplier"))
      return (
        <div className="space-y-5">
          <Status value="Knowledge gap" />
          <Meta label="Skill">Supplier Entry</Meta>
          <Meta label="Missing knowledge">
            No verified recovery for duplicate supplier ID
          </Meta>
          <Meta label="Evidence">2 unresolved cases</Meta>
          <Meta label="Recommended">Collect a supervised demonstration</Meta>
          <Button main onClick={() => go("Live Learning")}>
            Teach now
          </Button>
          <Button
            onClick={() =>
              notify(
                "Training task created. Gap remains open until verified evidence exists.",
              )
            }
          >
            Create training task
          </Button>
        </div>
      )
    if (drawer.includes("International address priority"))
      return (
        <div className="space-y-5">
          <Status value="Conflicted" />
          <Meta label="Rule A">
            Use customer profile address · Human explanation
          </Meta>
          <Meta label="Rule B">
            Use shipping-order address · Verified execution
          </Meta>
          <Meta label="Context conflict">International orders</Meta>
          <Meta label="Evidence">2 sources · both scoped differently</Meta>
          <Button
            main
            onClick={() => setDrawer("Context-specific rule proposal")}
          >
            Create context-specific rule
          </Button>
          <Button
            onClick={() =>
              notify(
                "Conflict remains unresolved. Ava will ask a human before affected work.",
              )
            }
          >
            Keep unresolved
          </Button>
        </div>
      )
    if (drawer.includes("Validation-before-update"))
      return (
        <div className="space-y-5">
          <Status value="Transfer proposal" />
          <Meta label="Source skill">Customer Order Processing</Meta>
          <Meta label="Target skill">Supplier Order Processing</Meta>
          <Meta label="Reusable pattern">
            Validation before updating a record
          </Meta>
          <Meta label="Confidence">High, but target context is unverified</Meta>
          <Button
            onClick={() =>
              notify(
                "Transfer enabled in shadow mode only. No target behavior changed.",
              )
            }
          >
            Use in shadow
          </Button>
          <Button main onClick={() => go("Evaluation")}>
            Test transfer
          </Button>
          <Button onClick={() => notify("Transfer proposal rejected.")}>
            Reject
          </Button>
        </div>
      )
    if (drawer.startsWith("Application:") || drawer === "Application UI drift")
      return (
        <div className="space-y-5">
          <Status
            value={
              drawer === "Application UI drift" ? "Rediscovering" : "Partial"
            }
          />
          {[
            ["Application", drawer.split(": ")[1] || "Excel"],
            ["Known screens", "8 semantic workspaces"],
            ["Known controls", "Open record, validation, save, filter"],
            ["Successful / failed operations", "124 verified / 3 unresolved"],
            ["Current readiness", "Ready & stable"],
            ["UI drift", "Known validation control changed"],
            ["Old understanding", "Validation in toolbar"],
            ["Current observation", "Validation in contextual ribbon"],
            [
              "Employee response",
              "Semantic target rediscovery; verify before acting",
            ],
            ["Related skills", "Spreadsheet Analysis, Report Preparation"],
          ].map(([label, value]) => (
            <Meta key={label} label={label}>
              {value}
            </Meta>
          ))}
          <Button
            onClick={() =>
              notify(
                "Application reverification requested. Unverified controls remain supervised.",
              )
            }
          >
            Reverify application
          </Button>
        </div>
      )
    if (drawer.includes("layout behavior"))
      return (
        <div className="space-y-5">
          <Status value="Stale" />
          <h3 className="text-[15px] font-semibold">
            Knowledge may be outdated
          </h3>
          <Meta label="Memory type">Application behavior</Meta>
          <Meta label="Source">Verified work experience</Meta>
          <Meta label="Scope">
            Order Management · Customer Order Processing
          </Meta>
          <Meta label="Last verified">92 days ago</Meta>
          <Meta label="Last used">Yesterday</Meta>
          <Meta label="Provenance">12 verified executions · Audit linked</Meta>
          <Button
            main
            onClick={() =>
              notify(
                "Reverification queued. Stale knowledge will not be treated as certain.",
              )
            }
          >
            Reverify
          </Button>
          <Button
            onClick={() =>
              notify(
                "Marked use-carefully. Live observations must confirm the behavior.",
              )
            }
          >
            Use carefully
          </Button>
          <Button
            onClick={() => notify("Memory marked obsolete; history preserved.")}
          >
            Mark obsolete
          </Button>
        </div>
      )
    if (
      drawer === "Memory unavailable" ||
      drawer === "Generic error" ||
      drawer === "Audit verification failed"
    )
      return (
        <div className="space-y-5">
          <Status
            value={drawer === "Generic error" ? "Error" : "Attention required"}
          />
          <p className="text-[13px] leading-7">
            {drawer === "Memory unavailable"
              ? "New work may continue, but long-term memory retrieval is degraded. Ava will use verified skill knowledge and ask when context is missing."
              : drawer === "Audit verification failed"
                ? "Audit integrity could not be verified for one job scope. Consequential execution is paused pending review."
                : "The requested resource could not be opened. Verified work has been preserved."}
          </p>
          <Meta label="Diagnostic ID">AE-2048-OBS</Meta>
          <Meta label="Recommended action">
            Retry the affected subsystem. Do not restart verified work.
          </Meta>
          <Button
            main
            onClick={() => notify("Safe retry requested in the prototype.")}
          >
            Retry safely
          </Button>
          <Button onClick={() => go("Diagnostics")}>Open diagnostics</Button>
        </div>
      )
    if (drawer === "Repeated approach detected")
      return (
        <div className="space-y-5">
          <Status value="Needs Human" />
          <h3 className="text-[15px] font-semibold">
            The employee stopped repeating a failed method
          </h3>
          <Meta label="Attempts">3 · Retry budget exhausted</Meta>
          <Meta label="Methods tried">
            Re-observation, read-only navigation, alternate workspace
          </Meta>
          <Meta label="Why strategy changed">
            No new evidence supports another identical attempt
          </Meta>
          <Button
            onClick={() => {
              setLiveState("Waiting")
              setDrawer("")
              go("Live Work")
            }}
          >
            Wait for condition
          </Button>
          <Button
            onClick={() => {
              setDrawer("")
              setModal("Needs Human")
            }}
          >
            Ask human
          </Button>
          <Button onClick={() => go("Work")}>Switch eligible job</Button>
        </div>
      )
    if (drawer === "View options" || drawer.includes("filters"))
      return (
        <div className="space-y-5">
          <label className="block text-[12px]">
            Density
            <select
              className={`${field} mt-2`}
              value={density}
              onChange={(event) => setDensity(event.target.value)}
            >
              <option>Comfortable</option>
              <option>Compact</option>
            </select>
          </label>
          <h3 className="text-[12px] font-semibold">Visible columns</h3>
          {[
            "Status",
            "Progress",
            "Priority",
            "Deadline",
            "Assigned skill",
            "Last updated",
          ].map((item) => (
            <label className="flex justify-between text-[12px]" key={item}>
              {item}
              <input
                type="checkbox"
                defaultChecked
                className="accent-primary"
              />
            </label>
          ))}
          <Button
            main
            onClick={() => {
              setDrawer("")
              notify("View preferences saved for this prototype session.")
            }}
          >
            Apply view
          </Button>
        </div>
      )
    return (
      <div className="space-y-5">
        <Status value={drawer.includes("policy") ? "Protected" : "Verified"} />
        <p className="text-[13px] leading-7">
          {drawer.includes("policy")
            ? "This boundary is enforced by the protected execution authority. Higher reasoning and learning layers cannot override it."
            : "This item is supported by scoped evidence. Its provenance and verification history remain inspectable."}
        </p>
        <div className="space-y-5">
          <Meta label="Scope">Customer Order Processing</Meta>
          <Meta label="Source provenance">
            Human demonstration & verified work
          </Meta>
          <Meta label="Evidence">
            3 verified cases · No unresolved conflict
          </Meta>
          <Meta label="Last verified">Today, 10:46 AM</Meta>
          <Meta label="Related job">Customer Order Review</Meta>
          <Meta label="Confidence">Supported within the observed context</Meta>
        </div>
        <div className="rounded border border-border bg-muted/30 p-4 text-[11px] leading-6 text-muted-foreground">
          Technical metadata is available in diagnostics. Private
          chain-of-thought, secret credentials, and model scratchpads are never
          displayed.
        </div>
        <Button onClick={() => go("Activity")}>
          View linked evidence
          <ArrowUpRight size={13} />
        </Button>
      </div>
    )
  }

  const content = () => {
    switch (page) {
      case "Dashboard":
        return Dashboard()
      case "Work":
        return Work()
      case "Job Detail":
        return JobDetail()
      case "Live Work":
        return LiveWork()
      case "Skills":
        return Skills()
      case "Skill Detail":
        return SkillDetail()
      case "Learning":
        return LearningHub({})
      case "Live Learning":
        return LiveLearning()
      case "Learning Review":
        return LearningReview()
      case "Targeted Learning":
        return TargetedLearning({})
      case "Video Learning":
        return VideoLearning()
      case "Written Instructions":
        return WrittenInstructions()
      case "Evaluation":
        return Evaluation()
      case "Chat":
      case "Skill Chat":
        return Chat()
      case "Approvals":
        return Approvals()
      case "Activity":
        return ActivityPage()
      case "Recovery":
        return Recovery({})
      case "Knowledge":
        return Knowledge()
      case "Memory":
        return Memory()
      case "Applications":
        return Applications()
      case "Reports":
        return Reports()
      case "Safety & Autonomy":
        return Safety()
      case "System Health":
        return Health()
      case "Diagnostics":
      case "Developer Lab":
        return Diagnostics()
      case "Settings":
        return SettingsPage()
      case "Interface States":
        return InterfaceStates()
      default:
        return (
          <>
            {pageHeader("Page not found", "This workspace is not available.")}
            <Button onClick={() => go("Dashboard")}>Return to dashboard</Button>
          </>
        )
    }
  }
  const activeNav =
    page === "Job Detail"
      ? "Work"
      : [
            "Skill Detail",
            "Skill Chat",
            "Evaluation",
            "Targeted Learning",
          ].includes(page)
        ? "Skills"
        : [
              "Live Learning",
              "Learning Review",
              "Video Learning",
              "Written Instructions",
            ].includes(page)
          ? "Learning"
          : page

  return (
    <div
      className={`flex h-screen min-h-[600px] flex-col overflow-hidden bg-background text-foreground ${
        density === "Compact" ? "text-[11px]" : "text-[13px]"
      }`}
    >
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-border bg-sidebar px-4 text-[10px] text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="flex h-4 w-4 items-center justify-center rounded bg-primary text-primary-foreground">
            <BriefcaseBusiness size={10} />
          </div>
          <span className="font-medium text-foreground">AI Employee</span>
          <span className="ml-3 hidden sm:inline">Alex's workspace</span>
        </div>
        <div className="flex h-full items-center">
          <span className="mr-8 text-[9px] tracking-[.7px]">
            DESIGN PREVIEW
          </span>
          <button
            aria-label="Compact window"
            onClick={() => setCollapsed(true)}
            className="px-4 py-2 hover:bg-muted"
          >
            <Minus size={11} />
          </button>
          <button
            aria-label="Expand navigation"
            onClick={() => setCollapsed(false)}
            className="px-4 py-2 hover:bg-muted"
          >
            <Maximize2 size={10} />
          </button>
          <button
            aria-label="About this preview"
            onClick={() => {
              setSetting("About")
              go("Settings")
            }}
            className="px-4 py-2 hover:bg-red-100 hover:text-red-700"
          >
            <X size={12} />
          </button>
        </div>
      </div>
      <div className="flex min-h-0 flex-1">
        <aside
          className={`${
            collapsed ? "w-[68px]" : "w-[214px]"
          } hidden shrink-0 flex-col border-r border-border bg-sidebar transition-[width] duration-150 motion-reduce:transition-none md:flex`}
        >
          <button
            onClick={() => go("Dashboard")}
            className={`flex h-[67px] shrink-0 items-center gap-2.5 ${
              collapsed ? "justify-center" : "px-5"
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-primary text-primary-foreground">
              <BriefcaseBusiness size={18} strokeWidth={1.6} />
            </span>
            {!collapsed && (
              <span className="text-[16px] font-semibold tracking-[-.3px]">
                AI Employee
              </span>
            )}
          </button>
          <button
            onClick={() => {
              setSetting("Employee")
              go("Settings")
            }}
            className={`mx-3 mb-4 flex items-center gap-2.5 rounded-lg border border-border bg-card p-2.5 ${
              collapsed ? "justify-center px-1" : ""
            }`}
          >
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#e7ded2] text-[12px] font-semibold text-[#75634d]">
              Av
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-primary" />
            </div>
            {!collapsed && (
              <>
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[12px] font-semibold">{name}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    Operations employee
                  </p>
                </div>
                <ChevronDown size={12} className="text-muted-foreground" />
              </>
            )}
          </button>
          <nav
            aria-label="Main navigation"
            className="min-h-0 flex-1 overflow-y-auto px-3 pb-3"
          >
            {navGroups.map((group) => (
              <div key={group.label} className={group.label ? "mt-5" : ""}>
                {group.label && !collapsed && (
                  <div className="mb-2 px-2.5 text-[9px] font-semibold tracking-[1.3px] text-muted-foreground">
                    {group.label}
                  </div>
                )}
                {group.items.map(([label, Icon]) => (
                  <button
                    key={label}
                    title={collapsed ? label : undefined}
                    onClick={() => go(label)}
                    className={`mb-0.5 flex h-[35px] w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[12px] transition-colors ${
                      activeNav === label
                        ? "bg-[#e0eae4] font-semibold text-[#28634e] dark:bg-accent dark:text-primary"
                        : "text-[#69717b] hover:bg-border/60 dark:text-muted-foreground"
                    } ${collapsed ? "justify-center" : ""}`}
                  >
                    <Icon
                      size={16}
                      strokeWidth={activeNav === label ? 1.9 : 1.6}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{label}</span>
                        {label === "Approvals" && (
                          <span className="flex h-4 min-w-4 items-center justify-center rounded bg-[#e7d8b6] px-1 text-[9px] font-semibold text-[#896523]">
                            2
                          </span>
                        )}
                        {label === "Live Work" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        )}
                      </>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <div className="shrink-0 border-t border-border px-3 py-3">
            {[
              ["System Health", HeartPulse],
              ["Settings", Settings],
              ["Developer Lab", FlaskConical],
            ].map(([label, Icon]) => {
              const NavIcon = Icon as LucideIcon
              return (
                <button
                  key={label as string}
                  onClick={() => go(label as string)}
                  title={label as string}
                  className={`flex h-8 w-full items-center gap-2.5 rounded px-2.5 text-[11px] text-muted-foreground hover:bg-border/60 ${
                    collapsed ? "justify-center" : ""
                  }`}
                >
                  <NavIcon size={15} strokeWidth={1.6} />
                  {!collapsed && <span>{label as string}</span>}
                </button>
              )
            })}
            <button
              title="Collapse navigation"
              onClick={() => setCollapsed(!collapsed)}
              className={`mt-1 flex w-full items-center gap-2.5 px-2.5 py-2 text-[10px] text-muted-foreground ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <ChevronsLeft
                size={14}
                className={collapsed ? "rotate-180" : ""}
              />
              {!collapsed && "Collapse sidebar"}
            </button>
          </div>
          {!collapsed && (
            <div className="shrink-0 border-t border-border px-5 py-3">
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    offline ? "bg-red-400" : "bg-primary"
                  }`}
                />
                {offline ? "Backend disconnected" : "Backend connected"}
                <span className="ml-auto font-mono text-[9px]">v1.0.0</span>
              </div>
              <button
                onClick={() => setDrawer("Manager profile")}
                className="mt-3 flex w-full items-center gap-2.5"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dce2eb] text-[10px] font-medium text-[#67758a]">
                  AM
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-medium">Alex Morgan</p>
                  <p className="text-[9px] text-muted-foreground">Manager</p>
                </div>
                <MoreHorizontal
                  size={14}
                  className="ml-auto text-muted-foreground"
                />
              </button>
            </div>
          )}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-[59px] shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                className="md:hidden"
                aria-label="Open navigation"
                onClick={() => setModal("Command Palette")}
              >
                <List size={18} />
              </button>
              <Status value={employee} />
              <span className="hidden h-4 w-px bg-border lg:block" />
              <button
                onClick={() => go("Live Work")}
                className="hidden min-w-0 items-center gap-2 truncate text-[11px] text-muted-foreground lg:flex"
              >
                <BriefcaseBusiness size={13} />
                <span className="truncate">Customer Order Review</span>
                <ChevronRight size={12} />
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setModal("Global Search")}
                className="hidden h-8 items-center gap-2 rounded-md border border-border bg-muted/30 px-3 text-[11px] text-muted-foreground sm:flex"
              >
                <Search size={13} />
                <span className="hidden xl:inline">Search anything…</span>
                <kbd className="ml-4 rounded border border-border bg-card px-1.5 py-0.5 text-[9px]">
                  Ctrl K
                </kbd>
              </button>
              <button
                aria-label="Notifications"
                onClick={() => setDrawer("Notifications")}
                className="relative rounded p-2 text-muted-foreground hover:bg-muted"
              >
                <Bell size={17} />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
              </button>
              <button
                onClick={() => go("Approvals")}
                className="hidden items-center gap-1.5 rounded bg-amber-50 px-2.5 py-1.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/30 xl:flex"
              >
                <CircleHelp size={13} />3 need you
              </button>
              <span className="mx-1 h-5 w-px bg-border" />
              <button
                onClick={() =>
                  employee === "Paused" ||
                  employee === "Human control" ||
                  employee === "Stopped"
                    ? (setEmployee("Working"),
                      notify("Resuming after live re-observation."))
                    : setModal("Pause AI")
                }
                className="flex items-center gap-1.5 rounded border border-border px-2.5 py-1.5 text-[11px] font-medium"
              >
                {employee === "Working" ? (
                  <Pause size={12} />
                ) : (
                  <Play size={12} />
                )}
                <span className="hidden sm:inline">
                  {employee === "Working" ? "Pause AI" : "Resume AI"}
                </span>
              </button>
              <button
                title="Take control"
                onClick={() => setModal("Take Control")}
                className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:flex"
              >
                <UserRound size={13} />
                <span className="hidden xl:inline">Take control</span>
              </button>
              <button
                aria-label="Stop all work"
                title="Stop all work"
                onClick={() => setModal("Stop All Work")}
                className="ml-1 rounded p-2 text-red-500 hover:bg-red-50"
              >
                <Square size={13} strokeWidth={2} />
              </button>
            </div>
          </header>
          {offline && (
            <div className="flex items-center gap-3 border-b border-amber-200 bg-amber-50 px-6 py-3 text-[11px] text-amber-800">
              <AlertTriangle size={15} />
              <span className="flex-1">
                AI Employee backend is unavailable. Last known state: 2 minutes
                ago. Displayed work is not live.
              </span>
              <button onClick={() => setOffline(false)} className="font-medium">
                Retry
              </button>
              <button onClick={() => go("Diagnostics")}>Diagnostics</button>
            </div>
          )}
          {employee !== "Working" && (
            <div className="flex items-center gap-3 border-b border-border bg-accent px-6 py-2.5 text-[11px] text-primary">
              <ShieldCheck size={14} />
              <span>
                {employee === "Human control"
                  ? "You have control. AI physical actions are disabled."
                  : `Employee ${employee.toLowerCase()}. Verified progress is preserved.`}
              </span>
              <button
                className="ml-auto font-medium"
                onClick={() => {
                  setEmployee("Working")
                  notify("Resumed after live state verification.")
                }}
              >
                Resume employee
              </button>
            </div>
          )}
          <main className="min-h-0 flex-1 overflow-y-auto px-6 py-6 lg:px-7 xl:px-8">
            <div className="mx-auto max-w-[1720px]">{content()}</div>
          </main>
          <footer className="flex h-7 shrink-0 items-center justify-between border-t border-border bg-card px-6 text-[9px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={10} className="text-primary" />
              Protected execution active
              <span className="mx-2 text-border">|</span>All meaningful actions
              verified
            </span>
            <button
              onClick={() => {
                setModal("Onboarding")
                setStep(1)
              }}
              className="hover:text-primary"
            >
              Sample data · Interactive design preview
              <span className="ml-4 hidden lg:inline">
                Getting started <ArrowUpRight size={10} className="inline" />
              </span>
            </button>
          </footer>
        </div>
      </div>
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172029]/35 p-6 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={modal}
            className={`max-h-[90vh] w-full overflow-y-auto rounded-xl border border-border bg-card shadow-2xl ${
              modal === "Command Palette" || modal === "Global Search"
                ? "max-w-[580px]"
                : "max-w-[650px]"
            }`}
          >
            {modal !== "Command Palette" && modal !== "Global Search" && (
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <h2 className="text-[15px] font-semibold">{modal}</h2>
                <button
                  onClick={closeModal}
                  className="rounded p-1 text-muted-foreground hover:bg-muted"
                  aria-label="Close dialog"
                >
                  <X size={17} />
                </button>
              </div>
            )}
            {modalContent()}
          </section>
        </div>
      )}
      {drawer && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-[#172029]/20"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawer("")
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={drawer}
            className="flex h-full w-[450px] max-w-[95vw] flex-col border-l border-border bg-card shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="text-[15px] font-semibold">{drawer}</h2>
              <button
                onClick={() => setDrawer("")}
                className="rounded p-1 text-muted-foreground hover:bg-muted"
                aria-label="Close panel"
              >
                <X size={17} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{drawerContent()}</div>
            <div className="border-t border-border p-4 text-[10px] text-muted-foreground">
              Design demonstration · Evidence and values are illustrative
            </div>
          </section>
        </div>
      )}
      {toast && (
        <div
          role="status"
          className="fixed bottom-10 right-6 z-[70] flex max-w-lg items-start gap-3 rounded-lg border border-border bg-card px-5 py-4 text-[12px] shadow-xl"
        >
          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
          <span className="leading-6">{toast}</span>
          <button
            onClick={() => setToast("")}
            className="mt-1 text-muted-foreground"
            aria-label="Dismiss notification"
          >
            <X size={13} />
          </button>
        </div>
      )}
    </div>
  )
}

const router = createBrowserRouter([{ path: "*", Component: Workspace }])
export default function App() {
  return <RouterProvider router={router} />
}
