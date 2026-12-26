"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, CheckCircle2, Code2,
  Github, Globe2, Layers3, Mail, Menu, MessageCircle, Monitor, Palette,
  Send, Server, ShoppingBag, Sparkles, X, Zap
} from "lucide-react";

type Category = "All" | "WordPress" | "Shopify" | "HTML" | "WooCommerce";
type Project = { title: string; category: Exclude<Category, "All">; description: string; tags: string[]; accent: string; status: string };

const projects: Project[] = [
  // PLACEHOLDER PROJECT: replace the title, description, tags and visual with your own live work.
  { title: "Studio Commerce", category: "Shopify", description: "A clean storefront concept built around product discovery and conversion.", tags: ["Shopify", "Liquid", "UX"], accent: "from-emerald-100 to-teal-50", status: "Storefront concept" },
  // PLACEHOLDER PROJECT: replace with a real WordPress client project when available.
  { title: "Northline Studio", category: "WordPress", description: "A refined agency website with a clear story and service-led structure.", tags: ["WordPress", "Elementor", "SEO"], accent: "from-indigo-100 to-sky-50", status: "Agency website" },
  // PLACEHOLDER PROJECT: replace with a real HTML/CSS/JS project.
  { title: "Forma Landing", category: "HTML", description: "A responsive launch page focused on clarity, speed and strong calls to action.", tags: ["HTML", "CSS", "JavaScript"], accent: "from-amber-100 to-orange-50", status: "Landing page" },
  // PLACEHOLDER PROJECT: replace with a real WooCommerce project.
  { title: "Daily Goods", category: "WooCommerce", description: "An approachable online shop concept with a simple shopping journey.", tags: ["WooCommerce", "WordPress", "PHP"], accent: "from-rose-100 to-pink-50", status: "E-commerce concept" },
  // PLACEHOLDER PROJECT: add your own React / HTML showcase here.
  { title: "Nexa Dashboard", category: "HTML", description: "A dashboard interface concept for bringing key business metrics together.", tags: ["React", "TypeScript", "UI"], accent: "from-violet-100 to-fuchsia-50", status: "Dashboard concept" },
  // PLACEHOLDER PROJECT: replace with your next Shopify build.
  { title: "Morrow Market", category: "Shopify", description: "A minimal product-led shopping experience designed for mobile-first browsing.", tags: ["Shopify", "Responsive", "CRO"], accent: "from-cyan-100 to-blue-50", status: "Storefront concept" },
];
const categories: Category[] = ["All", "WordPress", "Shopify", "HTML", "WooCommerce"];
const services = [
  { icon: Monitor, title: "Custom Web Application Development", text: "Modern React and Next.js web apps, internal tools and SaaS dashboards built around real workflows.", points: ["Responsive interfaces", "Maintainable components", "Performance-first builds"] },
  { icon: ShoppingBag, title: "High-Performance E-Commerce", text: "Custom storefronts and thoughtful shopping journeys that make it easier for customers to buy.", points: ["Storefront customization", "Conversion-focused UX", "Checkout flow improvements"] },
  { icon: Server, title: "API & Cloud Integration", text: "Reliable connections between your frontend, services and deployment workflow.", points: ["API integrations", "Third-party services", "Deployment & optimization"] },
];

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={`project-art bg-gradient-to-br ${project.accent}`}>
      <div className="browser">
        <div className="browser-bar"><i /><i /><i /><span className="ml-auto text-[6px] text-slate-400">preview</span></div>
        <div className="browser-content">
          <div className="flex items-center justify-between mb-3"><div className="h-2 w-12 rounded bg-slate-800" /><div className="flex gap-1"><div className="h-1 w-5 rounded bg-slate-200" /><div className="h-1 w-5 rounded bg-slate-200" /></div></div>
          <div className="skeleton green" /><div className="skeleton w-4/5" /><div className="skeleton short" />
          <div className="mt-3"><span className="skeleton card" /><span className="skeleton card" /><span className="skeleton card" /></div>
        </div>
      </div>
      <div className="absolute bottom-3 left-4 z-10 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold text-slate-600 backdrop-blur">{project.status}</div>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState<Category>("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectType, setProjectType] = useState("Business website");
  const [pages, setPages] = useState("5");
  const [timeline, setTimeline] = useState("Standard (3–5 weeks)");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filtered = useMemo(() => active === "All" ? projects : projects.filter(p => p.category === active), [active]);
  const estimate = useMemo(() => {
    const base: Record<string, number> = { "Landing page": 350, "Business website": 650, "E-commerce store": 1100, "Web application": 1600 };
    const extraPages = Math.max(0, Number(pages) - 3) * 65;
    const rush = timeline === "Priority (1–2 weeks)" ? 1.3 : timeline === "Flexible (6+ weeks)" ? .92 : 1;
    const low = Math.round((base[projectType] + extraPages) * rush / 50) * 50;
    return { low, high: Math.round((low * 1.45) / 50) * 50 };
  }, [projectType, pages, timeline]);

  const mailto = `mailto:902ranjeetkumar@gmail.com?subject=${encodeURIComponent("Project enquiry — " + (name || "New client"))}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject: ${projectType}\nEstimated budget: $${estimate.low}–$${estimate.high}\nTimeline: ${timeline}\n\nDetails:\n${details}`)}`;
  const whatsapp = `https://wa.me/923173287902?text=${encodeURIComponent(`Hi Ranjeet, I'm ${name || "[Name]"}. I'd like to discuss a ${projectType.toLowerCase()} project.\n\n${details}\n\nMy email: ${email}`)}`;

  function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || details.trim().length < 15) {
      setFormError("Please enter your name, a valid email, and at least 15 characters about your project.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  }

  const nav = ["Services", "Portfolio", "Estimator", "About", "Contact"];
  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="container flex h-[76px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3" aria-label="Ranjeet Kumar home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white"><Code2 size={21} /></span>
            <span className="leading-tight"><span className="block text-[15px] font-extrabold tracking-tight">Ranjeet Kumar</span><span className="text-[10px] font-bold uppercase tracking-[.2em] text-emerald-700">/ DevAgency</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">{nav.map(item => <a className="nav-link" key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
          <a href="#contact" className="btn-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex">Get in Touch <ArrowUpRight size={16} /></a>
          <button className="rounded-lg border border-slate-200 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="container grid gap-1 border-t border-slate-100 py-3 md:hidden">{nav.map(item => <a key={item} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-emerald-50" href={`#${item.toLowerCase()}`}>{item}</a>)}<a onClick={() => setMenuOpen(false)} href="#contact" className="btn-primary mt-2">Get in Touch <ArrowUpRight size={16} /></a></nav>}
      </header>

      <section id="home" className="container pt-7">
        <div className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-r from-emerald-600 via-emerald-700 to-indigo-950 px-7 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <div className="absolute -right-20 -top-28 -z-10 h-96 w-96 rounded-full border border-white/10" /><div className="absolute -right-2 top-12 -z-10 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute bottom-0 right-0 -z-10 h-72 w-72 bg-[radial-gradient(circle_at_center,#ffffff20,transparent_65%)]" />
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="max-w-3xl">
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50"><span className="h-2 w-2 rounded-full bg-emerald-300" /> Independent developer · Available for select projects</span>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-[-.045em] sm:text-5xl lg:text-[64px]">Looking for a custom <span className="text-emerald-200">web project?</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50/90 sm:text-lg">Building scalable web apps, modern portfolios, and high-converting digital experiences for startups and businesses.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><a href="#portfolio" className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50">Explore Work <ArrowDownRight size={17} /></a><a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Book a Discovery Call <ArrowUpRight size={17} /></a></div>
          </motion.div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs font-semibold text-white/75"><span className="flex items-center gap-2"><CheckCircle2 size={15} /> Responsive by design</span><span className="flex items-center gap-2"><Zap size={15} /> Performance minded</span><span className="flex items-center gap-2"><Layers3 size={15} /> Built to grow</span></div>
        </div>
      </section>

      <section id="portfolio" className="section">
        <div className="container">
          <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><span className="eyebrow">Selected work</span><h2 className="section-title mt-4">Ideas made <span className="text-emerald-600">tangible.</span></h2><p className="section-copy mt-4">A snapshot of the kinds of digital experiences I can create. These are editable showcase placeholders until real client projects are added.</p></div><a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800">Have a project in mind? <ArrowUpRight size={16} /></a></div>
          <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">{categories.map(c => <button key={c} role="tab" aria-selected={active === c} onClick={() => setActive(c)} className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${active === c ? "bg-emerald-600 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{c}</button>)}</div>
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((p, i) => <motion.article layout key={p.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .04 }} className="group rounded-2xl border border-slate-200 bg-white p-3 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/50">
            <ProjectPreview project={p} /><div className="px-2 pb-2 pt-5"><div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[.12em] text-emerald-700">{p.category}</p><h3 className="mt-1 text-lg font-extrabold tracking-tight">{p.title}</h3></div><span className="rounded-full bg-slate-100 p-2 text-slate-500"><ArrowUpRight size={16} /></span></div><p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-500">{p.description}</p><div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map(tag => <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-600">{tag}</span>)}</div><div className="mt-5 flex gap-2 border-t border-slate-100 pt-4"><a href="#contact" className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white hover:bg-emerald-700">Discuss a build <ArrowUpRight size={14} /></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub placeholder" className="grid w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700"><Github size={16} /></a></div></div>
          </motion.article>)}</motion.div>
          <p className="mt-5 text-xs text-slate-400">Note: project cards are visual placeholders. Replace their content and connect real demo/repository URLs in <code>app/page.tsx</code>.</p>
        </div>
      </section>

      <section id="services" className="section bg-slate-50/80">
        <div className="container"><div className="mb-10 text-center"><span className="eyebrow">What I can help with</span><h2 className="section-title mt-4">Build the right thing.<br className="hidden sm:block" /> <span className="text-emerald-600">Build it well.</span></h2><p className="section-copy mx-auto mt-4">From the first sketch to the final deployment, get a practical development partner focused on the details that matter.</p></div>
          <div className="grid gap-5 md:grid-cols-3">{services.map((s, i) => <motion.div key={s.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><s.icon size={23} /></div><h3 className="mt-6 text-xl font-extrabold leading-snug tracking-tight">{s.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{s.text}</p><ul className="mt-6 space-y-3">{s.points.map(point => <li key={point} className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Check size={16} className="text-emerald-600" />{point}</li>)}</ul></motion.div>)}</div>
        </div>
      </section>

      <section id="estimator" className="section">
        <div className="container"><div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start"><div className="pt-3"><span className="eyebrow">Plan your project</span><h2 className="section-title mt-4">A clearer starting point for your <span className="text-emerald-600">next build.</span></h2><p className="section-copy mt-4">Use the quick estimator to get a ballpark range. Final pricing depends on scope, integrations, content readiness and design complexity.</p><div className="mt-8 space-y-4"><div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"><Sparkles size={17} /></span><div><p className="font-bold">No commitment</p><p className="mt-1 text-sm text-slate-500">An initial guide, not a binding quote.</p></div></div><div className="flex gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"><MessageCircle size={17} /></span><div><p className="font-bold">Talk through the details</p><p className="mt-1 text-sm text-slate-500">Share your goals and refine the scope together.</p></div></div></div></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8"><div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-emerald-700">Project estimator</p><h3 className="mt-1 text-xl font-extrabold">Configure your project</h3></div><span className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700"><Zap size={20} /></span></div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2"><div><label className="label" htmlFor="type">Project type</label><select id="type" className="field" value={projectType} onChange={e => setProjectType(e.target.value)}><option>Landing page</option><option>Business website</option><option>E-commerce store</option><option>Web application</option></select></div><div><label className="label" htmlFor="pages">Pages / key screens</label><select id="pages" className="field" value={pages} onChange={e => setPages(e.target.value)}>{["1","3","5","8","10","15"].map(n => <option key={n} value={n}>{n} {Number(n) === 1 ? "page" : "pages"}</option>)}</select></div><div className="sm:col-span-2"><label className="label" htmlFor="timeline">Preferred timeline</label><select id="timeline" className="field" value={timeline} onChange={e => setTimeline(e.target.value)}><option>Priority (1–2 weeks)</option><option>Standard (3–5 weeks)</option><option>Flexible (6+ weeks)</option></select></div></div>
            <div className="mt-7 rounded-xl bg-gradient-to-br from-emerald-600 to-indigo-900 p-6 text-white"><div className="flex items-center justify-between text-sm text-white/75"><span>Estimated project range</span><span className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Indicative</span></div><p className="mt-2 text-3xl font-extrabold tracking-tight">${estimate.low.toLocaleString()} – ${estimate.high.toLocaleString()} <span className="text-sm font-medium text-white/65">USD</span></p><div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/80"><span className="flex items-center gap-1.5"><CheckCircle2 size={14} /> {timeline}</span><span className="flex items-center gap-1.5"><Layers3 size={14} /> {pages} pages / screens</span></div></div>
            <p className="mt-4 text-xs leading-5 text-slate-400">This is a sample frontend estimate in USD for planning only. It is not a final offer or an automated quote.</p>
            <a href="#contact" className="btn-primary mt-5 w-full">Request a detailed quote <ArrowRight size={16} /></a>
          </div></div></div>
      </section>

      <section id="about" className="section bg-slate-50/80">
        <div className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div><span className="eyebrow">A little about me</span><h2 className="section-title mt-4">Hi, I’m Ranjeet.<br /><span className="text-emerald-600">I build for the web.</span></h2><p className="mt-5 leading-8 text-slate-600">I’m a developer focused on creating useful, accessible and polished digital experiences. I enjoy turning ideas into clear interfaces, solving practical problems with code, and helping businesses establish a stronger online presence.</p><p className="mt-4 leading-8 text-slate-600">My approach is simple: understand the goal, keep the experience intuitive, and build with care so the result is ready to grow.</p><a href="#contact" className="btn-primary mt-7">Let’s work together <ArrowUpRight size={16} /></a></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><div className="mb-7 flex items-center justify-between"><h3 className="text-xl font-extrabold">Tools & capabilities</h3><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700"><Code2 size={20} /></span></div>
            {[{ title: "Frontend", icon: Code2, skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] }, { title: "Tools & workflow", icon: Layers3, skills: ["Git", "GitHub", "VS Code", "Vercel", "Responsive UI"] }, { title: "Design", icon: Palette, skills: ["UI/UX fundamentals", "Figma", "Wireframing", "Design systems"] }].map(group => <div key={group.title} className="border-b border-slate-100 py-5 last:border-0"><div className="mb-3 flex items-center gap-2 text-sm font-extrabold"><group.icon size={16} className="text-emerald-600" />{group.title}</div><div className="flex flex-wrap gap-2">{group.skills.map(skill => <motion.span whileHover={{ y: -2 }} key={skill} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">{skill}</motion.span>)}</div></div>)}
          </div></div>
      </section>

      <section id="contact" className="section">
        <div className="container"><div className="relative overflow-hidden rounded-[26px] bg-slate-950 px-6 py-12 text-white sm:px-10 lg:px-14"><div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" /><div className="relative grid gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><span className="eyebrow !text-emerald-300">Start a conversation</span><h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Let’s make your next idea <span className="text-emerald-300">real.</span></h2><p className="mt-5 max-w-md leading-7 text-slate-300">Tell me what you’re planning. I’ll get back to you to discuss the goals, scope and best next step.</p>
              <div className="mt-9 space-y-4"><a href="mailto:902ranjeetkumar@gmail.com" className="flex items-center gap-3 text-sm font-semibold text-white hover:text-emerald-300"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Mail size={18} /></span>902ranjeetkumar@gmail.com</a><a href="https://wa.me/923173287902" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm font-semibold text-white hover:text-emerald-300"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><MessageCircle size={18} /></span>+92 317 3287902</a></div>
              <div className="mt-8 flex gap-2"><a aria-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 p-3 text-slate-300 hover:bg-white/10"><Github size={18} /></a><a aria-label="LinkedIn" href="https://linkedin.com/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 p-3 text-slate-300 hover:bg-white/10"><Globe2 size={18} /></a><a aria-label="X" href="https://x.com/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 p-3 text-slate-300 hover:bg-white/10"><ArrowUpRight size={18} /></a></div>
            </div>
            <div className="rounded-2xl bg-white p-6 text-slate-900 sm:p-8"><div className="mb-6"><h3 className="text-xl font-extrabold">Tell me about your project</h3><p className="mt-1 text-sm text-slate-500">A few details are enough to get started.</p></div>
              {submitted ? <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6"><span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-600 text-white"><CheckCircle2 size={22} /></span><h4 className="mt-4 text-xl font-extrabold">Your enquiry is ready!</h4><p className="mt-2 text-sm leading-6 text-slate-600">This frontend does not send data to a server. Choose WhatsApp or email below to send your message directly.</p><div className="mt-5 flex flex-col gap-2 sm:flex-row"><a className="btn-primary flex-1" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Send via WhatsApp</a><a className="btn-outline flex-1" href={mailto}><Mail size={16} /> Open email</a></div><button onClick={() => setSubmitted(false)} className="mt-4 text-xs font-bold text-slate-500 underline">Edit enquiry</button></div> : <form onSubmit={submitForm} noValidate className="space-y-4"><div><label className="label" htmlFor="name">Your name</label><input id="name" className="field" placeholder="e.g. Alex Morgan" value={name} onChange={e => setName(e.target.value)} /></div><div><label className="label" htmlFor="email">Email address</label><input id="email" type="email" className="field" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} /></div><div><label className="label" htmlFor="details">Project details</label><textarea id="details" rows={4} className="field resize-y" placeholder="What would you like to build? What should it help you achieve?" value={details} onChange={e => setDetails(e.target.value)} /></div>{formError && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{formError}</p>}<button type="submit" className="btn-primary w-full">Prepare my enquiry <Send size={16} /></button><p className="text-center text-[11px] text-slate-400">No backend · Your details stay in this browser until you choose how to send.</p></form>}
            </div></div></div></div>
      </section>

      <footer className="border-t border-slate-100 py-7"><div className="container flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left"><a href="#home" className="font-extrabold tracking-tight">Ranjeet Kumar <span className="font-medium text-emerald-700">/ DevAgency</span></a><p className="text-xs text-slate-400">© 2026 Ranjeet Kumar / DevAgency. All rights reserved.</p><a href="#home" className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-700">Back to top <ArrowUpRight size={13} /></a></div></footer>
    </main>
  );
}
