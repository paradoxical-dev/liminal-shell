import NetworkIcon from "./indicators/NetworkIcon";
import BatteryIcon from "./indicators/BatteryIcon";
import AudioIcon from "./indicators/AudioIcon";
import BluetoothIcon from "./indicators/BluetoothIcon";
import { For } from "gnim";
import { conf } from "../../../config";
import { Indicator } from "../../../types";

export default function Indicators() {
  const localConf = conf(c => c.bar.indicators)
  const spacing = localConf().spacing
  const sections = conf(c => c.bar.indicators.include)
  const sectionMap = {
    battery: () => <BatteryIcon />,
    audio: () => <AudioIcon />,
    network: () => <NetworkIcon />,
    bluetooth: () => <BluetoothIcon />
  }

  return (
    <box 
      spacing={spacing}
      name="Indicators"
      class="indicators"
    >
      <For each={sections}>
        {(s: Indicator) => (sectionMap[s]())}
      </For>
    </box>
  )
}
