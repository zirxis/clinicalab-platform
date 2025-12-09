export interface Laboratory {
  id: string
  name: string
  nameAr: string
  nameFr: string
  description: string
  descriptionAr: string
  descriptionFr: string
  address: string
  addressAr: string
  addressFr: string
  wilaya: string
  phone: string
  email: string
  rating: number
  reviewCount: number
  images: string[]
  featured: boolean
  verified: boolean
  openingHours: {
    day: string
    dayAr: string
    open: string
    close: string
  }[]
  services: Service[]
  doctors: Doctor[]
  equipment: Equipment[]
  prices: TestPrice[]
}

export interface Service {
  id: string
  name: string
  nameAr: string
  nameFr: string
  category: string
  categoryAr: string
  categoryFr: string
  available: boolean
}

export interface Doctor {
  id: string
  name: string
  specialty: string
  specialtyAr: string
  specialtyFr: string
  experience: number
  image: string
}

export interface Equipment {
  id: string
  name: string
  nameAr: string
  nameFr: string
  type: string
  modern: boolean
}

export interface TestPrice {
  id: string
  testName: string
  testNameAr: string
  testNameFr: string
  price: number
  duration: string
  category: string
  categoryAr: string
  categoryFr: string
}

export interface Booking {
  id: string
  laboratoryId: string
  laboratoryName: string
  date: string
  time: string
  testType: string
  testTypeAr: string
  testTypeFr: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  patientName: string
  patientPhone: string
  patientEmail: string
  price: number
  notes?: string
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  bookings: Booking[]
  favorites: string[] // Laboratory IDs
}

export type Language = "ar" | "fr"
