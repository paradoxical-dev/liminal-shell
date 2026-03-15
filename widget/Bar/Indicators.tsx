import AstalNetwork from "gi://AstalNetwork?version=0.1";
import AstalBattery from "gi://AstalBattery?version=0.1";
import AstalWp from "gi://AstalWp?version=0.1";
import { createBinding } from "gnim";

export default function Indicators() {
  // network //
  const con = AstalNetwork.get_default()
  const wifi = con.get_wifi()
  const wired = con.get_wired()
  
  let netIcon
  if (wifi) {
    netIcon = createBinding(wifi, "iconName")
  } else if (wired) {
    netIcon = createBinding(wired, "iconName")
  }
  
  // battery //
  const bat = AstalBattery.get_default()
  const batIcon = createBinding(bat, "iconName")
  const batPerc = createBinding(bat, "percentage").as((p) => (p * 100).toString() + "%")

  // audio //
  const wp = AstalWp.get_default()
  const audio = wp.get_audio().get_default_speaker()
  const audioIcon = createBinding(audio, "volumeIcon")
  console.log(audioIcon)

  return (
    <box spacing={10}>
      <image iconName={netIcon} pixelSize={16} />
      <image iconName={batIcon} pixelSize={16} />
      <image iconName={audioIcon} pixelSize={16} />
    </box>
  )
}
