export type Role = "owner" | "manager" | "supervisor" | "qc" | "hr" | "merchandiser";
export interface User { id: string; name: string; email: string; role: Role; factory?: string }
export interface ApiResult<T> { data: T; demo: boolean }
export interface ActionResult { success: boolean; demo?: boolean; message: string; data?: unknown }
export interface LineStat { id: string; name: string; style: string; workers: number; target: number; produced: number; efficiency: number; defects: number; status: string }
export interface HourlyPoint { hour: string; target: number; actual: number }
export interface DefectStat { type: string; count: number; percent: number }
export interface RiskAlert { id: string; orderId: string; buyer: string; style: string; level: "high"|"medium"|"low"; reason: string; shipmentDate: string; progress: number; explanation?: string }
export interface DashboardData { factory: string; date: string; kpis: { label: string; value: string; sub: string }[]; lines: LineStat[]; hourly: HourlyPoint[]; defects: DefectStat[]; risks: RiskAlert[] }
export type Row = Record<string, string | number>;
