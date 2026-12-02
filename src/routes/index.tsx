import { createFileRoute, Link } from "@tanstack/react-router";

import { Mail, Phone, Linkedin, MapPin, ArrowRight, Quote, GraduationCap, PenLine, BookOpen, Sparkles, Award, ExternalLink, BadgeCheck, Search, Target, Check } from "lucide-react";
import { BookLoader } from "@/components/BookLoader";
import { FlyersBackground } from "@/components/FlyersBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stephen Ochieng | Content Writer, Editor & English Tutor" },
      {
        name: "description",
        content:
          "Meet Stephen Odhiambo Ochieng, Senior Editor at Opera News and an English language tutor in Nairobi.",
      },
      {
        property: "og:title",
        content: "Stephen Ochieng | Content Writer & English Tutor",
      },
      {
        property: "og:description",
        content:
          "Editorial strategy, published writing, and practical English tutoring from Stephen Odhiambo Ochieng.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const testimonials = [
  {
    name: "Exauce Kibondi",
    quote:
      "When I started learning with Teacher Stephen, I had almost no knowledge of English and lacked confidence communicating. Through his patient teaching approach and practical lessons, I gradually developed strong foundational English skills. Today, I am studying at an international school in Asia and can comfortably follow lessons, interact with classmates, and express myself confidently. I remain grateful for the journey and transformation.",
  },
  {
    name: "Esther Kageto",
    quote:
      "Teacher Stephen helped me build both basic and advanced English skills that transformed how I communicate and relate with people professionally. The lessons improved my confidence, fluency, and overall expression, which greatly supported me while serving in a diplomatic environment abroad. His teaching goes beyond grammar—he builds confidence and practical communication.",
  },
  {
    name: "Shamsher Chauhan",
    quote:
      "My goal was to strengthen my English and communicate at a more advanced level while pursuing my LLB studies. Teacher Stephen introduced structured learning that expanded my vocabulary, improved my speaking, and refined my writing. His classes made complex communication easier and helped me become more articulate and confident academically.",
  },
  {
    name: "Narcisse Kibale",
    quote:
      "Learning English with Teacher Stephen gave me the foundation I needed to adapt to studies abroad. I began with basic English and progressively improved my speaking, writing, and comprehension. His lessons were practical, encouraging, and focused on real-life communication.",
  },
  {
    name: "Heritier Kazadi",
    quote:
      "My English classes with Teacher Stephen played a significant role in my Bachelor of Computer Applications (BCA) studies. Beyond language, I learnt how to communicate and interact confidently with students from diverse cultural backgrounds at an international school. The experience opened many doors for me academically and socially.",
  },
  {
    name: "Daniel Malong",
    quote:
      "One of the greatest skills I gained from Teacher Stephen was public speaking. Through guided practice and confidence-building exercises, I became comfortable speaking before people and delivering presentations effectively. I now express my ideas more clearly and with confidence.",
  },
  {
    name: "Pamela Kabemba Kafusha",
    quote:
      "Within less than six months of learning with Teacher Stephen, my English improved tremendously. I became fluent, more confident, and developed professional communication skills. Today, I speak English naturally in both formal and everyday settings. I am truly thankful for the experience.",
  },
];

const experience = [
  {
    role: "Senior Editor — Strategic Communications",
    company: "Opera News Kenya",
    period: "Feb 2019 – Present",
    points: [
      "Manage high-traffic CMS workflows across news, lifestyle, and entertainment verticals.",
      "Ensure editorial compliance and collaborate with East Africa operations.",
      "Promoted twice: Associate Content Writer → Skilled Editor → Senior Editor.",
      "Onboard and mentor new writers with structured editorial feedback.",
    ],
  },
  {
    role: "English Language Tutor",
    company: "Private Practice",
    period: "Ongoing",
    points: [
      "Deliver tailored one-on-one and group English lessons in grammar, writing, reading, and speaking.",
      "Design lesson plans suited to each learner's pace — foundational literacy to advanced professional writing.",
    ],
  },
];

const skills = [
  { icon: Target, label: "Strategic Communications" },
  { icon: PenLine, label: "Editorial Management" },
  { icon: Search, label: "SEO & Research" },
  { icon: BookOpen, label: "Content Writing & Proofreading" },
  { icon: Sparkles, label: "Audience-Focused Storytelling" },
  { icon: GraduationCap, label: "Mentorship & Tutoring" },
  { icon: Award, label: "Fact-Checking & Accuracy" },
  { icon: BadgeCheck, label: "Curriculum Design" },
];

