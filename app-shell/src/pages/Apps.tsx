import { AppCard, Base64Icon, CalendarIcon, JsonIcon } from '../components/AppCard'

export function Apps() {
  return (
    <div className="p-4 grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3">
      <AppCard title="Base64" to="/apps/base64" icon={<Base64Icon />} />
      <AppCard title="JsonViewer" href={`${import.meta.env.VITE_JSONVIEWER_URL}/`} icon={<JsonIcon />} />
      <AppCard title="Lunar Calendar" href={`${import.meta.env.VITE_LUNAR_CALENDAR_URL}/`} icon={<CalendarIcon />} />
    </div>
  )
}
