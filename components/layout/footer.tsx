"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { t, language } = useLanguage()

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* About */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-balance">Clinicalab</h3>
            <p className="text-sm text-muted-foreground text-pretty">
              {language === "ar"
                ? "منصة جزائرية لربط المرضى بمختبرات التحاليل الطبية"
                : "Plateforme algérienne pour connecter les patients aux laboratoires médicaux"}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">{language === "ar" ? "روابط سريعة" : "Liens rapides"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link href="/laboratories" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t("laboratories")}
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t("compare")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">{language === "ar" ? "الدعم" : "Support"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground transition-colors">
                  {language === "ar" ? "مركز المساعدة" : "Centre d'aide"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  {language === "ar" ? "اتصل بنا" : "Contactez-nous"}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  {language === "ar" ? "الأسئلة الشائعة" : "FAQ"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">{language === "ar" ? "قانوني" : "Légal"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  {language === "ar" ? "سياسة الخصوصية" : "Politique de confidentialité"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  {language === "ar" ? "شروط الاستخدام" : "Conditions d'utilisation"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} Clinicalab. {language === "ar" ? "جميع الحقوق محفوظة" : "Tous droits réservés"}
          </p>
        </div>
      </div>
    </footer>
  )
}
