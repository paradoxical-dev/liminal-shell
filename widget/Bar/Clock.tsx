import { createPoll } from "ags/time";

export default function Clock() {
  const time = createPoll("", 1000, () => {
    const now = new Date()
    const h = now.getHours().toString().padStart(2, "0")
    const m = now.getMinutes().toString().padStart(2, "0")
    return `${h}:${m}`
  })
  
  return <label cssName="clock" label={time} />
}
