import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Building, DollarSign, Mail, Star } from "lucide-react"

interface BuyerCardProps {
  buyer: {
    id: string
    name: string
    country: string
    city?: string
    industry: string
    size?: string
    revenue?: string
    contactInfo?: string
    description?: string
  }
  matchScore?: number
  onContact?: () => void
  onViewDetails?: () => void
}

export function BuyerCard({ buyer, matchScore, onContact, onViewDetails }: BuyerCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">
              {buyer.name}
            </CardTitle>
            <div className="flex items-center text-sm text-gray-600 mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              {buyer.city ? `${buyer.city}, ${buyer.country}` : buyer.country}
            </div>
          </div>
          {matchScore && (
            <div className="text-right">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="text-lg font-bold text-korean-blue">
                  {matchScore}%
                </span>
              </div>
              <p className="text-xs text-gray-500">매칭률</p>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{buyer.industry}</Badge>
          {buyer.size && <Badge variant="outline">{buyer.size}</Badge>}
        </div>

        {buyer.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {buyer.description}
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center">
            <Building className="h-4 w-4 mr-1" />
            <span>{buyer.size || "규모 정보 없음"}</span>
          </div>
          {buyer.revenue && (
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-1" />
              <span>{buyer.revenue}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={onViewDetails}
          >
            상세 정보
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={onContact}
          >
            <Mail className="h-4 w-4 mr-1" />
            연락하기
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}