const education = [
  {
    title: "BA (Hons.) English",
    org: "Integral University, Lucknow, India",
  },
  {
    title: "Certificate in Computer & Information Sciences",
    org: "Kenya Institute of Computer Studies",
  },
  {
    title: "Flowmingo Certified Partner",
    org: "Credential ID 003404",
  },
];


const publications = [
  {
    name: "Thrive Global",
    description: "Long-form editorial on wellbeing, communication, and professional growth.",
    href: "https://community.thriveglobal.com/",
  },
  
  {
    name: "Opera News Kenya",
    description: "Senior editorial oversight across news, lifestyle & entertainment verticals.",
    href: "https://www.dailyadvent.com/",
  },
];

function Index() {
  return (
    <div className="page-shell relative min-h-screen overflow-x-hidden bg-gradient-hero bg-fixed">
      <BookLoader />
      <FlyersBackground />
      {/* Ambient background glow */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-gradient-glow" />
      
      {/* Nav */}
      <header className="sticky top-4 z-50 mx-auto w-[min(1100px,92%)]">
        <nav className="glass flex items-center justify-between rounded-full px-5 py-3">
          <a href="#top" className="flex items-center gap-2 font-semibold text-navy">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white">S</span>
            <span className="hidden sm:inline">Stephen Ochieng</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-navy md:flex">
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#experience" className="hover:opacity-70">Experience</a>
            <a href="#pricing" className="hover:opacity-70">Pricing</a>
            <a href="#testimonials" className="hover:opacity-70">Testimonials</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </div>
          <Link to="/atelier" className="text-sm font-medium text-navy transition hover:opacity-70">
            English Atelier
          </Link>
          <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition hover:opacity-90">
            Contact <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      
      {/* Hero */}
      <section id="top" className="mx-auto w-[min(1100px,92%)] pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium" style={{ color: "var(--navy)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--red-accent)" }} />
              Available for editorial & tutoring projects
            </span>
            <h1
              className="mt-5 text-5xl leading-[1.05] font-semibold tracking-tight md:text-7xl"
              style={{ fontFamily: "Fraunces, serif", color: "var(--navy)" }}
            >
              Editorial <span style={{ fontStyle: "italic" }}>Excellence</span> & Strategic Communications
            </h1>
            <p className="mt-4 max-w-xl text-base md:text-lg" style={{ color: "oklch(0.35 0.05 260)" }}>
              I'm Stephen Ochieng — Content Writer, English Language Teacher & Strategist. Professional
              writer with over 7 years of hands-on experience, specializing in SEO, proofreading, and
              online publication.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:translate-y-[-1px]"
                style={{ background: "var(--navy)", boxShadow: "0 10px 30px oklch(0.3 0.1 260 / 0.3)" }}
              >
                View My Portfolio <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                style={{ color: "var(--navy)" }}
              >
                Book a Consultation
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm" style={{ color: "oklch(0.4 0.05 260)" }}>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Nairobi, Kenya</span>
              <span>7+ years editorial experience</span>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[2rem] blur-2xl opacity-70"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.85 0.1 230), oklch(0.95 0.1 100), oklch(0.8 0.09 260))",
              }}
            />
            <div className="glass-strong overflow-hidden rounded-[2rem] p-3">
              <img src="/stephen-headshot.jpg" alt="Stephen Ochieng" 
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                loading="eager"
              />
            </div>
            <div
              className="glass-tint-sunny absolute -bottom-5 -left-5 rounded-2xl px-4 py-3 text-xs font-medium"
              style={{ color: "var(--navy)" }}
            >
              <div className="text-[10px] opacity-70">Senior Editor</div>
              <div>Opera News Kenya</div>
            </div>
            <div
              className="glass-tint-sky absolute -top-4 -right-4 rounded-2xl px-4 py-3 text-xs font-medium"
              style={{ color: "var(--navy)" }}
            >
              <div className="text-[10px] opacity-70">Certified</div>
              <div>Flowmingo Partner</div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto w-[min(1100px,92%)] py-16">
        <SectionHeading kicker="About" title="Editorial precision meets patient teaching" />
        <div className="glass mt-8 grid gap-8 rounded-3xl p-8 md:grid-cols-3 md:p-10">
          <div className="md:col-span-2">
            <p className="text-base leading-relaxed md:text-lg" style={{ color: "oklch(0.3 0.06 260)" }}>
              As a storyteller and editorial professional, I specialize in the intersection of sharp
              editorial judgment and strategic communication. My background as <strong>Senior Editor
              at Opera News Kenya</strong> has honed my ability to maintain high standards under
              pressure, while my private tutoring practice allows me to apply these same skills to
              help learners find their voice.
            </p>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "oklch(0.35 0.05 260)" }}>
              I'm a published author with work featured on <strong>Thrive Global</strong> and{" "}
              <strong>The Prime Focus</strong>, and I hold a <strong>BA (Hons.) in English</strong>{" "}
              from Integral University, Lucknow. Whether managing news verticals or designing
              bespoke English curricula, my mission remains consistent: turning information into
              communication that actually connects.
            </p>
          </div>
          <div className="grid gap-3">
            <Stat value="7+" label="Years in digital publishing" />
            <Stat value="2×" label="Promotions at Opera News" />
            <Stat value="1000s" label="Articles edited & approved" />
          </div>
        </div>
      </section>

      {/* Portfolio / Publications */}
      <section id="portfolio" className="mx-auto w-[min(1100px,92%)] py-16">
        <SectionHeading kicker="Published Work" title="Where my writing lives" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {publications.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex flex-col justify-between rounded-3xl p-6 transition hover:translate-y-[-2px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold" style={{ color: "var(--navy)", fontFamily: "Fraunces, serif" }}>
                    {p.name}
                  </h3>
                  <ExternalLink className="h-4 w-4 opacity-60 transition group-hover:opacity-100" style={{ color: "var(--navy)" }} />
                </div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "oklch(0.35 0.05 260)" }}>
                  {p.description}
                </p>
              </div>
              <span className="mt-5 text-xs font-medium uppercase tracking-widest" style={{ color: "var(--red-accent)" }}>
                Visit publication →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Experience & Skills */}
      <section id="experience" className="mx-auto w-[min(1100px,92%)] py-16">
        <SectionHeading kicker="Experience & Skills" title="Where words meet strategy" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {experience.map((role) => (
            <article key={role.role} className="glass rounded-3xl p-7">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold" style={{ color: "var(--navy)", fontFamily: "Fraunces, serif" }}>
                  {role.role}
                </h3>
                <span className="text-xs" style={{ color: "oklch(0.5 0.05 260)" }}>{role.period}</span>
              </div>
              <div className="text-sm font-medium" style={{ color: "var(--red-accent)" }}>
                {role.company}
              </div>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: "oklch(0.35 0.05 260)" }}>
                {role.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: "var(--navy)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ icon: Icon, label }) => (
            <div key={label} className="glass-tint-sky flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl text-white" style={{ background: "var(--navy)" }}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium" style={{ color: "var(--navy)" }}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="mx-auto w-[min(1100px,92%)] py-16">
        <SectionHeading kicker="Education & Certifications" title="Credentials & continuous learning" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {education.map((e) => (
            <article key={e.title} className="glass rounded-3xl p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: "var(--navy)" }}>
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold" style={{ color: "var(--navy)", fontFamily: "Fraunces, serif" }}>
                {e.title}
              </h3>
              <div className="mt-1 text-sm" style={{ color: "oklch(0.35 0.05 260)" }}>{e.org}</div>
              {"period" in e && (e as { period?: string }).period && (
                <div className="mt-2 text-xs" style={{ color: "var(--red-accent)" }}>{(e as { period?: string }).period}</div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto w-[min(1100px,92%)] py-16 relative z-10">
        <SectionHeading kicker="Tutoring Pricing" title="Invest in your English fluency" />
        <p className="mt-3 max-w-2xl text-sm md:text-base" style={{ color: "oklch(0.4 0.05 260)" }}>
          Monthly programs with structured lessons, personalized feedback, and progress tracking.
          Choose the level that matches your goals.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <PricingCard
            title="Basic English Skills"
            price="100"
            tagline="For beginners & lower-intermediate learners building everyday confidence."
            features={[
              "Listening & Speaking fundamentals",
              "Reading & Writing foundations",
              "Core Grammar (parts of speech, tenses)",
              "Everyday Vocabulary development",
              "Pronunciation & fluency practice",
              "Basic Public Speaking",
            ]}
          />
          <PricingCard
            title="Advanced English Skills"
            price="130"
            highlight
            tagline="For professional, academic & leadership-level communication."
            features={[
              "Advanced Listening & Critical thinking",
              "Debate, Negotiation & Presentation skills",
              "Academic & Professional Writing",
              "Advanced Grammar & Discourse Analysis",
              "Business & Cross-cultural Communication",
              "Research & Argument construction",
            ]}
          />
        </div>
      </section>

      {/* Testimonials (moved) */}
      <section id="testimonials" className="mx-auto w-[min(1100px,92%)] py-16">
        <SectionHeading kicker="Student Testimonials" title="Real voices, real transformation" />
        <div className="mt-8 columns-1 gap-6 md:columns-2 lg:columns-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="glass mb-6 break-inside-avoid rounded-3xl p-6">
              <Quote className="h-6 w-6" style={{ color: "var(--red-accent)" }} />
              <blockquote className="mt-3 text-sm leading-relaxed" style={{ color: "oklch(0.3 0.05 260)" }}>
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: "oklch(0.85 0.03 240 / 0.6)" }}>
                <span className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  {t.name}
                </span>
                <span aria-label="5 stars" className="text-xs tracking-widest" style={{ color: "oklch(0.75 0.15 85)" }}>
                  ★★★★★
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto w-[min(1100px,92%)] py-16">
        <div className="glass-strong relative overflow-hidden rounded-[2rem] p-8 md:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-60"
            style={{ background: "oklch(0.85 0.12 100)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-60"
            style={{ background: "oklch(0.8 0.1 230)" }}
          />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest" style={{ color: "var(--red-accent)" }}>
                Get in touch
              </p>
              <h2 className="mt-2 text-4xl font-semibold md:text-5xl" style={{ fontFamily: "Fraunces, serif", color: "var(--navy)" }}>
                Let's create something worth reading.
              </h2>
              <p className="mt-4 max-w-md text-base" style={{ color: "oklch(0.35 0.05 260)" }}>
                Whether you need an editor, a content writer, or an English tutor — I'd love to hear
                from you.
              </p>
            </div>
            <div className="grid gap-3">
              <ContactLink
                href="tel:+254705940046"
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value="+254 705 940 046"
              />
              <ContactLink
                href="mailto:odhiambostephen55@gmail.com"
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value="odhiambostephen55@gmail.com"
              />
              <ContactLink
                href="https://www.linkedin.com/in/stephen-ochieng-967953167/"
                icon={<Linkedin className="h-4 w-4" />}
                label="LinkedIn"
                value="stephen-ochieng-967953167"
                external
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto w-[min(1100px,92%)] pb-10 pt-6 text-center text-xs" style={{ color: "oklch(0.5 0.04 260)" }}>
        © {new Date().getFullYear()} Stephen Odhiambo Ochieng. Crafted with care in Nairobi.
      </footer>
    </div>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "var(--red-accent)" }}>
        {kicker}
      </span>
      <h2
        className="text-3xl font-semibold tracking-tight md:text-4xl"
        style={{ fontFamily: "Fraunces, serif", color: "var(--navy)" }}
      >
        {title}
      </h2>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-tint-sky rounded-2xl px-4 py-3">
      <div className="text-2xl font-semibold" style={{ fontFamily: "Fraunces, serif", color: "var(--navy)" }}>
        {value}
      </div>
      <div className="text-xs" style={{ color: "oklch(0.4 0.05 260)" }}>{label}</div>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="glass group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:translate-y-[-1px]"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: "var(--navy)" }}>
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] uppercase tracking-widest" style={{ color: "var(--red-accent)" }}>
          {label}
        </span>
        <span className="block truncate text-sm font-medium" style={{ color: "var(--navy)" }}>
          {value}
        </span>
      </span>
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" style={{ color: "var(--navy)" }} />
    </a>
  );
}

