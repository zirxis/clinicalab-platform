"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import { useRouter } from "next/navigation"

export function HeroSection() {
  const { t } = useLanguage()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/laboratories?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 medical-gradient opacity-10" />

      <div className="container relative py-20 md:py-32">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance animate-fade-in">
              {t("heroTitle")}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty animate-fade-in-up">
              {t("heroSubtitle")}
            </p>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="animate-fade-in-up animation-delay-200">
            <div className="flex flex-col sm:flex-row gap-2 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 pl-10 pr-4 text-base"
                />
              </div>
              <Button type="submit" size="lg" className="h-12 px-8 medical-button">
                {t("searchButton")}
              </Button>
            </div>
          </form>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 pt-8 animate-fade-in-up animation-delay-400">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">{t("laboratories")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">48</div>
              <div className="text-sm text-muted-foreground">{t("wilaya")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">
                {t("language") === "ar" ? "حجز شهري" : "Réservations/mois"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
