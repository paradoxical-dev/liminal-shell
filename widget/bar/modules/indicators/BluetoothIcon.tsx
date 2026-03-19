import AstalBluetooth from "gi://AstalBluetooth?version=0.1";
import { createBinding, createComputed } from "gnim";
import { conf } from "../../../../config";

export default function BluetoothIcon() {
  const bt = AstalBluetooth.get_default()
  const localConf = conf(c => c.bar.indicators)
  const iconStyle = localConf().iconStyle
  const iconSize = iconStyle === "system" ? localConf().pixelSize : localConf().fontSize
  
  function systemIcon(b: AstalBluetooth.Bluetooth) {
    const isPowered = createBinding(b, "isPowered")
    const isConnected = createBinding(b, "isConnected")
    const standard = "bluetooth-symbolic"
    const connected = "bluetooth-paired-symbolic"
    const disabled = "bluetooth-disabled-symbolic"
    
    const btIcon = createComputed(() => {
      if (!isPowered()) { return disabled }
      
      if (isConnected()) {
        return connected
      } else {
        return standard
      }
    })
    
    return (
      <image iconName={btIcon} pixelSize={iconSize}/>
    )
  }

  function nerdIcon(b: AstalBluetooth.Bluetooth) {
    const nerdIcons = localConf().btIcons
    const isPowered = createBinding(b, "isPowered")
    const isConnected = createBinding(b, "isConnected")
    
    const btIcon = createComputed(() => {
      if (!isPowered()) { return nerdIcons[0] }

      if (isConnected()) {
        return nerdIcons[2]
      } else {
        return nerdIcons[1]
      }
    })
    
    return (
      <label label={btIcon} css={`font-size: ${iconSize}px;`} />
    )
  }
  
  if (iconStyle === "system") {
    return systemIcon(bt)
  } else if (iconStyle === "nerd") {
    return nerdIcon(bt)
  } else {
    return <box/>
  }
}
