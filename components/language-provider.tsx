"use client"

import * as React from "react"
import type { Language } from "@/lib/types"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<Language>("ar")

  React.useEffect(() => {
    // Load language from localStorage
    const savedLang = localStorage.getItem("clinicalab-language") as Language
    if (savedLang && (savedLang === "ar" || savedLang === "fr")) {
      setLanguageState(savedLang)
      document.documentElement.setAttribute("dir", savedLang === "ar" ? "rtl" : "ltr")
      document.documentElement.setAttribute("lang", savedLang)
    } else {
      document.documentElement.setAttribute("dir", "rtl")
      document.documentElement.setAttribute("lang", "ar")
    }
  }, [])

  const setLanguage = React.useCallback((lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("clinicalab-language", lang)
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr")
    document.documentElement.setAttribute("lang", lang)
  }, [])

  const t = React.useCallback(
    (key: string): string => {
      const translations = {
        ar: {
          home: "الرئيسية",
          search: "البحث",
          laboratories: "المختبرات",
          compare: "مقارنة",
          profile: "الملف الشخصي",
          heroTitle: "اعثر على أفضل المختبرات الطبية",
          heroSubtitle: "احجز تحاليلك الطبية بسهولة وشفافية في جميع أنحاء الجزائر",
          searchPlaceholder: "ابحث عن مختبر، تحليل، أو ولاية...",
          searchButton: "بحث",
          featuredLabs: "مختبرات مميزة",
          reviews: "تقييم",
          verified: "موثق",
          viewDetails: "عرض التفاصيل",
          bookNow: "احجز الآن",
          da: "دج",
        },
        fr: {
          home: "Accueil",
          search: "Rechercher",
          laboratories: "Laboratoires",
          compare: "Comparer",
          profile: "Profil",
          heroTitle: "Trouvez les meilleurs laboratoires médicaux",
          heroSubtitle: "Réservez vos analyses médicales facilement et en toute transparence dans toute l'Algérie",
          searchPlaceholder: "Rechercher un laboratoire, analyse ou wilaya...",
          searchButton: "Rechercher",
          featuredLabs: "Laboratoires en vedette",
          reviews: "avis",
          verified: "Vérifié",
          viewDetails: "Voir détails",
          bookNow: "Réserver",
          da: "DA",
        },
      }

      return translations[language][key as keyof (typeof translations)["ar"]] || key
    },
    [language],
  )

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = React.useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
