import Image from "next/image";
import { Navigation } from "@/components/Navigation";
import { WorkCard } from "@/components/WorkCard";
import { ProcessCard } from "@/components/ProcessCard";
import { SectionCaption } from "@/components/SectionCaption";
import { Status } from "@/components/Status";
import { HeroActions, WriteButton } from "./HeroActions";
import portrait from "@/assets/hero-portrait.jpg";
import giftifyCover from "@/assets/giftifycorp-cover.png";
import torontoCover from "@/assets/toronto-cupcake-cover.webp";
import travelPlanCover from "@/assets/travelplan-cover.webp";

const steps = [
  { title: "01 · Дослідження", description: "Аналіз конкурентів і сайту для виявлення сильних сторін та проблем інтерфейсу" },
  { title: "02 · Визначення", description: "Персони та метод JTBD: хто користується продуктом і яку задачу він вирішує." },
  { title: "03 · Ідеї та структура", description: "Брейншторм функцій і user flow: як користувач проходить шлях від ідеї до результату." },
  { title: "04 · Дизайн", description: "Детальні інтерфейси, UI-кіт і адаптивні версії для різних пристроїв." },
];

const cases = [
  {
    title: "GiftifyCorp",
    kind: "team" as const,
    description: "Платформа для корпоративних подарунків: від кампанії до відстеження замовлень.",
    cover: giftifyCover,
    coverAlt: "Макет сайту GiftifyCorp на ноутбуці",
  },
  {
    title: "Toronto Cupcake",
    kind: "solo" as const,
    description: "Редизайн сайту кондитерської: сучасний інтерфейс, проста навігація, смачна подача.",
    cover: torontoCover,
    coverAlt: "Редизайн сайту Toronto Cupcake на ноутбуці",
  },
  {
    title: "TravelPlan",
    kind: "team" as const,
    description: "Мобільний застосунок для планування подорожей, бронювання й керування поїздками.",
    cover: travelPlanCover,
    coverAlt: "Мобільний застосунок TravelPlan на смартфоні",
  },
];

const navItems = [
  { label: "Кейси", href: "#cases" },
  { label: "Про мене", href: "#about" },
  { label: "Контакти", href: "#contacts" },
];

export default function Home() {
  return (
    <main className="px-6 pt-6 pb-12 min-[861px]:px-[6.5rem] min-[861px]:pt-11 min-[861px]:pb-[5.75rem]">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-head text-logo text-ink">Юлія Самолига</p>
        <div className="flex items-center gap-6">
          <Navigation items={navItems} />
          <WriteButton />
        </div>
      </header>

      <div className="mt-4">
        <SectionCaption number="01" title="Головна сторінка" />
      </div>

      <section className="mt-6 grid gap-7 min-[861px]:grid-cols-[25.5rem_1fr] min-[861px]:gap-[6.5rem]">
        <div className="relative aspect-portrait w-full min-[861px]:aspect-auto min-[861px]:min-h-[30.8rem]">
          <Image
            src={portrait}
            alt="Юлія Самолига"
            priority
            fill
            sizes="(min-width: 861px) 408px, 100vw"
            className="object-cover rounded-card"
          />
        </div>
        <div className="flex flex-col justify-between gap-7">
          <div className="flex flex-col gap-6">
            <h1 className="font-head text-display text-ink min-[861px]:-mt-[0.2em]">Junior UI/UX Designer</h1>
            <p className="font-body text-lead text-ink-muted">
              Перетворюю ідеї на зрозумілі та зручні інтерфейси.
              <br />
              Працюю з SaaS / B2B та e-commerce продуктами, орієнтуючись на потреби
              користувачів і цілі бізнесу.
            </p>
          </div>
          <Status>Відкрита до проєктної співпраці та Junior full-time</Status>
          <HeroActions />
        </div>
      </section>

      <section id="process" className="mt-section scroll-mt-6 pb-section">
        <SectionCaption number="02" title="Процес роботи" />
        <div className="mt-6 grid grid-cols-1 gap-6 min-[561px]:grid-cols-2 min-[861px]:grid-cols-4">
          {steps.map((step) => (
            <ProcessCard key={step.title} {...step} />
          ))}
        </div>
      </section>

      <section id="cases" className="scroll-mt-6 pb-section">
        <SectionCaption number="03" title="Кейси" />
        <div className="mt-6 grid grid-cols-1 gap-6 min-[561px]:grid-cols-3">
          {cases.map((item) => (
            <WorkCard key={item.title} href="#cases" {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}
