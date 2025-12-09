"use client"

import * as React from "react"
import { LaboratoryCard } from "./laboratory-card"
import { useLanguage } from "@/components/language-provider"
import { mockLaboratories } from "@/lib/mock-data"

export function FeaturedLaboratories() {
  const { t } = useLanguage()
  const [favorites, setFavorites] = React.useState<Set<string>>(new Set())

  const featuredLabs = mockLaboratories.filter((lab) => lab.featured)

  const handleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(id)) {
        newFavorites.delete(id)
      } else {
        newFavorites.add(id)
      }
      return newFavorites
    })
  }

  return (
    <section className="container py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-balance">{t("featuredLabs")}</h2>
            <p className="text-muted-foreground mt-2 text-pretty">
              {t("language") === "ar"
                ? "اكتشف أفضل المختبرات الموثوقة والمعتمدة"
                : "Découvrez les meilleurs laboratoires vérifiés et certifiés"}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredLabs.map((lab) => (
            <LaboratoryCard
              key={lab.id}
              laboratory={lab}
              onFavorite={handleFavorite}
              isFavorite={favorites.has(lab.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
