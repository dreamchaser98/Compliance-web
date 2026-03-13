"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, CheckCircle, Shield } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        setIsSubmitted(true)
        setTimeout(() => {
          setIsModalOpen(false)
          setIsSubmitted(false)
          setEmail("")
        }, 3000)
      }, 1000)
    }
  }

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(0 0 0 / 0.4)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e")`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 lg:py-32">
        {/* Badge */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground shadow-sm">
            <Shield className="h-4 w-4 text-primary" />
            <span>Специално за български домакини</span>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="mx-auto max-w-4xl text-balance text-center text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Край на ръчното въвеждане в ЕСТИ и глобите от НАП.
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg leading-relaxed text-muted-foreground lg:text-xl">
          Първият софтуер, създаден специално за български Airbnb и Booking домакини. Автоматизирайте регистрациите на гости и генерирайте данъчни справки с един клик.
        </p>

        {/* CTA Button */}
        <div id="cta" className="mt-10 flex justify-center">
          <Button 
            size="lg" 
            className="h-12 gap-2 rounded-lg px-8 text-base font-medium shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            onClick={() => setIsModalOpen(true)}
            aria-label="Запази ранен достъп"
          >
            Запази ранен достъп
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span>Без кредитна карта</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span>GDPR съвместим</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <span>Безплатен пробен период</span>
          </div>
        </div>
      </div>

      {/* Email Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          {!isSubmitted ? (
            <>
              <DialogHeader className="text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <DialogTitle className="text-xl font-semibold">
                  Запази ранен достъп
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm">
                  Бъдете сред първите, които ще получат достъп до платформата.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-2">
                  <Input
                    type="email"
                    placeholder="Вашият имейл адрес"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    className="h-12"
                    aria-label="Имейл адрес"
                  />
                  {error && <p className="text-xs text-destructive">{error}</p>}
                </div>
                <Button type="submit" className="h-12 w-full font-medium" disabled={isLoading}>
                  {isLoading ? "Обработка..." : "Запиши ме"}
                </Button>
              </form>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Ще се свържем само когато сме готови. Без спам.
              </p>
            </>
          ) : (
            <div className="py-8 text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-xl font-semibold">
                Успешна регистрация!
              </DialogTitle>
              <DialogDescription className="mt-2">
                Ще ви уведомим когато платформата е готова.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
