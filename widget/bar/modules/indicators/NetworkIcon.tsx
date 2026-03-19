import AstalNetwork from "gi://AstalNetwork?version=0.1";
import { createBinding } from "gnim";
import { conf } from "../../../../config";

export default function NetworkIcon() {
  const con = AstalNetwork.get_default()
  const wifi = con.get_wifi()
  const wired = con.get_wired()
  const localConf = conf(c => c.bar.indicators)
  const iconStyle = localConf().iconStyle
  const iconSize = iconStyle === "system" ? localConf().pixelSize : localConf().fontSize
  
  if (!wifi && !wired) {
    return iconStyle === "system"
      ? (<image iconName="network-offline-symbolic" pixelSize={iconSize} />)
      : (<label label={localConf().wifiIcons[0]} css={`font-size: ${iconSize}px;`} />)
  }
  
  function systemIcon(wifi: AstalNetwork.Wifi | null, wired: AstalNetwork.Wired | null) {
    let netIcon
    if (wifi) {
      netIcon = createBinding(wifi, "iconName")
    } else if (wired) {
      netIcon = createBinding(wired, "iconName")
    }
    return (
      <image iconName={netIcon} pixelSize={iconSize} />
    )
  }
  
  function nerdIcon(wifi: AstalNetwork.Wifi | null, wired: AstalNetwork.Wired | null) {
    let netIcon
    if (wifi) {
      const nerdIcons = localConf().wifiIcons
      netIcon = createBinding(wifi, "strength").as((s) => {
        if (s === 0) {
          return nerdIcons[0]
        } else if (s <= 20) {
          return nerdIcons[1]
        } else if (s <= 40) {
          return nerdIcons[2]
        } else if (s <= 60) {
          return nerdIcons[3]
        } else if (s <= 80) {
          return nerdIcons[4]
        } else {
          return nerdIcons[5]
        }
      })
    } else if (wired) {
      const nerdIcons = localConf().wiredIcons
      netIcon = createBinding(wired, "internet").as((i) => {
        switch (i) {
          case AstalNetwork.Internet.CONNECTED:
            return nerdIcons[1]
          case AstalNetwork.Internet.DISCONNECTED:
            return nerdIcons[0]
          default:
            return nerdIcons[0]
        }
      })
    }
    return (
      <label label={netIcon} css={`font-size: ${iconSize}px;`} />
    )
  }
  
  if (iconStyle === "system") {
    return systemIcon(wifi, wired)
  } else if (iconStyle === "nerd") {
    return nerdIcon(wifi, wired)
  } else {
    return <box/>
  }
}
