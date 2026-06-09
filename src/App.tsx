import {
  Apple,
  Leaf,
  Clock,
  ShieldCheck,
  HeartHandshake,
  Sprout,
  CheckCircle2,
  MessageCircle,
  Instagram,
  Mail,
  Globe,
  Star,
  Utensils,
  ArrowRight,
  Quote,
  Sparkles,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet";
import logo from "@/assets/gostinhodecasa-logo.svg";
import logoFull from "@/assets/gostinhodecasa-logo-full.svg";
import heroImg from "@/assets/hero-child-real.jpg";
import mealImg from "@/assets/healthy-meal.jpg";
import careImg from "@/assets/family-care.jpg";

const WHATSAPP_URL =
  "https://wa.me/557193417810?text=Ol%C3%A1!%20Gostaria%20de%20conhecer%20o%20card%C3%A1pio%20da%20Gostinho%20de%20Casa.";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Benefits />
        <Packages />
        <HowItWorks />
        <Trust />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { href: "#sobre", label: "Sobre" },
    { href: "#beneficios", label: "Benefícios" },
    { href: "#pacotes", label: "Pacotes" },
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#depoimentos", label: "Depoimentos" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="container-app flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center">
          <img src={logoFull} alt="Gostinho de Casa" className="h-9 w-auto sm:h-10" />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-warm transition hover:scale-[1.03] md:inline-flex"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Abrir menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-primary-soft md:hidden"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="text-left">Menu</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1 text-base font-medium">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-foreground transition hover:bg-primary-soft"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-warm"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="blob -left-10 -top-10 h-72 w-72 bg-primary/40" />
      <div className="blob -right-20 top-40 h-80 w-80 bg-leaf/30" />
      <div className="container-app relative grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Feito com carinho, todos os dias
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Alimentação saudável e prática com{" "}
            <span className="italic text-primary">gostinho de casa</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Saúde, sabor e praticidade para o dia a dia das famílias. Lanches
            preparados com carinho para acompanhar o crescimento do seu filho.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-warm transition hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5" />
              Solicitar Cardápio pelo WhatsApp
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pacotes"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-4 text-base font-semibold text-foreground transition hover:border-primary/40 hover:bg-primary-soft"
            >
              Conheça nossos pacotes
            </a>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            {[
              { icon: Leaf, label: "Ingredientes frescos" },
              { icon: ShieldCheck, label: "Segurança alimentar" },
              { icon: HeartHandshake, label: "Acompanhamento" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-start gap-1.5">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-warm">
            <img
              src={heroImg}
              alt="Criança feliz com alimentação saudável ao ar livre"
              className="aspect-square w-full object-cover object-center"
            />
          </div>
          <div className="animate-float absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card sm:flex">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-leaf/15 text-leaf">
              <Apple className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Hoje no cardápio</p>
              <p className="text-sm font-semibold">Muffin integral + frutas</p>
            </div>
          </div>
          <div className="animate-float absolute -right-5 -top-5 hidden items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card [animation-delay:1.2s] sm:flex">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary-soft text-primary">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="text-sm font-semibold">+200 famílias</p>
              <p className="text-xs text-muted-foreground">confiam na Gostinho</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="container-app grid gap-12 md:grid-cols-2 md:items-center">
        <div className="relative hidden md:block">
          <img
            src={careImg}
            alt="Mãe preparando lancheira saudável em casa"
            width={1024}
            height={1024}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-card"
          />
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-primary px-6 py-5 text-primary-foreground shadow-warm md:block">
            <p className="font-display text-3xl font-semibold leading-none">100%</p>
            <p className="mt-1 text-xs opacity-90">caseiro & nutritivo</p>
          </div>
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Quem somos
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            Comida de verdade, do nosso fogão para a lancheira do seu filho.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              A <strong className="text-foreground">Gostinho de Casa</strong> nasceu para ajudar
              famílias que desejam oferecer uma alimentação saudável, equilibrada e saborosa para
              seus filhos, mesmo com a correria da rotina.
            </p>
            <p>
              Preparamos lanches e refeições especialmente pensados para crianças em idade escolar,
              utilizando ingredientes selecionados e receitas que unem nutrição e sabor.
            </p>
            <p>
              Nosso compromisso é proporcionar tranquilidade aos pais e momentos deliciosos para os
              pequenos.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Sem conservantes", "Sem açúcar refinado", "Receitas artesanais"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-medium text-foreground"
              >
                <CheckCircle2 className="h-4 w-4 text-leaf" /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: Sprout,
    title: "Ingredientes frescos e selecionados",
    desc: "Escolhemos a dedo cada item, priorizando produtores locais e qualidade nutricional.",
  },
  {
    icon: Utensils,
    title: "Preparações saudáveis e saborosas",
    desc: "Receitas que unem nutrição e o sabor de comida feita em casa, do jeito que criança gosta.",
  },
  {
    icon: Clock,
    title: "Praticidade para a rotina da família",
    desc: "Você ganha tempo e tranquilidade — entregamos tudo pronto, na medida certa.",
  },
  {
    icon: ShieldCheck,
    title: "Opções para restrições alimentares",
    desc: "Cardápios adaptados para intolerâncias, alergias e preferências específicas.",
  },
  {
    icon: HeartHandshake,
    title: "Acompanhamento nutricional",
    desc: "Menus desenvolvidos pensando no desenvolvimento e nas necessidades de cada idade.",
  },
  {
    icon: Leaf,
    title: "Embalagens práticas e sustentáveis",
    desc: "Frescor preservado em embalagens fáceis de abrir e com menor impacto ambiental.",
  },
];
function Benefits() {
  return (
    <section id="beneficios" className="bg-cream py-20 md:py-28">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Por que escolher
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            Por que os pais escolhem a Gostinho de Casa?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cada detalhe pensado para que você tenha tranquilidade e seu filho, energia para crescer.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-card"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const packages = [
  {
    name: "Lanche da Manhã",
    freq: "5x por semana",
    pitch: "Ideal para começar o dia com energia.",
    items: ["Muffins integrais", "Frutas frescas", "Suco natural"],
    highlight: false,
  },
  {
    name: "Lanche da Tarde",
    freq: "3x por semana",
    pitch: "Para repor as energias depois de brincar e aprender.",
    items: ["Bolo caseiro sem açúcar", "Iogurte", "Frutas secas"],
    highlight: false,
  },
  {
    name: "Integral — Lanches + Refeição",
    freq: "3x por semana",
    pitch: "Solução completa para o dia todo.",
    items: ["Lanche saudável", "Refeição equilibrada", "Proteínas, legumes e grãos"],
    highlight: true,
  },
  {
    name: "Integral — Somente Refeição",
    freq: "3x por semana",
    pitch: "Almoço ou jantar nutritivo e equilibrado.",
    items: ["Risoto de quinoa", "Frango desfiado", "Legumes no vapor"],
    highlight: false,
  },
];
function Packages() {
  return (
    <section id="pacotes" className="py-20 md:py-28">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Nossos pacotes
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            Escolha o pacote ideal para seu filho
          </h2>
          <p className="mt-4 text-muted-foreground">
            Combinações pensadas para diferentes rotinas — todas com a qualidade Gostinho de Casa.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl border p-7 transition hover:-translate-y-1 ${
                p.highlight
                  ? "border-primary bg-primary text-primary-foreground shadow-warm"
                  : "border-border bg-card shadow-card"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-leaf px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-leaf-foreground">
                  Mais escolhido
                </span>
              )}
              <p
                className={`text-xs font-semibold uppercase tracking-wider ${
                  p.highlight ? "text-primary-foreground/80" : "text-primary"
                }`}
              >
                {p.freq}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-tight">{p.name}</h3>
              <p
                className={`mt-3 text-sm ${
                  p.highlight ? "text-primary-foreground/90" : "text-muted-foreground"
                }`}
              >
                {p.pitch}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {p.items.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        p.highlight ? "text-leaf-foreground" : "text-leaf"
                      }`}
                    />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  p.highlight
                    ? "bg-primary-foreground text-primary hover:bg-cream"
                    : "bg-primary text-primary-foreground hover:scale-[1.02]"
                }`}
              >
                Quero saber mais <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  "Escolha o pacote ideal",
  "Entre em contato pelo WhatsApp",
  "Definimos as necessidades da criança",
  "Preparamos tudo com carinho",
  "Seu filho recebe refeições deliciosas",
];
function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-cream py-20 md:py-28">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Como funciona
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            É simples cuidar da alimentação do seu filho
          </h2>
        </div>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground shadow-warm">
                  {i + 1}
                </div>
                <p className="mt-4 max-w-[200px] text-sm font-medium leading-snug">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const trustItems = [
  { icon: Leaf, title: "Qualidade dos ingredientes" },
  { icon: ShieldCheck, title: "Segurança alimentar" },
  { icon: HeartHandshake, title: "Cuidado no preparo" },
  { icon: Sprout, title: "Atenção a cada criança" },
  { icon: Star, title: "Desenvolvimento saudável" },
];
function Trust() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-app grid gap-12 md:grid-cols-2 md:items-center">
        <div className="order-2 md:order-1">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Compromisso
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            Feito com amor e responsabilidade
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cada etapa do nosso processo é pensada para entregar o melhor para a sua família —
            desde a escolha do fornecedor até a embalagem que chega à sua casa.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustItems.map(({ icon: Icon, title }) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-leaf/15 text-leaf">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold">{title}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative order-1 md:order-2">
          <img
            src={mealImg}
            alt="Refeição saudável e colorida para crianças"
            width={1024}
            height={1024}
            loading="lazy"
            className="aspect-square w-full rounded-[2rem] object-cover shadow-card"
          />
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote: "A praticidade mudou nossa rotina. Meu filho adora os lanches.",
    name: "Marina S.",
    role: "Mãe do Théo, 6 anos",
  },
  {
    quote: "Finalmente encontrei uma solução saudável e confiável.",
    name: "Rafael A.",
    role: "Pai da Helena, 8 anos",
  },
  {
    quote: "As refeições são deliciosas e chegam sempre impecáveis.",
    name: "Camila R.",
    role: "Mãe da Lis, 7 anos",
  },
];
function Testimonials() {
  return (
    <section id="depoimentos" className="bg-cream py-20 md:py-28">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Depoimentos
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            O que os pais dizem
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-card"
            >
              <Quote className="h-7 w-7 text-primary" />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                "{t.quote}"
              </blockquote>
              <div className="mt-6 flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-app">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-8 py-16 text-center text-primary-foreground shadow-warm md:px-16 md:py-20">
          <div className="blob -left-10 -top-20 h-72 w-72 bg-primary-foreground/15" />
          <div className="blob -bottom-20 -right-10 h-72 w-72 bg-leaf/40" />
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <HeartHandshake className="h-3.5 w-3.5" /> Sua família merece
            </span>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">
              Seu filho merece alimentação saudável todos os dias
            </h2>
            <p className="mt-5 text-base opacity-90 sm:text-lg">
              Entre em contato agora e descubra o pacote ideal para sua família.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-primary-foreground px-8 py-4 text-base font-semibold text-primary transition hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5" />
              Solicitar Cardápio no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container-app py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="Gostinho de Casa" className="h-10 w-10" />
              <span className="font-display text-lg font-semibold">
                Gostinho <span className="text-primary">de Casa</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Alimentação feita com amor para o desenvolvimento do seu pequeno.
            </p>
          </div>
          <div>
            <h4 className="font-display text-base font-semibold">Contato</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition hover:text-foreground"
                >
                  <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition hover:text-foreground"
                >
                  <Instagram className="h-4 w-4 text-primary" /> @gostinhodecasa
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@gostinhodecasa.com.br"
                  className="flex items-center gap-2 transition hover:text-foreground"
                >
                  <Mail className="h-4 w-4 text-primary" /> contato@gostinhodecasa.com.br
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" /> www.gostinhodecasa.com.br
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-base font-semibold">Navegação</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="#sobre" className="transition hover:text-foreground">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#beneficios" className="transition hover:text-foreground">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#pacotes" className="transition hover:text-foreground">
                  Pacotes
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="transition hover:text-foreground">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Gostinho de Casa. Todos os direitos reservados.</p>
          <p className="italic">
            Os cardápios podem ser adaptados conforme necessidades alimentares específicas.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-warm transition hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40" />
    </a>
  );
}