function PricingCard({
  title,
  price,
  tagline,
  features,
  highlight,
}: {
  title: string;
  price: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
}) {
  return (
    <article
      className={`relative rounded-3xl p-8 ${highlight ? "glass-strong" : "glass"}`}
      style={
        highlight
          ? { boxShadow: "0 20px 50px -20px oklch(0.3 0.1 260 / 0.35)", borderColor: "var(--navy)" }
          : undefined
      }
    >
      {highlight && (
        <span
          className="absolute -top-3 right-6 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white"
          style={{ background: "var(--red-accent)" }}
        >
          Most Popular
        </span>
      )}
      <h3 className="text-2xl font-semibold" style={{ color: "var(--navy)", fontFamily: "Fraunces, serif" }}>
        {title}
      </h3>
      <p className="mt-2 text-sm" style={{ color: "oklch(0.4 0.05 260)" }}>{tagline}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-sm font-medium" style={{ color: "var(--red-accent)" }}>USD</span>
        <span className="text-5xl font-semibold" style={{ color: "var(--navy)", fontFamily: "Fraunces, serif" }}>
          ${price}
        </span>
        <span className="text-sm" style={{ color: "oklch(0.45 0.05 260)" }}>/month</span>
      </div>
      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm" style={{ color: "oklch(0.3 0.05 260)" }}>
            <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--red-accent)" }} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition hover:translate-y-[-1px]"
        style={
          highlight
            ? { background: "var(--navy)", color: "white" }
            : { background: "white", color: "var(--navy)", border: "1px solid var(--navy)" }
        }
      >
        Enroll now <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  );
}
