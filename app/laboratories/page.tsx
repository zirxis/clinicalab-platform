"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { LaboratoryCard } from "@/components/home/laboratory-card"
import { FilterSidebar, type FilterState } from "@/components/laboratories/filter-sidebar"
import { useLanguage } from "@/components/language-provider"
import { mockLaboratories } from "@/lib/mock-data"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function LaboratoriesPage() {
  const { t, language } = useLanguage()
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = React.useState(initialQuery)
  const [sortBy, setSortBy] = React.useState("rating")
  const [filters, setFilters] = React.useState<FilterState>({
    wilaya: "all",
    minPrice: 0,
    maxPrice: 10000,
    minRating: 0,
    verified: false,
    featured: false,
    serviceCategory: "all",
  })

  // Filter and sort laboratories
  const filteredLabs = React.useMemo(() => {
    let labs = mockLaboratories

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      labs = labs.filter(
        (lab) =>
          lab.name.toLowerCase().includes(query) ||
          lab.nameAr.includes(query) ||
          lab.nameFr.toLowerCase().includes(query) ||
          lab.address.toLowerCase().includes(query) ||
          lab.wilaya.toLowerCase().includes(query) ||
          lab.services.some((s) => s.name.toLowerCase().includes(query) || s.nameAr.includes(query)),
      )
    }

    // Apply filters
    if (filters.wilaya !== "all") {
      labs = labs.filter((lab) => lab.wilaya === filters.wilaya)
    }

    if (filters.minRating > 0) {
      labs = labs.filter((lab) => lab.rating >= filters.minRating)
    }

    if (filters.verified) {
      labs = labs.filter((lab) => lab.verified)
    }

    if (filters.featured) {
      labs = labs.filter((lab) => lab.featured)
    }

    // Filter by price range
    labs = labs.filter((lab) => {
      const minPrice = Math.min(...lab.prices.map((p) => p.price))
      return minPrice >= filters.minPrice && minPrice <= filters.maxPrice
    })

    // Sort laboratories
    labs = [...labs].sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating
      } else if (sortBy === "reviews") {
        return b.reviewCount - a.reviewCount
      } else if (sortBy === "price-asc") {
        const aPrice = Math.min(...a.prices.map((p) => p.price))
        const bPrice = Math.min(...b.prices.map((p) => p.price))
        return aPrice - bPrice
      } else if (sortBy === "price-desc") {
        const aPrice = Math.min(...a.prices.map((p) => p.price))
        const bPrice = Math.min(...b.prices.map((p) => p.price))
        return bPrice - aPrice
      }
      return 0
    })

    return labs
  }, [searchQuery, filters, sortBy])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          {/* Page Header */}
          <div className="mb-8 space-y-4">
            <h1 className="text-3xl font-bold text-balance">{t("laboratories")}</h1>
            <p className="text-muted-foreground text-pretty">
              {language === "ar"
                ? "استكشف وقارن بين أفضل المختبرات الطبية في الجزائر"
                : "Explorez et comparez les meilleurs laboratoires médicaux en Algérie"}
            </p>

            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder={t("searchPlaceholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Sort Select */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">{language === "ar" ? "الأعلى تقييمًا" : "Mieux notés"}</SelectItem>
                  <SelectItem value="reviews">{language === "ar" ? "الأكثر مراجعة" : "Plus de reviews"}</SelectItem>
                  <SelectItem value="price-asc">
                    {language === "ar" ? "السعر: منخفض إلى مرتفع" : "Prix: Croissant"}
                  </SelectItem>
                  <SelectItem value="price-desc">
                    {language === "ar" ? "السعر: مرتفع إلى منخفض" : "Prix: Décroissant"}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Filters Sidebar */}
            <aside>
              <FilterSidebar filters={filters} onChange={setFilters} />
            </aside>

            {/* Laboratory Grid */}
            <div>
              <div className="mb-4 text-sm text-muted-foreground">
                {filteredLabs.length} {language === "ar" ? "مختبر" : "laboratoire(s)"}
              </div>

              {filteredLabs.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">{t("noResults")}</p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredLabs.map((lab) => (
                    <LaboratoryCard key={lab.id} laboratory={lab} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
