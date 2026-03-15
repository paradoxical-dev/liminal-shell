import AstalBattery from "gi://AstalBattery?version=0.1";
import AstalWp from "gi://AstalWp?version=0.1";
import { createBinding } from "gnim";
import NetworkIcon from "./indicators/NetworkIcon";

export default function Indicators() {
  // battery //
  const bat = AstalBattery.get_default()
  const batIcon = createBinding(bat, "iconName")
  const batPerc = createBinding(bat, "percentage").as((p) => (p * 100).toString() + "%")

  // audio //
  const wp = AstalWp.get_default()
  const audio = wp.get_audio().get_default_speaker()
  const audioIcon = createBinding(audio, "volumeIcon")

  return (
    <box spacing={10}>
      <NetworkIcon />
      <image iconName={batIcon} pixelSize={16} />
      <image iconName={audioIcon} pixelSize={16} />
    </box>
  )
}
