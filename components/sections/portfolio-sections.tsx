'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cloud, Database, GitBranch, Layers, Server, Sparkles, Terminal } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

const projectCards = [
  {
    title: 'Three Eye BD',
    description: 'Corporate agency website with a clean service showcase, client-first navigation, and polished digital branding.',
    href: 'https://threeeyebd.com/',
    imageSrc: '/screenshots/threeeyebd-ss.png',
    tags: ['Agency', 'Landing page', 'Next.js'],
  },
  {
    title: 'LuckyDraw Pro',
    description: 'Lottery and draw system landing page built for premium conversions with strong CTAs and trust signals.',
    href: 'http://luckomart.com/',
    imageSrc: '/screenshots/luckomart.png',
    tags: ['Promotional', 'UX', 'Web Design'],
  },
  {
    title: 'ErpGo SaaS',
    description: 'HRM login portal for employee access and enterprise workflows with a modern SaaS UI skeleton.',
    href: 'http://hrm-acc.threeeyebd.com/login',
    imageSrc: '/screenshots/hrm-acc.png',
    tags: ['SaaS', 'Login', 'Enterprise'],
  },
  {
    title: 'Digi Bazar',
    description: 'Bangladesh marketplace experience with smart category navigation, featured listings, and product discovery.',
    href: 'https://digi-b-azar.vercel.app/',
    imageSrc: '/screenshots/digi-b-azar.png',
    tags: ['Marketplace', 'E-commerce', 'Next.js'],
  },
  {
    title: 'Pet Adoption Platform',
    description: 'Responsive adoption landing experience with search-first flows, animal cards, and emotional storytelling.',
    href: 'https://pet-adoption-client-side.vercel.app/',
    imageSrc: '/screenshots/pet-adoption.png',
    tags: ['Community', 'Responsive', 'Front-end'],
  },
  {
    title: 'SportsPro',
    description: 'Fantasy sports and live match prediction platform with high-energy visuals and tournament-style storytelling.',
    href: 'https://sports-site-rosy.vercel.app/',
    imageSrc: '/screenshots/sports-site-rosy.png',
    tags: ['Sports', 'Live', 'Prediction'],
  },
  {
    title: 'Bazaar.bd',
    description: 'Premium Bangladeshi marketplace with rich search, ad listings, and local commerce flows.',
    href: 'https://digital-asset-beta.vercel.app/',
    imageSrc: '/screenshots/bazaar-bd.png',
    tags: ['Marketplace', 'Local', 'UX'],
  },
  {
    title: 'OMS Dashboard',
    description: 'Order management system prototype focused on admin workflows, inventory oversight, and operational visibility.',
    href: 'https://oms-demo-six.vercel.app/',
    imageSrc: '/screenshots/oms-demo-six.png',
    tags: ['Dashboard', 'Operations', 'Admin'],
  },
  {
    title: 'NoorNikkah',
    description: 'Islamic matrimony experience designed for trust, privacy, and halal matchmaking workflows.',
    href: 'https://matrimony-islamic.vercel.app/',
    imageSrc: '/screenshots/noor-nikkah.png',
    tags: ['Matrimony', 'Halal', 'Community'],
  },
];

const whatsappNumber = '+8801887157047';
const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;

const services = [
  { title: 'Front-end Development', icon: Code2, description: 'Fast, responsive, accessible interfaces with polished micro-interactions.' },
  { title: 'UI / UX Design', icon: Sparkles, description: 'Clean, user-first product experiences that feel premium and effortless.' },
  { title: 'Strategy & Launch', icon: Layers, description: 'From concept to launch, I help turn ideas into brand-forward digital products.' },
];

