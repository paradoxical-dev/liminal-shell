import { Gtk } from "ags/gtk4"

export default function MyButton() {
  function onClicked(self: Gtk.Button) {
    console.log(self, "was clicked")
  }
  return (
    <button 
      onClicked={onClicked}
      heightRequest={20}
      vexpand={false}
    >
      <label 
        label="Click Me!" 
        css="font-size: 15px;"
      />
    </button>
  )
}
