import app from "ags/gtk4/app"
import style from "./style.scss"
import Bar from "./widget/Bar"
import { createRoot } from "gnim"
import { monitorFile, readFile } from "ags/file"
import { conf, setConf } from "./config"

app.start({
  css: style,
  main() {
    app.get_monitors().map(m => Bar(m))

    function loadShell() {
      setConf(JSON.parse(readFile("./test.json")))
      app.reset_css()
      app.apply_css(style)
      const windows = app.get_windows()
      windows.forEach(w => w.destroy())
      createRoot(() => {
        app.get_monitors().map(m => Bar(m))
      })
    }

    monitorFile("./test.json", () => {
      loadShell()
    })
  }
})
