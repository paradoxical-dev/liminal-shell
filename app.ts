import app from "ags/gtk4/app"
import style from "./style.scss"
import { conf } from "./config"
import MyBar from "./widget/Bar/MyBar"

app.start({
  css: style,
  main() {
    app.get_monitors().map(monitor => MyBar(monitor))
  }
})
