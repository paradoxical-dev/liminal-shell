import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"
import { conf } from "../config"
import Indicators from "./bar/modules/Indicators"
import Clock from "./bar/modules/Clock"
import Workspaces from "./bar/modules/Workspaces"

export default function Bar(gdkmonitor: Gdk.Monitor) {
  const { TOP, LEFT, RIGHT } = Astal.WindowAnchor
  const localConf = conf(c => c.bar)
  const barHeight = localConf().height
  const borderRadius = localConf().borderRadius
  const barPadding = localConf().padding
  const barSpacing = localConf().spacing
  return (
    <window 
      visible 
      name="bar"
      class="Bar"
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.EXCLUSIVE}
      anchor={TOP | LEFT | RIGHT}
      application={app}
      margin-top={5}
    >
      <box
        cssName="barContainer"
        heightRequest={barHeight}
        halign={Gtk.Align.CENTER}
        hexpand={false}
        spacing={barSpacing}
        css={`border-radius: ${borderRadius}; padding: ${barPadding[0]} ${barPadding[1]};}`}
      >
        <Clock />
        <Workspaces />
        <Indicators />
      </box>
    </window>
  )
}
