import AstalBattery from "gi://AstalBattery?version=0.1";
import AstalWp from "gi://AstalWp?version=0.1";
import { createBinding } from "gnim";
import NetworkIcon from "./indicators/NetworkIcon";
import BatteryIcon from "./indicators/BatteryIcon";

export default function Indicators() {
  // audio //
  const wp = AstalWp.get_default()
  const audio = wp.get_audio().get_default_speaker()
  const audioIcon = createBinding(audio, "volumeIcon")

  return (
    <box spacing={10}>
      <NetworkIcon />
      <BatteryIcon />
      <image iconName={audioIcon} pixelSize={16} />
    </box>
  )
}
