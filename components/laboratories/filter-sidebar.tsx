"use client"

import * as React from "react"
import { Filter, X, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { useLanguage } from "@/components/language-provider"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export interface FilterState {
  wilaya: string
  minPrice: number
  maxPrice: number
  minRating: number
  verified: boolean
  featured: boolean
  serviceCategory: string
}

interface FilterSidebarProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

export function FilterSidebar({ filters, onChange }: FilterSidebarProps) {
  const { t, language } = useLanguage()
  const [open, setOpen] = React.useState(false)

  const wilayas = [
    "Alger",
    "Oran",
    "Constantine",
    "Annaba",
    "Blida",
    "Batna",
    "Setif",
    "Tizi Ouzou",
    "Bejaia",
    "Tlemcen",
  ]

  const serviceCategories = [
    { valueAr: "الكل", valueFr: "Tous", value: "all" },
    { valueAr: "أمراض الدم", valueFr: "Hématologie", value: "hematology" },
    { valueAr: "الكيمياء", valueFr: "Chimie", value: "chemistry" },
    { valueAr: "المناعة", valueFr: "Immunologie", value: "immunology" },
    { valueAr: "جزيئية", valueFr: "Moléculaire", value: "molecular" },
    { valueAr: "الغدد الصماء", valueFr: "Endocrinologie", value: "endocrinology" },
  ]

  const handleReset = () => {
    onChange({
      wilaya: "all",
      minPrice: 0,
      maxPrice: 10000,
      minRating: 0,
      verified: false,
      featured: false,
      serviceCategory: "all",
    })
  }

  const FilterContent = () => (
    <div className="space-y-6 py-4">
      {/* Wilaya Filter */}
      <div className="space-y-2">
        <Label>{language === "ar" ? "الولاية" : "Wilaya"}</Label>
        <Select value={filters.wilaya} onValueChange={(value) => onChange({ ...filters, wilaya: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{language === "ar" ? "جميع الولايات" : "Toutes les wilayas"}</SelectItem>
            {wilayas.map((w) => (
              <SelectItem key={w} value={w}>
                {w}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>{language === "ar" ? "نطاق السعر" : "Gamme de prix"}</Label>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {filters.minPrice} {t("da")}
          </span>
          <span className="text-sm text-muted-foreground">-</span>
          <span className="text-sm text-muted-foreground">
            {filters.maxPrice} {t("da")}
          </span>
        </div>
        <Slider
          min={0}
          max={10000}
          step={100}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([min, max]) => onChange({ ...filters, minPrice: min, maxPrice: max })}
          className="mt-2"
        />
      </div>

      {/* Rating Filter */}
      <div className="space-y-3">
        <Label>{language === "ar" ? "الحد الأدنى للتقييم" : "Note minimale"}</Label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() => onChange({ ...filters, minRating: rating === filters.minRating ? 0 : rating })}
              className="group"
            >
              <Star
                className={`h-6 w-6 transition-all ${
                  rating <= filters.minRating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground group-hover:text-yellow-400"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Service Category */}
      <div className="space-y-2">
        <Label>{language === "ar" ? "فئة الخدمة" : "Catégorie de service"}</Label>
        <Select
          value={filters.serviceCategory}
          onValueChange={(value) => onChange({ ...filters, serviceCategory: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {serviceCategories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {language === "ar" ? cat.valueAr : cat.valueFr}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Status Filters */}
      <div className="space-y-3">
        <Label>{language === "ar" ? "الحالة" : "Statut"}</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Checkbox
              id="verified"
              checked={filters.verified}
              onCheckedChange={(checked) => onChange({ ...filters, verified: checked === true })}
            />
            <label htmlFor="verified" className="text-sm cursor-pointer">
              {t("verified")}
            </label>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Checkbox
              id="featured"
              checked={filters.featured}
              onCheckedChange={(checked) => onChange({ ...filters, featured: checked === true })}
            />
            <label htmlFor="featured" className="text-sm cursor-pointer">
              {t("featured")}
            </label>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <Button variant="outline" className="w-full bg-transparent" onClick={handleReset}>
        <X className="h-4 w-4 mr-2" />
        {t("clearFilters")}
      </Button>
    </div>
  )

  return (
    <>
      {/* Mobile Filter */}
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              {t("filters")}
            </Button>
          </SheetTrigger>
          <SheetContent side={language === "ar" ? "right" : "left"}>
            <SheetHeader>
              <SheetTitle>{t("filters")}</SheetTitle>
            </SheetHeader>
            <FilterContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filter */}
      <div className="hidden lg:block">
        <div className="rounded-lg border bg-card p-4">
          <h2 className="text-lg font-semibold mb-4">{t("filters")}</h2>
          <FilterContent />
        </div>
      </div>
    </>
  )
}
