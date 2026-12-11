import type { TerminalState } from '../shared/findingState'
import type { IconName } from '../shared/icons'

export type ConsoleScreenKey =
  | 'overview'
  | 'triage'
  | 'dashboard'
  | 'detections'
  | 'home'
  | 'cases'
  | 'metrics'
  | 'workflows'
  | 'health'
  | 'medic'
  | 'supervisory'
  | 'report'
  | 'review'
  | 'settings'

/** A nav item carrying a gate only renders when the gate is satisfied. */
export interface NavGate {
  /** an integration id, matched against the enabled-integrations list */
  integration?: string
}

/** Nothing is gated today. */
export const NAV: [IconName, string, ConsoleScreenKey, NavGate?][] = [
  ['home', 'Giám sát trực tiếp', 'home'],
  ['graph', 'Tổng quan hoạt động', 'overview'],
  ['clock', 'Tiếp nhận và sàng lọc', 'triage'],
  ['target', 'Phát hiện', 'detections'],
  ['grid', 'Kết quả ghi nhận', 'dashboard'],
  ['folder', 'Hồ sơ điều tra', 'cases'],
  ['bars', 'Chỉ số hồ sơ', 'metrics'],
  ['flow', 'Quy trình nguồn Vigil', 'workflows'],
  ['eye', 'Giám sát điểm mù', 'medic'],
  ['sliders', 'Đề xuất hiệu chỉnh', 'supervisory'],
  ['doc', 'Báo cáo vận hành', 'report'],
  ['check', 'Xem xét lại quyết định', 'review'],
  ['gear', 'Cấu hình và nguồn lực', 'settings'],
]

export interface Finding {
  id: string
  sev: 'Critical' | 'High' | 'Medium' | 'Low' | 'Unrated'
  tech: string
  /** top technique confidence, 0–100; null when no source or model gave one */
  conf: number | null
  tactic: string
  src: string
  host: string
  user: string
  time: string
  /** `time` above is display-only and not safely comparable */
  ts?: number
  score: number | null
  /** the derived terminal state (shared/findingState); null when the read carried none */
  status: TerminalState | null
  /** the case the state reads, for "Case NNNN" */
  caseId?: string | null
  /** in a restricted case the reader can't see, so there is no caseId */
  caseRestricted?: boolean
  /** entity_context keys the fixed fields don't cover. Sources disagree about
   *  these (CrowdStrike sends device_id and no dest_ips, Splunk the reverse), so
   *  they are carried through and rendered as columns derived from the rows. */
  extra?: Record<string, string>
  /** addresses on this finding an analyst has excluded; non-empty means the
   *  queue hides it by default */
  excludedIps?: string[]
}

export const MISSING_FINDING_SCORE = 'Not provided' as const
export const MISSING_FINDING_SEVERITY = 'Unrated' as const
export const MISSING_FINDING_TIME = 'Source time unavailable' as const
export const NO_CONFIDENCE = 'confidence not given' as const

export const CASE_EDIT_FIELDS = ['title', 'description', 'status', 'priority', 'assignee'] as const
export type CaseEditField = (typeof CASE_EDIT_FIELDS)[number]
/** The fields a person edits, as text. Blank is ''. */
export type CaseEditValues = Record<CaseEditField, string>

export interface CaseRow {
  id: string
  title: string
  desc?: string
  /** Combined state when the queue sent one, otherwise the case status. */
  status: string
  prio: 'critical' | 'high' | 'medium' | 'low' | 'unknown'
  workflowId?: string
  iterations?: number | null
  costUsd?: number | null
  maxCostUsd?: number | null
  budgetHealth?: string | null
  comments?: number
  owner: string
  /** The stored owner; '' is Unassigned. */
  ownerName: string
  /** The stored owner is not a current account. */
  ownerStale: boolean
  /** The stored owner's state from the read; null when unassigned. */
  ownerState?: 'current' | 'not_current' | null
  /** False when the owner is not on the case's team. Null when unowned or unknown. */
  ownerOnTeam?: boolean | null
  /** True when the case is restricted and its owner isn't a reader. */
  ownerCannotRead?: boolean | null
  /** Restricted: only ``readers`` (principal ids) and members of ``readerTeams`` (team ids) open it. */
  restricted: boolean
  readers: string[]
  readerTeams: string[]
  teamId?: string
  teamName?: string
  findings: number
  /** Read on the case page only; the queue reads 0. */
  alertsSinceLastRun: number
  tactic: string
  age: string
  sla: string
  slaState: 'warn' | 'danger' | 'ok'
  /** "22 h 50 min left", "Timer paused" or "—" */
  timeLeft: string
  slaPaused: boolean
  /** compact time since last activity, e.g. "3h" */
  lastActive: string
  slaHealth?: string | null
  updated: string
  /** display strings can't sort */
  updatedTs?: number
  createdTs?: number
  /** True when this queue row is in the same needs-you set that sorted it first. */
  needsYou?: boolean
}

/** A case read, not a queue row. `stored` is unformatted, so a display default is never taken for someone's change. */
export interface CaseRecord extends CaseRow {
  stored: CaseEditValues
}

export const TITLES: Record<ConsoleScreenKey, [string, string]> = {
  overview: ['Tổng quan hoạt động', 'Tổng hợp công việc và luồng xử lý'],
  triage: ['Tiếp nhận và sàng lọc', 'Tiếp nhận, phân loại và chuyển giao'],
  dashboard: ['Kết quả ghi nhận', 'Kết quả ghi nhận và bằng chứng'],
  detections: ['Phát hiện', 'Danh mục phát hiện và điểm cần cải thiện'],
  home: ['Giám sát trực tiếp', 'Các công việc cần con người xử lý'],
  cases: ['Hồ sơ điều tra', 'Quản lý hồ sơ và bằng chứng'],
  metrics: ['Chỉ số hồ sơ', 'Đo lường chất lượng và hiệu quả xử lý'],
  workflows: ['Quy trình nguồn Vigil', 'Quản lý quy trình và tài nguyên nguồn hiện hữu'],
  health: ['Sức khỏe hệ thống', 'Sức khỏe hệ thống và phiên chạy'],
  medic: ['Giám sát điểm mù', 'Theo dõi điểm mù và tình trạng vận hành'],
  supervisory: ['Đề xuất hiệu chỉnh', 'Đề xuất thay đổi có bằng chứng; con người quyết định'],
  report: ['Báo cáo vận hành', 'Tổng hợp hoạt động và khuyến nghị'],
  review: ['Xem xét lại quyết định', 'Xem xét lại trước khi quyết định'],
  settings: ['Cấu hình và nguồn lực', 'Cấu hình hệ thống, nguồn lực và quyền hạn'],
}
