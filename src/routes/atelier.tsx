import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MessageCircle,
  MicVocal,
  PenLine,
  Phone,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import brochureAsset from "@/assets/mensche-english-atelier-brochure.jpg.asset.json";
import curriculumAsset from "@/assets/mensche-english-atelier-curriculum.jpg.asset.json";
import logoAsset from "@/assets/mensche-english-atelier-logo.jpg.asset.json";
import { atelierPrograms, atelierServices } from "@/lib/atelier-programs";

const serviceIcons = [BookOpen, PenLine, MicVocal, BriefcaseBusiness, MessageCircle, Search];

export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "Mensché English Atelier | Private English Tutoring" },
      {
        name: "description",
        content:
          "Private English tutoring with Stephen Odhiambo Ochieng. Build confident speaking, writing, public speaking, and professional communication skills.",
      },
      { property: "og:title", content: "Mensché English Atelier | Learn, Improve, Excel" },
      {
        property: "og:description",
        content:
          "Personal English lessons for everyday confidence, academic progress, and professional communication.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AtelierPage,
});

function whatsappUrl(message: string) {
  return `https://wa.me/254705940046?text=${encodeURIComponent(message)}`;
}

function AtelierPage() {
  return (
    <main className="atelier-site min-h-screen bg-atelier-ivory text-atelier-navy">
      <header className="sticky top-0 z-30 border-b border-atelier-line bg-atelier-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-3 md:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Mensché English Atelier home">
            <img className="h-12 w-12 object-contain" src={logoAsset.url} alt="" />
            <span className="flex flex-col">
              <span className="font-atelier-serif text-lg font-semibold leading-none">Mensché</span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em]">English Atelier</span>
            </span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm md:flex">
            <a className="transition hover:text-atelier-gold" href="#approach">Our approach</a>
            <a className="transition hover:text-atelier-gold" href="#programs">Programs</a>
            <a className="transition hover:text-atelier-gold" href="#tutor">Your tutor</a>
            <a className="transition hover:text-atelier-gold" href="#contact">Contact</a>
          </nav>
          <Button asChild className="h-auto rounded-full bg-atelier-navy px-5 py-2.5 text-atelier-paper hover:bg-atelier-navy/90">
            <a href={whatsappUrl("Hello, I would like to ask about English tutoring.")} target="_blank" rel="noreferrer">
              <MessageCircle />
              <span className="hidden sm:inline">Start a conversation</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </Button>
        </div>
      </header>

      <section id="top" className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:pb-20 md:pt-16">
        <div>
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-atelier-gold">
            <span className="h-px w-9 bg-atelier-gold" />
            Private English tutoring · Nairobi & online
          </p>
          <h1 className="max-w-2xl font-atelier-serif text-5xl leading-[1.07] md:text-7xl">
            Find your words. <span className="text-atelier-gold">Find your voice.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-atelier-muted md:text-lg md:leading-8">
            Personal English lessons that help you speak with ease, write with purpose, and express yourself with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-auto rounded-full bg-atelier-navy px-6 py-3 text-atelier-paper hover:bg-atelier-navy/90">
              <a href={whatsappUrl("Hello, I would like to begin English lessons with Mensché English Atelier.")} target="_blank" rel="noreferrer">
                Find your program <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-full border-atelier-gold px-6 py-3 text-atelier-navy hover:bg-atelier-paper">
              <a href="#programs">Explore lessons <ArrowDown /></a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t border-atelier-line pt-5 text-sm text-atelier-muted">
            <span>One-to-one learning</span>
            <span>All proficiency levels</span>
            <span>Flexible schedules</span>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center">
          <div aria-hidden className="absolute inset-5 rounded-full border border-atelier-gold/30" />
          <img
            className="relative z-10 aspect-square w-full object-contain"
            src={logoAsset.url}
            alt="Mensché English Atelier — The Art of Language. The Science of Expression."
            fetchPriority="high"
          />
          <p className="absolute bottom-1 z-20 bg-atelier-paper px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-atelier-gold md:bottom-4">
            Learn · Improve · Excel
          </p>
        </div>
      </section>

      <section aria-label="Atelier learning approach" className="border-y border-atelier-line bg-atelier-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 text-center md:grid-cols-4 md:px-8">
          <Promise icon={<GraduationCap />} title="Personal guidance" />
          <Promise icon={<BookOpen />} title="Clear learning path" />
          <Promise icon={<MessageCircle />} title="Practical English" />
          <Promise icon={<ArrowUpRight />} title="Progress with purpose" />
        </div>
      </section>

      <section id="approach" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <SectionIntro
          eyebrow="What we offer"
          title="English for the moments that matter."
          description="Build skills you can use in the classroom, at work, on stage, and in everyday conversation."
        />
        <div className="mt-10 grid gap-x-9 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {atelierServices.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <article key={service.title} className="border-t border-atelier-line pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-atelier-gold">0{index + 1}</span>
                  {Icon ? <Icon aria-hidden className="h-5 w-5 text-atelier-gold" /> : null}
                </div>
                <h3 className="mt-5 font-atelier-serif text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-atelier-muted">{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="tutor" className="bg-atelier-navy text-atelier-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-atelier-gold">Your tutor</p>
            <h2 className="mt-4 font-atelier-serif text-4xl leading-tight md:text-5xl">Meet Stephen Odhiambo Ochieng</h2>
            <p className="mt-2 font-atelier-serif text-lg italic text-atelier-paper/75">English Language Tutor & Strategist</p>
          </div>
          <div className="max-w-2xl border-l border-atelier-gold/60 pl-6 md:pl-9">
            <p className="text-base leading-7 text-atelier-paper/85 md:text-lg md:leading-8">
              Stephen brings more than five years of English tutoring experience and over seven years in digital publishing and editorial management. His lessons are supportive, practical, and shaped around each learner’s goals.
            </p>
            <ul className="mt-7 grid gap-3 text-sm text-atelier-paper/85 sm:grid-cols-2">
              <li className="flex gap-3"><span className="text-atelier-gold">◆</span>Private lessons in Nairobi and online</li>
              <li className="flex gap-3"><span className="text-atelier-gold">◆</span>Learning for every proficiency level</li>
              <li className="flex gap-3"><span className="text-atelier-gold">◆</span>Flexible lesson times</li>
              <li className="flex gap-3"><span className="text-atelier-gold">◆</span>Clear feedback and guided practice</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="programs" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <SectionIntro
          eyebrow="Monthly programs"
          title="Choose the level that fits your next step."
          description="Focused English instruction, with lessons tailored to your pace and communication goals."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {atelierPrograms.map((program) => {
            const advanced = program.name === "Advanced English Skills";
            const textTone = advanced ? "text-atelier-paper" : "text-atelier-navy";
            const message = `Hello, I am interested in the ${program.name} program at USD ${program.priceUsd} per month.`;

            return (
              <article key={program.name} className={`flex flex-col border p-7 md:p-9 ${advanced ? "border-atelier-navy bg-atelier-navy text-atelier-paper" : "border-atelier-line bg-atelier-paper text-atelier-navy"}`}>
                <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${advanced ? "text-atelier-gold" : "text-atelier-gold"}`}>{program.level}</p>
                <h3 className={`mt-4 font-atelier-serif text-3xl font-semibold ${textTone}`}>{program.name}</h3>
                <p className={`mt-3 text-sm leading-6 ${advanced ? "text-atelier-paper/75" : "text-atelier-muted"}`}>{program.summary} {program.audience}</p>
                <p className={`mt-7 flex items-baseline gap-2 border-t pt-5 ${advanced ? "border-atelier-gold/50" : "border-atelier-line"}`}>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-atelier-gold">USD</span>
                  <span className={`font-atelier-serif text-5xl font-semibold ${textTone}`}>{program.priceUsd}</span>
                  <span className={`text-sm ${advanced ? "text-atelier-paper/70" : "text-atelier-muted"}`}>/ month</span>
                </p>
                <ul className="mt-6 grid gap-3 text-sm">
                  {program.lessons.map((lesson) => (
                    <li key={lesson} className={`flex gap-3 ${advanced ? "text-atelier-paper/85" : "text-atelier-muted"}`}>
                      <span className="text-atelier-gold">✓</span>{lesson}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`mt-8 h-auto w-full rounded-full px-5 py-3 ${advanced ? "bg-atelier-gold text-atelier-navy hover:bg-atelier-gold/90" : "bg-atelier-navy text-atelier-paper hover:bg-atelier-navy/90"}`}>
                  <a href={whatsappUrl(message)} target="_blank" rel="noreferrer">
                    Ask about this program <ArrowRight />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      <section id="curriculum" className="border-y border-atelier-line bg-atelier-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[0.85fr_1.15fr] md:px-8 md:py-20">
          <div>
            <SectionIntro
              eyebrow="A clear path forward"
              title="Learn the skill. Put it to work."
              description="Move from everyday English foundations into advanced academic, public-speaking, and professional communication."
            />
            <Button asChild variant="outline" className="mt-7 h-auto rounded-full border-atelier-gold px-5 py-3 text-atelier-navy hover:bg-atelier-ivory">
              <a href={curriculumAsset.url} target="_blank" rel="noreferrer">
                View full curriculum <ArrowUpRight />
              </a>
            </Button>
          </div>
          <a href={curriculumAsset.url} target="_blank" rel="noreferrer" className="block border border-atelier-line bg-atelier-ivory p-2 transition hover:border-atelier-gold">
            <img className="w-full object-contain" src={curriculumAsset.url} alt="Course outline for Basic and Advanced English Skills" loading="lazy" />
          </a>
        </div>
      </section>

      <section id="brochure" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_0.8fr] md:px-8 md:py-20">
        <a href={brochureAsset.url} target="_blank" rel="noreferrer" className="block border border-atelier-line bg-atelier-paper p-2 transition hover:border-atelier-gold">
          <img className="w-full object-contain" src={brochureAsset.url} alt="Mensché English Atelier course brochure" loading="lazy" />
        </a>
        <div>
          <SectionIntro
            eyebrow="The Atelier"
            title="The art of language. The science of expression."
            description="Good English creates more than clear sentences: it makes room for ideas, opportunity, and connection."
          />
          <Button asChild variant="outline" className="mt-7 h-auto rounded-full border-atelier-gold px-5 py-3 text-atelier-navy hover:bg-atelier-paper">
            <a href={brochureAsset.url} target="_blank" rel="noreferrer">
              Open the course brochure <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>

      <section id="contact" className="bg-atelier-navy text-atelier-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-atelier-gold">Get in touch</p>
            <h2 className="mt-4 max-w-xl font-atelier-serif text-4xl leading-tight md:text-5xl">Your next conversation starts here.</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-atelier-paper/75">Tell Stephen what you want to improve. Together, you’ll find a program that fits.</p>
          </div>
          <div className="grid content-center gap-4 border-t border-atelier-gold/50 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <ContactLine icon={<Phone />} label="Call or WhatsApp" href="tel:+254705940046" value="+254 705 940 046" />
            <ContactLine icon={<Phone />} label="Alternate number" href="tel:+254735003466" value="+254 735 003 466" />
            <ContactLine icon={<Mail />} label="Email" href="mailto:harisongreat@gmail.com" value="harisongreat@gmail.com" />
            <Button asChild className="mt-2 h-auto justify-between rounded-full bg-atelier-gold px-5 py-3 text-atelier-navy hover:bg-atelier-gold/90">
              <a href={whatsappUrl("Hello, I would like to learn more about Mensché English Atelier.")} target="_blank" rel="noreferrer">
                Message Stephen on WhatsApp <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-atelier-navy text-atelier-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-atelier-gold/40 px-5 py-7 text-xs md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p>© {new Date().getFullYear()} Mensché English Atelier. All rights reserved.</p>
            <p className="mt-1 text-atelier-paper/60">All content, design, and code are proprietary and may not be copied or reused.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-atelier-paper/70">Website designed & developed by Areeb Khan</span>
            <Button asChild variant="outline" className="h-auto rounded-full border-atelier-gold px-4 py-2 text-atelier-paper hover:bg-atelier-paper/10">
              <a href="https://wa.me/919580111566" target="_blank" rel="noreferrer">
                <MessageCircle /> Chat with Areeb
              </a>
            </Button>
            <Link to="/" className="inline-flex items-center gap-1 text-atelier-paper/65 transition hover:text-atelier-gold">
              Stephen’s portfolio <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-atelier-gold">{eyebrow}</p>
      <h2 className="mt-3 font-atelier-serif text-3xl leading-tight md:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-atelier-muted md:text-base">{description}</p>
    </div>
  );
}

function Promise({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center justify-center gap-3 text-sm font-medium">
      <span className="text-atelier-gold">{icon}</span>
      <span>{title}</span>
    </div>
  );
}

function ContactLine({ icon, label, href, value }: { icon: React.ReactNode; label: string; href: string; value: string }) {
  return (
    <a className="group flex items-center gap-4 border-b border-atelier-gold/25 pb-3" href={href}>
      <span className="text-atelier-gold">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] uppercase tracking-[0.16em] text-atelier-paper/55">{label}</span>
        <span className="mt-1 block break-words text-sm font-medium transition group-hover:text-atelier-gold">{value}</span>
      </span>
      <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 text-atelier-paper/55" />
    </a>
  );
}