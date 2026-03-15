import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"
import { conf } from "../config"
import Indicators from "./Bar/Indicators"
import Clock from "./Bar/Clock"
import Workspaces from "./Bar/Workspaces"

export default function Bar(gdkmonitor: Gdk.Monitor) {
  const { TOP, LEFT, RIGHT } = Astal.WindowAnchor
  const geo = gdkmonitor.get_geometry()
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
      <centerbox 
        cssName="barContainer"
        widthRequest={Math.round(geo.width / 2.5)}
        heightRequest={conf(c => c.bar.height)}
        halign={Gtk.Align.CENTER}
        hexpand={false}
      >
        <box $type="start" cssName="clockCont"><Clock /></box>
        <Workspaces $type="center"/>
        <Indicators $type="end"/>
      </centerbox>
    </window>
  )
}
