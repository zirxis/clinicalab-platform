"use client"
import Link from "next/link"
import { MapPin, Star, CheckCircle2, Heart } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import type { Laboratory } from "@/lib/types"
import { cn } from "@/lib/utils"

interface LaboratoryCardProps {
  laboratory: Laboratory
  onFavorite?: (id: string) => void
  isFavorite?: boolean
}

export function LaboratoryCard({ laboratory, onFavorite, isFavorite = false }: LaboratoryCardProps) {
  const { t, language } = useLanguage()

  const name = language === "ar" ? laboratory.nameAr : laboratory.nameFr
  const address = language === "ar" ? laboratory.addressAr : laboratory.addressFr

  return (
    <Card className="overflow-hidden medical-card-hover group">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={laboratory.images[0] || "/placeholder.svg"}
          alt={`${name} laboratory interior`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {laboratory.verified && (
            <Badge className="bg-primary text-primary-foreground">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              {t("verified")}
            </Badge>
          )}
          {laboratory.featured && (
            <Badge variant="secondary" className="bg-accent text-accent-foreground">
              {t("featured")}
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 h-8 w-8 bg-background/80 hover:bg-background"
          onClick={() => onFavorite?.(laboratory.id)}
        >
          <Heart className={cn("h-4 w-4", isFavorite && "fill-destructive text-destructive")} />
        </Button>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Name and Rating */}
        <div>
          <h3 className="font-semibold text-lg text-balance line-clamp-1">{name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{laboratory.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({laboratory.reviewCount} {t("reviews")})
            </span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <span className="line-clamp-1">{address}</span>
        </div>

        {/* Services Count */}
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-primary">{laboratory.services.length}+</span>
          <span className="text-muted-foreground">{t("services")}</span>
        </div>

        {/* Price Range */}
        <div className="text-sm">
          <span className="text-muted-foreground">{language === "ar" ? "الأسعار من" : "Prix à partir de"}: </span>
          <span className="font-semibold text-primary">
            {Math.min(...laboratory.prices.map((p) => p.price))} {t("da")}
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild className="flex-1 medical-button">
          <Link href={`/laboratory/${laboratory.id}`}>{t("viewDetails")}</Link>
        </Button>
        <Button asChild variant="outline" className="flex-1 bg-transparent">
          <Link href={`/laboratory/${laboratory.id}?book=true`}>{t("bookNow")}</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
