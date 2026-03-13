import { FileWarning, Calculator, Receipt } from "lucide-react"

const problems = [
  {
    icon: FileWarning,
    title: "Ужасът ЕСТИ",
    description: "Ръчното въвеждане на лични карти отнема часове. Всеки гост означава безкрайно копиране на данни в остарялата система.",
  },
  {
    icon: Calculator,
    title: "Декларация 61",
    description: "Смятането на туристическия данък към Общината води до грешки. Различни ставки, изключения и сложни изчисления.",
  },
  {
    icon: Receipt,
    title: "ДДС по чл. 97а",
    description: "Рискувате глоби от НАП за неплатено ДДС върху комисионните на платформите. Сложна материя, лесни грешки.",
  },
]

export function ProblemSection() {
  return (
    <section className="border-t border-border bg-secondary/30 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Проблемът
          </p>
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Защо губите време и рискувате глоби?
          </h2>
        </div>

        {/* Problem cards */}
        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative rounded-xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:border-primary/20 hover:shadow-md"
            >
              {/* Icon container */}
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                <problem.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {problem.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {problem.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute right-0 top-0 h-16 w-16 overflow-hidden rounded-tr-xl">
                <div className="absolute right-[-32px] top-[-32px] h-16 w-16 rotate-45 bg-gradient-to-br from-destructive/5 to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
