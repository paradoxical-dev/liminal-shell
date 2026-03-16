import { Gtk } from "ags/gtk4";
import { createBinding, For } from "gnim";
import Hyprland from "gi://AstalHyprland"
import { conf } from "../../config";

export default function Workspaces() {
  const hyprland = Hyprland.get_default()
  const focused = createBinding(hyprland, "focusedWorkspace").as((ws) => ws.id)
  const contHeight = conf(c => c.bar.height - 8) // 4px top/btm margin
  const localConf = conf(c => c.bar.workspaces)
  const minWorkspaces = localConf().minWorkspaces
  const wsStyle = localConf().style
  const labels = localConf().labels
  const spacing = localConf().spacing
  
  const wsIds = createBinding(hyprland, "workspaces").as((wsList) => {
    const active = wsList.filter((ws) => ws.id).map((ws) => ws.id)
    const min = minWorkspaces
    let real = Array.from({ length: min }, (_, i) => i + 1)
    for (const id of active) {
      if (id > min) {
        real.push(id)
      }
    }
    return real.toSorted((a, b) => a - b)
  })
  
  return (
    <box class="workspaces" 
      heightRequest={contHeight()}
      valign={Gtk.Align.CENTER}
      vexpand={false}
      spacing={spacing}
    >
      <For each={wsIds}>
        {(id: number) => (
          <button
            class={focused.as((f) => f === id ? "workspace focused" : "workspace unfocus", )}
            widthRequest={focused.as((f) => (f === id ? 50 : 30))}
            heightRequest={contHeight()}
            halign={Gtk.Align.FILL}
            valign={Gtk.Align.CENTER}
            hexpand={false}
            vexpand={false}
            onClicked={() => {
              const ws = hyprland.get_workspace(id)
              if (ws) { 
                ws.focus() 
              } else {
                hyprland.dispatch("workspace", id.toString())
              }
            }} 
          >
            <label 
              /* label={id.toString()}  */
              label={labels[id]}
              halign={Gtk.Align.CENTER} 
              valign={Gtk.Align.CENTER} 
              hexpand={true}
              vexpand={false}
            />
          </button>
        )}
      </For>
    </box> 
  )
}
