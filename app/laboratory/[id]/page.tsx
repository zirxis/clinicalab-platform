"use client"

import * as React from "react"
import { useParams, useSearchParams } from "next/navigation"
import { MapPin, Phone, Mail, Clock, Star, CheckCircle2, Heart, Share2, Calendar } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingDialog } from "@/components/laboratory/booking-dialog"
import { useLanguage } from "@/components/language-provider"
import { mockLaboratories } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function LaboratoryDetailPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const { t, language } = useLanguage()
  const [bookingOpen, setBookingOpen] = React.useState(searchParams.get("book") === "true")
  const [isFavorite, setIsFavorite] = React.useState(false)
  const [activeImage, setActiveImage] = React.useState(0)

  const laboratory = mockLaboratories.find((lab) => lab.id === params.id)

  if (!laboratory) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">{t("error")}</h1>
            <p className="text-muted-foreground">
              {language === "ar" ? "المختبر غير موجود" : "Laboratoire introuvable"}
            </p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const name = language === "ar" ? laboratory.nameAr : laboratory.nameFr
  const description = language === "ar" ? laboratory.descriptionAr : laboratory.descriptionFr
  const address = language === "ar" ? laboratory.addressAr : laboratory.addressFr

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          {/* Image Gallery */}
          <div className="grid gap-4 mb-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                <img
                  src={laboratory.images[activeImage] || "/placeholder.svg"}
                  alt={`${name} view ${activeImage + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {laboratory.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "relative aspect-video rounded-md overflow-hidden bg-muted border-2 transition-all",
                      activeImage === idx ? "border-primary" : "border-transparent",
                    )}
                  >
                    <img
                      src={img || "/placeholder.svg"}
                      alt={`${name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Info Card */}
            <Card className="lg:sticky lg:top-24 h-fit">
              <CardHeader>
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-2xl text-balance">{name}</CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        {laboratory.verified && (
                          <Badge variant="default">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {t("verified")}
                          </Badge>
                        )}
                        {laboratory.featured && <Badge variant="secondary">{t("featured")}</Badge>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-lg">{laboratory.rating}</span>
                    <span className="text-muted-foreground">
                      ({laboratory.reviewCount} {t("reviews")})
                    </span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
                    <span>{address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                    <a href={`tel:${laboratory.phone}`} className="hover:text-primary">
                      {laboratory.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                    <a href={`mailto:${laboratory.email}`} className="hover:text-primary">
                      {laboratory.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 medical-button" onClick={() => setBookingOpen(true)}>
                    <Calendar className="h-4 w-4 mr-2" />
                    {t("bookNow")}
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => setIsFavorite(!isFavorite)}>
                    <Heart className={cn("h-4 w-4", isFavorite && "fill-destructive text-destructive")} />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Information */}
          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto">
              <TabsTrigger value="about">{t("aboutLab")}</TabsTrigger>
              <TabsTrigger value="services">{t("services")}</TabsTrigger>
              <TabsTrigger value="doctors">{t("doctors")}</TabsTrigger>
              <TabsTrigger value="prices">{t("prices")}</TabsTrigger>
            </TabsList>

            {/* About Tab */}
            <TabsContent value="about" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t("aboutLab")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-pretty">{description}</p>

                  {/* Opening Hours */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      {t("openingHours")}
                    </h3>
                    <div className="space-y-2">
                      {laboratory.openingHours.map((schedule) => (
                        <div key={schedule.day} className="flex justify-between text-sm">
                          <span>{language === "ar" ? schedule.dayAr : schedule.day}</span>
                          <span className="text-muted-foreground">
                            {schedule.open} - {schedule.close}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Equipment */}
                  <div>
                    <h3 className="font-semibold mb-3">{t("equipment")}</h3>
                    <div className="flex flex-wrap gap-2">
                      {laboratory.equipment.map((eq) => (
                        <Badge key={eq.id} variant={eq.modern ? "default" : "secondary"}>
                          {language === "ar" ? eq.nameAr : eq.nameFr}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Services Tab */}
            <TabsContent value="services">
              <Card>
                <CardHeader>
                  <CardTitle>{t("services")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {laboratory.services.map((service) => (
                      <div key={service.id} className="flex items-start gap-3 p-4 rounded-lg border bg-card">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium">{language === "ar" ? service.nameAr : service.nameFr}</h4>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? service.categoryAr : service.categoryFr}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Doctors Tab */}
            <TabsContent value="doctors">
              <Card>
                <CardHeader>
                  <CardTitle>{t("doctors")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {laboratory.doctors.map((doctor) => (
                      <div key={doctor.id} className="flex flex-col items-center text-center space-y-3">
                        <div className="relative h-24 w-24 rounded-full overflow-hidden bg-muted">
                          <img
                            src={doctor.image || "/placeholder.svg"}
                            alt={`${doctor.name} portrait`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold">{doctor.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? doctor.specialtyAr : doctor.specialtyFr}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {doctor.experience} {t("yearsExperience")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Prices Tab */}
            <TabsContent value="prices">
              <Card>
                <CardHeader>
                  <CardTitle>{t("prices")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {laboratory.prices.map((test) => (
                      <div key={test.id} className="flex items-center justify-between p-4 rounded-lg border bg-card">
                        <div className="flex-1">
                          <h4 className="font-medium">{language === "ar" ? test.testNameAr : test.testNameFr}</h4>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? test.categoryAr : test.categoryFr} • {test.duration}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            {test.price} {t("da")}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />

      {/* Booking Dialog */}
      <BookingDialog laboratory={laboratory} open={bookingOpen} onOpenChange={setBookingOpen} />
    </div>
  )
}
