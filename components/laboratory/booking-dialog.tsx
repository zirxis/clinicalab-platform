"use client"

import * as React from "react"
import { Calendar, Clock, User, Phone, Mail, FileText } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/language-provider"
import type { Laboratory, TestPrice } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface BookingDialogProps {
  laboratory: Laboratory
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BookingDialog({ laboratory, open, onOpenChange }: BookingDialogProps) {
  const { t, language } = useLanguage()
  const { toast } = useToast()
  const [selectedDate, setSelectedDate] = React.useState("")
  const [selectedTime, setSelectedTime] = React.useState("")
  const [selectedTest, setSelectedTest] = React.useState<TestPrice | null>(null)
  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  })

  const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedDate || !selectedTime || !selectedTest || !formData.name || !formData.phone) {
      toast({
        title: language === "ar" ? "خطأ" : "Erreur",
        description: language === "ar" ? "يرجى ملء جميع الحقول المطلوبة" : "Veuillez remplir tous les champs requis",
        variant: "destructive",
      })
      return
    }

    toast({
      title: language === "ar" ? "تم الحجز بنجاح!" : "Réservation confirmée!",
      description:
        language === "ar" ? "سنرسل لك رسالة تأكيد قريبًا" : "Vous recevrez un message de confirmation sous peu",
    })

    onOpenChange(false)

    // Reset form
    setSelectedDate("")
    setSelectedTime("")
    setSelectedTest(null)
    setFormData({ name: "", phone: "", email: "", notes: "" })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t("bookAppointment")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Laboratory Info */}
          <div className="rounded-lg bg-muted p-4">
            <h3 className="font-semibold">{language === "ar" ? laboratory.nameAr : laboratory.nameFr}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {language === "ar" ? laboratory.addressAr : laboratory.addressFr}
            </p>
          </div>

          {/* Test Selection */}
          <div className="space-y-2">
            <Label htmlFor="test">{t("selectTest")}</Label>
            <Select
              value={selectedTest?.id || ""}
              onValueChange={(id) => setSelectedTest(laboratory.prices.find((p) => p.id === id) || null)}
            >
              <SelectTrigger id="test">
                <SelectValue placeholder={language === "ar" ? "اختر التحليل" : "Choisir l'analyse"} />
              </SelectTrigger>
              <SelectContent>
                {laboratory.prices.map((test) => (
                  <SelectItem key={test.id} value={test.id}>
                    {language === "ar" ? test.testNameAr : test.testNameFr} - {test.price} {t("da")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <Label htmlFor="date">
              <Calendar className="h-4 w-4 inline mr-2" />
              {t("selectDate")}
            </Label>
            <Input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>

          {/* Time Selection */}
          <div className="space-y-2">
            <Label htmlFor="time">
              <Clock className="h-4 w-4 inline mr-2" />
              {t("selectTime")}
            </Label>
            <Select value={selectedTime} onValueChange={setSelectedTime}>
              <SelectTrigger id="time">
                <SelectValue placeholder={language === "ar" ? "اختر الوقت" : "Choisir l'heure"} />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Patient Info */}
          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold">{t("patientInfo")}</h3>

            <div className="space-y-2">
              <Label htmlFor="name">
                <User className="h-4 w-4 inline mr-2" />
                {t("fullName")}
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                <Phone className="h-4 w-4 inline mr-2" />
                {t("phone")}
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+213"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                <Mail className="h-4 w-4 inline mr-2" />
                {t("email")}
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">
                <FileText className="h-4 w-4 inline mr-2" />
                {t("notes")}
              </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder={language === "ar" ? "ملاحظات إضافية (اختياري)" : "Notes supplémentaires (optionnel)"}
                rows={3}
              />
            </div>
          </div>

          {/* Price Summary */}
          {selectedTest && (
            <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">{t("totalPrice")}:</span>
                <span className="text-2xl font-bold text-primary">
                  {selectedTest.price} {t("da")}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => onOpenChange(false)}
            >
              {t("cancel")}
            </Button>
            <Button type="submit" className="flex-1 medical-button">
              {t("confirmBooking")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
