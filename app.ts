import app from "ags/gtk4/app"
import { readFile, monitorFile } from "ags/file"
import { createState } from "ags"
import MyBar from "./widget/Bar/MyBar"
import style from "./style.scss"
import { BarConfig } from "./types"

app.start({
  css: style,
  main() {
    const [conf, setConf] = createState<BarConfig>(
      JSON.parse(readFile("./test.json"))
    )
    monitorFile("./test.json", () => {
      setConf(JSON.parse(readFile("./test.json")))
    })

    app.get_monitors().map(monitor => MyBar(monitor, conf))
  }
})
