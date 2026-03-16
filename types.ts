export interface BarConfig {
  height: number
  fontSize: number
  spacing: number
  borderRadius: string
  padding: [string, string]
  workspaces: WorkspaceConfig
  indicators: IndicatorConfig
}
export interface WorkspaceConfig {
  minWorkspaces: number
  spacing: number
  style: "full" | "pill"
  labels: Record<1|2|3|4|5|6|7|8|9|10, string>
}
export type Indicator = "battery" | "audio" | "network" | "bluetooth"
export interface IndicatorConfig {
  iconStyle: "system" | "nerd"
  pixelSize: number
  fontSize: number
  spacing: number
  include: Indicator[]
  wifiIcons: [string, string, string, string, string, string]
  wiredIcons: [string, string]
  batWarningLimit: number
  batIcons: [string, string, string, string, string, string, string]
  upsIcon: string
  audioIcons: [string, string, string, string, string]
  btIcons: [string, string, string]
}

export interface AppConfig {
  bar: BarConfig
}
