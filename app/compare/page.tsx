"use client"

import * as React from "react"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { mockLaboratories } from "@/lib/mock-data"
import { MapPin, Star, CheckCircle2, X, Plus } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ComparePage() {
  const { t, language } = useLanguage()
  const [selectedLabs, setSelectedLabs] = React.useState<string[]>([mockLaboratories[0].id, mockLaboratories[1].id])

  const laboratories = selectedLabs.map((id) => mockLaboratories.find((lab) => lab.id === id)).filter(Boolean)

  const handleSelectLab = (index: number, labId: string) => {
    const newSelection = [...selectedLabs]
    newSelection[index] = labId
    setSelectedLabs(newSelection)
  }

  const handleRemoveLab = (index: number) => {
    const newSelection = selectedLabs.filter((_, i) => i !== index)
    setSelectedLabs(newSelection)
  }

  const handleAddSlot = () => {
    if (selectedLabs.length < 4) {
      setSelectedLabs([...selectedLabs, ""])
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          {/* Page Header */}
          <div className="mb-8 space-y-4">
            <h1 className="text-3xl font-bold text-balance">{t("compareLabs")}</h1>
            <p className="text-muted-foreground text-pretty">
              {language === "ar"
                ? "قارن بين المختبرات من حيث الخدمات والأسعار والتقييمات"
                : "Comparez les laboratoires en termes de services, prix et évaluations"}
            </p>
          </div>

          {/* Laboratory Selection */}
          <div className="grid gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {selectedLabs.map((labId, index) => (
              <div key={index} className="relative">
                <Select value={labId} onValueChange={(value) => handleSelectLab(index, value)}>
                  <SelectTrigger>
                    <SelectValue placeholder={language === "ar" ? "اختر مختبرًا" : "Choisir un laboratoire"} />
                  </SelectTrigger>
                  <SelectContent>
                    {mockLaboratories.map((lab) => (
                      <SelectItem key={lab.id} value={lab.id}>
                        {language === "ar" ? lab.nameAr : lab.nameFr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedLabs.length > 2 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                    onClick={() => handleRemoveLab(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            {selectedLabs.length < 4 && (
              <Button variant="outline" onClick={handleAddSlot} className="h-10 bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                {language === "ar" ? "أضف مختبرًا" : "Ajouter un laboratoire"}
              </Button>
            )}
          </div>

          {/* Comparison Table */}
          {laboratories.length >= 2 && (
            <div className="overflow-x-auto">
              <div className="min-w-max space-y-4">
                {/* Laboratory Cards */}
                <div
                  className="grid gap-4"
                  style={{ gridTemplateColumns: `repeat(${laboratories.length}, minmax(280px, 1fr))` }}
                >
                  {laboratories.map((lab: any) => {
                    const name = language === "ar" ? lab.nameAr : lab.nameFr
                    const address = language === "ar" ? lab.addressAr : lab.addressFr
                    return (
                      <Card key={lab.id}>
                        <CardContent className="p-6 space-y-4">
                          {/* Image */}
                          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                            <img
                              src={lab.images[0] || "/placeholder.svg"}
                              alt={`${name} laboratory facility`}
                              className="h-full w-full object-cover"
                            />
                            {lab.verified && (
                              <Badge className="absolute top-2 left-2">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                {t("verified")}
                              </Badge>
                            )}
                          </div>

                          {/* Name & Rating */}
                          <div>
                            <h3 className="font-semibold text-lg text-balance line-clamp-1">{name}</h3>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{lab.rating}</span>
                              <span className="text-sm text-muted-foreground">({lab.reviewCount})</span>
                            </div>
                          </div>

                          {/* Location */}
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                            <span className="line-clamp-2">{address}</span>
                          </div>

                          {/* Services Count */}
                          <div className="text-sm">
                            <span className="font-semibold">{lab.services.length}</span>
                            <span className="text-muted-foreground"> {t("services")}</span>
                          </div>

                          {/* Price Range */}
                          <div className="text-sm">
                            <span className="text-muted-foreground">
                              {language === "ar" ? "السعر من" : "Prix à partir de"}:{" "}
                            </span>
                            <span className="font-bold text-primary">
                              {Math.min(...lab.prices.map((p: any) => p.price))} {t("da")}
                            </span>
                          </div>

                          {/* Action Button */}
                          <Button asChild className="w-full medical-button">
                            <Link href={`/laboratory/${lab.id}`}>{t("viewDetails")}</Link>
                          </Button>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {/* Comparison Rows */}
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {/* Services Comparison */}
                      <div>
                        <h3 className="font-semibold mb-3">{t("services")}</h3>
                        <div
                          className="grid gap-4"
                          style={{ gridTemplateColumns: `repeat(${laboratories.length}, minmax(280px, 1fr))` }}
                        >
                          {laboratories.map((lab: any) => (
                            <div key={lab.id} className="space-y-2">
                              {lab.services.slice(0, 5).map((service: any) => (
                                <div key={service.id} className="flex items-center gap-2 text-sm">
                                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                                  <span className="line-clamp-1">
                                    {language === "ar" ? service.nameAr : service.nameFr}
                                  </span>
                                </div>
                              ))}
                              {lab.services.length > 5 && (
                                <div className="text-xs text-muted-foreground">
                                  +{lab.services.length - 5} {language === "ar" ? "المزيد" : "plus"}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Doctors Comparison */}
                      <div className="border-t pt-6">
                        <h3 className="font-semibold mb-3">{t("doctors")}</h3>
                        <div
                          className="grid gap-4"
                          style={{ gridTemplateColumns: `repeat(${laboratories.length}, minmax(280px, 1fr))` }}
                        >
                          {laboratories.map((lab: any) => (
                            <div key={lab.id} className="space-y-2">
                              {lab.doctors.map((doctor: any) => (
                                <div key={doctor.id} className="text-sm">
                                  <div className="font-medium">{doctor.name}</div>
                                  <div className="text-muted-foreground">
                                    {language === "ar" ? doctor.specialtyAr : doctor.specialtyFr}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Opening Hours */}
                      <div className="border-t pt-6">
                        <h3 className="font-semibold mb-3">{t("openingHours")}</h3>
                        <div
                          className="grid gap-4"
                          style={{ gridTemplateColumns: `repeat(${laboratories.length}, minmax(280px, 1fr))` }}
                        >
                          {laboratories.map((lab: any) => (
                            <div key={lab.id} className="space-y-1 text-sm">
                              {lab.openingHours.slice(0, 3).map((schedule: any) => (
                                <div key={schedule.day} className="flex justify-between">
                                  <span>{language === "ar" ? schedule.dayAr : schedule.day}</span>
                                  <span className="text-muted-foreground">
                                    {schedule.open}-{schedule.close}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
