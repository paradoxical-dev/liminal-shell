import NetworkIcon from "./indicators/NetworkIcon";
import BatteryIcon from "./indicators/BatteryIcon";
import AudioIcon from "./indicators/AudioIcon";

export default function Indicators() {
  return (
    <box spacing={10}>
      <NetworkIcon />
      <BatteryIcon />
      <AudioIcon />
    </box>
  )
}
