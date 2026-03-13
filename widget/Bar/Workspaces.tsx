import { Gtk } from "ags/gtk4";
import { createBinding, For } from "gnim";
import Hyprland from "gi://AstalHyprland"
import { conf } from "../../config";

export default function Workspaces() {
  const hyprland = Hyprland.get_default()
  const focused = createBinding(hyprland, "focusedWorkspace").as((ws) => ws.id)
  const contHeight = conf(c => c.bar.height - 8) // 4px top/btm margin
  const minWorkspaces = conf(c => c.bar.minWorkspaces)
  
  const wsIds = createBinding(hyprland, "workspaces").as((wsList) => {
    const active = wsList.filter((ws) => ws.id).map((ws) => ws.id)
    const min = minWorkspaces()
    const max = Math.max(active.length, min)
    return Array.from({ length: max }, (_, i) => i + 1)
  })
  
  return (
    <box class="workspaces" 
      spacing={2} 
      heightRequest={contHeight}
      valign={Gtk.Align.CENTER}
    >
      <For each={wsIds}>
        {(id: number) => (
          <button
            class={focused.as((f) => f === id ? "workspace focused" : "workspace unfocus", )}
            widthRequest={focused.as((f) => (f === id ? 50 : 40))}
            heightRequest={contHeight}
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
              label={id.toString()} 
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
