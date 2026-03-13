import { ScanLine, FileText, ShieldCheck, ArrowRight } from "lucide-react"

const solutions = [
  {
    icon: ScanLine,
    title: "Скенер за Лични Карти",
    description: "Снимайте или качете файл с лична карта. Данните се извличат автоматично и се изпращат директно в ЕСТИ.",
    features: ["OCR технология", "Снимка или файл", "Автоматично попълване"],
  },
  {
    icon: FileText,
    title: "Готови Данъчни Справки",
    description: "Генерирайте PDF и CSV справки за счетоводителя с един клик. Декларация 61, ДДС калкулации и още.",
    features: ["PDF/CSV експорт", "За счетоводителя", "Автоматични изчисления"],
  },
  {
    icon: ShieldCheck,
    title: "Защита при Проверка",
    description: "Дигитален регистър с всички гости и документи. Готови сте за всяка проверка от властите.",
    features: ["Дигитален архив", "История на гостите", "Бързо търсене"],
  },
]

export function SolutionSection() {
  return (
    <section className="border-t border-border bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Решението
          </p>
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Всичко става автоматично
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Спестете часове ежедневно и елиминирайте грешките с нашата интелигентна платформа.
          </p>
        </div>

        {/* Solution cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
            >
              {/* Number badge */}
              <div className="absolute -top-3 left-6 flex h-6 items-center justify-center rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <solution.icon className="h-7 w-7" />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                {solution.title}
              </h3>
              <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                {solution.description}
              </p>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-2">
                {solution.features.map((feature, featureIndex) => (
                  <span
                    key={featureIndex}
                    className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Научете повече за функциите
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
