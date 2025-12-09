"use client"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/components/language-provider"
import { User, Mail, Phone, Calendar, Clock, MapPin, Heart } from "lucide-react"
import { mockLaboratories } from "@/lib/mock-data"
import Link from "next/link"

export default function ProfilePage() {
  const { t, language } = useLanguage()

  // Mock user data
  const user = {
    name: language === "ar" ? "أحمد بن علي" : "Ahmed Ben Ali",
    email: "ahmed.benali@example.com",
    phone: "+213 555 123 456",
    avatar: "https://placehold.co/150x150?text=Professional+portrait+of+medical+patient",
  }

  // Mock bookings
  const mockBookings = [
    {
      id: "BK001",
      laboratoryId: "1",
      laboratoryName: language === "ar" ? "المركز الطبي الياسمين" : "Centre Médical El Yasmine",
      date: "2024-01-20",
      time: "09:00",
      testType: language === "ar" ? "تعداد الدم الكامل" : "Numération formule sanguine",
      status: "confirmed" as const,
      price: 800,
    },
    {
      id: "BK002",
      laboratoryId: "2",
      laboratoryName: language === "ar" ? "مختبر باستور" : "Laboratoire Pasteur",
      date: "2024-01-15",
      time: "10:00",
      testType: language === "ar" ? "تحليل الغدة الدرقية" : "Bilan thyroïdien",
      status: "completed" as const,
      price: 2500,
    },
    {
      id: "BK003",
      laboratoryId: "3",
      laboratoryName: language === "ar" ? "مختبر التميز قسنطينة" : "Lab Excellence Constantine",
      date: "2024-01-25",
      time: "14:00",
      testType: language === "ar" ? "فحص الحساسية" : "Panel d'allergie",
      status: "pending" as const,
      price: 4500,
    },
  ]

  const upcomingBookings = mockBookings.filter((b) => b.status === "confirmed" || b.status === "pending")
  const pastBookings = mockBookings.filter((b) => b.status === "completed")

  const favorites = mockLaboratories.slice(0, 2)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20"
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20"
      case "completed":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return language === "ar" ? "مؤكد" : "Confirmé"
      case "pending":
        return language === "ar" ? "قيد الانتظار" : "En attente"
      case "completed":
        return language === "ar" ? "مكتمل" : "Complété"
      default:
        return status
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          {/* Profile Header */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative h-24 w-24 rounded-full overflow-hidden bg-muted">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt="User profile"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left space-y-2">
                  <h1 className="text-2xl font-bold">{user.name}</h1>
                  <div className="flex flex-wrap gap-4 justify-center sm:justify-start text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{user.phone}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="bg-transparent">
                  {t("edit")}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="bookings" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 lg:w-auto">
              <TabsTrigger value="bookings">{t("myBookings")}</TabsTrigger>
              <TabsTrigger value="favorites">{t("favorites")}</TabsTrigger>
            </TabsList>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="space-y-6">
              {/* Upcoming Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle>{t("upcoming")}</CardTitle>
                </CardHeader>
                <CardContent>
                  {upcomingBookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      {language === "ar" ? "لا توجد حجوزات قادمة" : "Aucune réservation à venir"}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {upcomingBookings.map((booking) => (
                        <div key={booking.id} className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border bg-card">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-semibold">{booking.laboratoryName}</h3>
                              <Badge className={getStatusColor(booking.status)}>{getStatusText(booking.status)}</Badge>
                            </div>

                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span>{booking.testType}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.date}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                <span>{booking.time}</span>
                              </div>
                            </div>

                            <div className="text-sm font-semibold text-primary">
                              {booking.price} {t("da")}
                            </div>
                          </div>

                          <div className="flex sm:flex-col gap-2">
                            <Button asChild size="sm" className="flex-1 medical-button">
                              <Link href={`/laboratory/${booking.laboratoryId}`}>{t("viewDetails")}</Link>
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              {t("cancel")}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Past Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle>{t("past")}</CardTitle>
                </CardHeader>
                <CardContent>
                  {pastBookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      {language === "ar" ? "لا توجد حجوزات سابقة" : "Aucune réservation passée"}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {pastBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border bg-card opacity-75"
                        >
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-semibold">{booking.laboratoryName}</h3>
                              <Badge className={getStatusColor(booking.status)}>{getStatusText(booking.status)}</Badge>
                            </div>

                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <User className="h-4 w-4" />
                                <span>{booking.testType}</span>
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.date}</span>
                              </div>
                            </div>

                            <div className="text-sm font-semibold text-primary">
                              {booking.price} {t("da")}
                            </div>
                          </div>

                          <div className="flex sm:flex-col gap-2">
                            <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                              <Link href={`/laboratory/${booking.laboratoryId}`}>
                                {language === "ar" ? "إعادة الحجز" : "Réserver à nouveau"}
                              </Link>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Favorites Tab */}
            <TabsContent value="favorites">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    {t("favorites")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {favorites.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      {language === "ar" ? "لا توجد مختبرات مفضلة" : "Aucun laboratoire favori"}
                    </p>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {favorites.map((lab) => {
                        const name = language === "ar" ? lab.nameAr : lab.nameFr
                        const address = language === "ar" ? lab.addressAr : lab.addressFr
                        return (
                          <div key={lab.id} className="flex flex-col gap-3 p-4 rounded-lg border bg-card">
                            <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                              <img
                                src={lab.images[0] || "/placeholder.svg"}
                                alt={`${name} laboratory exterior`}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="font-semibold text-balance">{name}</h3>
                              <div className="flex items-start gap-2 text-sm text-muted-foreground mt-1">
                                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                <span className="line-clamp-1">{address}</span>
                              </div>
                            </div>
                            <Button asChild className="w-full medical-button">
                              <Link href={`/laboratory/${lab.id}`}>{t("viewDetails")}</Link>
                            </Button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
