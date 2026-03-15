export interface BarConfig {
  height: number
  fontSize: number
  workspaces: WorkspaceConfig
  wifiIcons: [string, string, string, string]
}
export interface WorkspaceConfig {
  minWorkspaces: number
  style: string
  labels: Record<1|2|3|4|5|6|7|8|9|10, string>
  // labels: {
  //   1: string, 2: string, 3: string,
  //   4: string, 5: string, 6: string,
  //   7: string, 8: string, 9: string,
  //   10: string
  // }
}
export interface IndicatorConfig {
  iconStyle: string
  include: string[]
}

export interface AppConfig {
  bar: BarConfig
}
