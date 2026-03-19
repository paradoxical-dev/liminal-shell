import AstalBattery from "gi://AstalBattery?version=0.1";
import { createBinding, createComputed } from "gnim";
import { conf } from "../../../../config";

export default function BatteryIcon() {
  const bat = AstalBattery.get_default()
  const batType = bat.deviceType
  const localConf = conf(c => c.bar.indicators)
  const iconStyle = localConf().iconStyle
  const iconSize = iconStyle === "system" ? localConf().pixelSize : localConf().fontSize
  
  function systemIcon(b: AstalBattery.Device) {
    const batIcon = createBinding(b, "iconName")
    return (
      <image iconName={batIcon} pixelSize={iconSize} />
    )
  }
  
  function percIcon(p: number, icons: string[]): string {
    if (p <= localConf().batWarningLimit) {
      return icons[0]
    } else if (p <= 20) {
      return icons[1]
    } else if (p <= 40) {
      return icons[2]
    } else if (p <= 60) {
      return icons[3]
    } else if (p <= 80) {
      return icons[4]
    } else if (p > 80) {
      return icons[5]
    } else {
      return ""
    }
  }
  
  function nerdIcon(b: AstalBattery.Device, t: AstalBattery.Type) {
    let batIcon
    switch (t) {
      case AstalBattery.Type.BATTERY:
        const nerdIcons = localConf().batIcons
        const isCharging = createBinding(b, "charging")
        const percentage = createBinding(b, "percentage")

        batIcon = createComputed(() => {
          if (isCharging()) {
            return nerdIcons[6]
          }
          const p = percentage() * 100
          return percIcon(p, nerdIcons)
        })

        return (
          <label label={batIcon} css={`font-size: ${iconSize}px;`}/>
        )
      case AstalBattery.Type.UPS:
        batIcon = localConf().upsIcon
        return (
          <label label={batIcon} css={`font-size: ${iconSize}px;`}/>
        )
      default:
        return <box/>
    }
  }

  if (iconStyle === "system") {
    return systemIcon(bat)
  } else if (iconStyle === "nerd") {
    return nerdIcon(bat, batType)
  } else {
    return <box/>
  }
}