const skills = [
  {
    title: 'System Architecture',
    icon: Layers,
    description: 'Designing scalable architecture, API-driven products, and operational workflows.',
    items: ['System Architecture', 'API Design', 'Modular Services', 'Operational Resilience'],
  },
  {
    title: 'UI / UX Design',
    icon: Sparkles,
    description: 'Crafting intuitive interfaces, polished visuals, and product-first interaction systems.',
    items: ['UI/UX Designing', 'Design Systems', 'Interaction Design', 'Product Flows'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    description: 'Modern front-end stacks for performant, animated, and component-driven apps.',
    items: ['Next.js', 'React.js', 'Vue.js', 'Angular.js', 'Alpine.js', 'ShadCN UI', 'Framer Motion', 'Bootstrap', 'Zustand'],
  },
  {
    title: 'Backend',
    icon: Server,
    description: 'Backend APIs, server-side applications, and PHP / Node.js systems.',
    items: ['Laravel', 'PHP', 'Node.js', 'REST API'],
  },
  {
    title: 'DevOps',
    icon: Cloud,
    description: 'Deployment workflows, containerization, and version control for modern delivery.',
    items: ['Git', 'Docker', 'Vercel', 'CI/CD'],
  },
  {
    title: 'Database',
    icon: Database,
    description: 'Reliable relational and NoSQL data platforms for scalable applications.',
    items: ['MySQL', 'MongoDB', 'Postgres'],
  },
];

export function PortfolioSections() {
  return (
    <>
      <nav className="section-container py-6">
        <div className="flex flex-col gap-4 sm:flex-row items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Portfolio</p>
            <h1 className="text-xl font-semibold text-white">Mohammad Azmayeen Sadique</h1>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Call Now
          </a>
        </div>
      </nav>

      <section className="relative section-container pt-12 pb-14 overflow-hidden">
        <div className="glow-ring" />
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-[3rem]">
          <Image
            src="/hero-bg.jpg"
            alt="Portfolio hero background"
            fill
            sizes="100vw"
            quality={90}
            className="object-cover opacity-40 grayscale contrast-125"
            priority
          />
          <div className="absolute inset-0 bg-slate-950/70" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="glass-card rounded-[3rem] border border-white/10 px-8 py-10 shadow-glow"
        >
          <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] items-center">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-2 text-sm font-medium text-sky-100 ring-1 ring-sky-400/20">
                <Sparkles className="h-4 w-4" />
                Portfolio Mohammad Azmayeen Sadique
              </span>
              <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                I build intelligent systems that automate business operations
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I build applications which  optimize workforce performance, and eliminate fraud risks—so businesses can scale without operational friction.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button variant="primary">View work</Button>
                <Button variant="secondary">Download resume</Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/70 shadow-inner shadow-black/25 min-h-[24rem]">
              <Image
                src="/hero-bg.jpg"
                alt="Hero placeholder image"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                quality={90}
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/10" />
            </div>
          </div>
        </motion.div>
      </section>

      <section className="section-container py-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="grid gap-6 md:grid-cols-[1fr_320px]"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">About</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Hello, I’m Sadique — a fullstack web developer </h2>
            <p className="mt-6 text-slate-300 leading-8">
              I build intelligent systems that automate business operations, enhance scalability, and improve decision-making through data-driven architecture and AI-powered workflows.
            </p>

            <p className="mt-6 text-slate-300 leading-8">
    With a strong foundation in modern tech stacks and a growing focus on software engineering, I specialize in designing and developing scalable web applications, automation tools, and system-level solutions that solve real operational bottlenecks in modern businesses.
              </p>
          </div>
          <div className="glass-card rounded-[2rem] border border-white/10 p-6">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quick facts</p>
              <div className="grid gap-3">
                <div className="rounded-3xl bg-slate-950/70 p-4 text-slate-200 shadow-inner shadow-black/20">
                  <p className="font-semibold">Experience</p>
                  <p className="mt-1 text-sm text-slate-400">5+ years in digital product work</p>
                </div>
                <div className="rounded-3xl bg-slate-950/70 p-4 text-slate-200 shadow-inner shadow-black/20">
                  <p className="font-semibold">Focus</p>
                  <p className="mt-1 text-sm text-slate-400">Web interfaces, brand systems, animation</p>
                </div>
                <div className="rounded-3xl bg-slate-950/70 p-4 text-slate-200 shadow-inner shadow-black/20">
                  <p className="font-semibold">Location</p>
                  <p className="mt-1 text-sm text-slate-400">Remote / global</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="section-container py-14">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Services</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">What I build</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="glass-card rounded-[2rem] border border-white/10 p-7"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/15 text-sky-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-slate-300 leading-7">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="section-container py-14">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Skills</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Tech stack & design expertise</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="glass-card rounded-[2rem] border border-white/10 p-7"
              >
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500/15 text-sky-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{skill.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{skill.description}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-2 text-sm text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="section-container py-14">
        <div>
          <div className="mb-8 text-center lg:text-left">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Featured work</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Recent projects</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {projectCards.map((project, index) => (
              <Card
                key={project.title}
                title={project.title}
                description={project.description}
                href={project.href}
                imageSrc={project.imageSrc}
                imageAlt={project.title}
                tags={project.tags}
                className="hover:-translate-y-1 transition-transform duration-300"
              />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="glass-card mt-12 rounded-[2.5rem] border border-white/10 p-8"
          >
            <h3 className="text-2xl font-semibold text-white">Let’s build something together</h3>
            <p className="mt-4 text-slate-300 leading-7">
              I help startups and founders design beautiful front-end products that stand out and convert visitors into customers.
            </p>
            <div className="mt-8 grid gap-4 text-slate-200">
              <div className="rounded-3xl bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Email</p>
                <p className="mt-2 font-medium">sadikmahi213@gmail.com</p>
              </div>
              <div className="rounded-3xl bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Working hours</p>
                <p className="mt-2 font-medium">flexible</p>
              </div>
            </div>
            <Button className="mt-8 w-full justify-between" variant="primary">
              Start a project <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
