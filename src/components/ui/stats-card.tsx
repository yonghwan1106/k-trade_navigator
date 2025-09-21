import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    label: string
  }
}

export function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
            {trend && (
              <div className="flex items-center mt-2">
                <span className={`text-sm font-medium ${
                  trend.value > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {trend.value > 0 ? '+' : ''}{trend.value}%
                </span>
                <span className="text-sm text-gray-600 ml-1">{trend.label}</span>
              </div>
            )}
          </div>
          <div className="p-3 bg-korean-blue/10 rounded-lg">
            <Icon className="h-6 w-6 text-korean-blue" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}