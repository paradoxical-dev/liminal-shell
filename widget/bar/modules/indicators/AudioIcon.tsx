import AstalWp from "gi://AstalWp?version=0.1";
import { createBinding, createComputed } from "gnim";
import { conf } from "../../../../config";

export default function AudioIcon() {
  const wp = AstalWp.get_default()
  const audio = wp.get_audio().get_default_speaker()
  const localConf = conf(c => c.bar.indicators)
  const iconStyle = localConf().iconStyle
  const iconSize = iconStyle === "system" ? localConf().pixelSize : localConf().fontSize
  
  function nerdIcon(a: AstalWp.Endpoint) {
    const nerdIcons = localConf().audioIcons
    const isMuted = createBinding(a, "mute")
    const volume = createBinding(a, "volume")
    const audioIcon = createComputed(() => {
      if (isMuted()) {
        return nerdIcons[0]
      }
      
      const v = volume() * 100
      if (v <= 25) {
        return nerdIcons[1]
      } else if (v <= 50) {
        return nerdIcons[2]
      } else if (v < 100) {
        return nerdIcons[3]
      } else if (v >= 100) {
        return nerdIcons[4]
      } else {
        return ""
      }
    })
    return (
      <label label={audioIcon} css={`font-size: ${iconSize}px;`} />
    )
  }
  
  if (iconStyle === "system") {
    const audioIcon = createBinding(audio, "volumeIcon")
    return (
      <image iconName={audioIcon} pixelSize={iconSize} />
    )
  } else if (iconStyle === "nerd") {
    return nerdIcon(audio)
  } else {
    return <box/>
  }
}

