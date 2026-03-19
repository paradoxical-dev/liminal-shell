import { createPoll } from "ags/time"
import { Accessor } from "gnim";
import { Gtk } from "ags/gtk4";
import { conf } from "../../../config";

export default function Clock() {
  const localConf = conf(c => c.bar)
  const fontSize = localConf().fontSize
  const time = createPoll("", 1000, () => {
    const now = new Date()
    const h = now.getHours().toString().padStart(2, "0")
    const m = now.getMinutes().toString().padStart(2, "0")
    return `${h}:${m}`
  })
  
  return (
    <box
      cssName="clockCont"
      valign={Gtk.Align.CENTER}
      halign={Gtk.Align.CENTER}
    >
      <label
        cssName="clock"
        label={time}
        css={`font-size: ${fontSize}px;`}
      />
    </box>
  )
}
