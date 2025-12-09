"use client"

import { Search, FileSearch, Calendar, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { Card, CardContent } from "@/components/ui/card"

export function HowItWorks() {
  const { language } = useLanguage()

  const steps = [
    {
      icon: Search,
      titleAr: "ابحث عن مختبر",
      titleFr: "Rechercher un laboratoire",
      descriptionAr: "ابحث في قاعدة البيانات الشاملة للمختبرات في جميع أنحاء الجزائر",
      descriptionFr: "Recherchez dans notre base de données complète de laboratoires à travers l'Algérie",
    },
    {
      icon: FileSearch,
      titleAr: "قارن واختر",
      titleFr: "Comparer et choisir",
      descriptionAr: "قارن الأسعار والخدمات والتقييمات لاختيار الأنسب لك",
      descriptionFr: "Comparez les prix, services et avis pour choisir le meilleur",
    },
    {
      icon: Calendar,
      titleAr: "احجز موعدك",
      titleFr: "Réservez votre rendez-vous",
      descriptionAr: "احجز موعدك بسهولة واختر التاريخ والوقت المناسب",
      descriptionFr: "Réservez facilement et choisissez votre date et heure",
    },
    {
      icon: CheckCircle,
      titleAr: "استلم التأكيد",
      titleFr: "Recevez la confirmation",
      descriptionAr: "احصل على تأكيد فوري وتذكير قبل موعدك",
      descriptionFr: "Obtenez une confirmation instantanée et un rappel",
    },
  ]

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold text-balance">
            {language === "ar" ? "كيف يعمل Clinicalab" : "Comment fonctionne Clinicalab"}
          </h2>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
            {language === "ar"
              ? "أربع خطوات بسيطة للحصول على خدمات التحاليل الطبية"
              : "Quatre étapes simples pour accéder aux services de laboratoire"}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card key={index} className="relative border-2">
                <CardContent className="p-6 text-center space-y-4">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="mx-auto h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mt-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-lg text-balance">
                    {language === "ar" ? step.titleAr : step.titleFr}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground text-pretty">
                    {language === "ar" ? step.descriptionAr : step.descriptionFr}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
