import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"
import { Accessor } from "gnim"
import { BarConfig } from "../../types"
import MyButton from "./MyButton"
import Clock from "./Clock"

export default function MyBar(gdkmonitor: Gdk.Monitor, conf: Accessor<BarConfig>) {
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
        heightRequest={conf(c => c.test)}
        halign={Gtk.Align.CENTER}
        hexpand={false}
      >
        <box $type="start" cssName="clockCont"><Clock /></box>
        <MyButton $type="center" />
        <box $type="end" />
      </centerbox>
    </window>
  )
}
