import { createState } from "gnim";
import { readFile, monitorFile } from "ags/file";
import { AppConfig } from "./types";

const defaultConf: AppConfig = JSON.parse(readFile("./test.json"))
export const [conf, setConf] = createState<AppConfig>(defaultConf)

monitorFile("./test.json", () => {
  setConf(JSON.parse(readFile("./test.json")))
})
