import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Globe, Calendar } from "lucide-react"
import { TimezoneInfo } from "@/utils/timezoneService"

interface TimezoneInfoCardProps {
  timezoneInfo: TimezoneInfo | undefined
  currentTime: string
  mode: 'europe' | 'brazil' | 'all'
}

export const TimezoneInfoCard = ({ timezoneInfo, currentTime, mode }: TimezoneInfoCardProps) => {
  if (!timezoneInfo) return null

  const getModeIcon = () => {
    switch (mode) {
      case 'europe':
        return <MapPin className="h-4 w-4" />
      case 'brazil':
        return <MapPin className="h-4 w-4" />
      case 'all':
        return <Globe className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getModeLabel = () => {
    switch (mode) {
      case 'europe':
        return 'Europa'
      case 'brazil':
        return 'Brasil'
      case 'all':
        return 'Global'
      default:
        return 'Local'
    }
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600" />
            Informações do Fuso Horário
          </CardTitle>
          <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors">
            {getModeIcon()}
            {getModeLabel()}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Localização</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {timezoneInfo.label.split(' (')[0]}
            </p>
            {timezoneInfo.country && (
              <p className="text-sm text-gray-600">{timezoneInfo.country}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Offset</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              {timezoneInfo.offset}
            </p>
            <p className="text-sm text-gray-600">GMT{timezoneInfo.offset}</p>
          </div>
        </div>

        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium">Hora Atual</span>
          </div>
          <p className="text-xl font-mono font-bold text-blue-600">
            {currentTime}
          </p>
        </div>

        <div className="pt-2">
          <p className="text-xs text-gray-500">
            Identificador: <code className="bg-gray-100 px-1 rounded">{timezoneInfo.value}</code>
          </p>
        </div>
      </CardContent>
    </Card>
  )
} 