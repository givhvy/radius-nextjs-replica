"use client";
import { useState, useEffect } from "react";

const logos = [
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/claude-wordmark.svg?updatedAt=1774506029294", alt: "Claude", w: 120 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/openai-wordmark.svg?updatedAt=1774506018846", alt: "OpenAI", w: 90 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/clerk-wordmark.svg?updatedAt=1774506017732", alt: "Clerk", w: 110 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/github-wordmark.svg?updatedAt=1774506017773", alt: "Github", w: 130 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/supabase-wordmark.svg?updatedAt=1774505959081", alt: "Supabase", w: 130 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/nvidia-wordmark.svg?updatedAt=1774505932822", alt: "Nvidia", w: 100 },
  { src: "https://ik.imagekit.io/nextjsshop/logo-cloud/stripe-wordmark.svg?updatedAt=1782734647160", alt: "Stripe", w: 110 },
];

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [annual, setAnnual] = useState(false);
  const [teamSize, setTeamSize] = useState(5);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [planIndex, setPlanIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPlanIndex((p) => (p + 1) % 4), 2500);
    return () => clearInterval(id);
  }, []);

  const perUser = { starter: 60, growth: 120 };
  const total = (base: number) => Math.round(base * teamSize * (annual ? 0.8 : 1));
  const priceLabel = (base: number) => `$${total(base).toLocaleString()}`;

  return (
    <div className="bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 h-16">
          <a href="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Radius logo" className="h-6 w-auto" />
            <span className="text-lg font-semibold text-gray-900">Radius</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#integrations">Integrations</a>
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#pricing">Pricing</a>
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#">Changelog</a>
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#">Blog</a>
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#">About</a>
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#">Contact</a>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a className="text-sm font-medium text-gray-700 hover:text-gray-900" href="#">Log in</a>
            <a className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors" href="#">Get started</a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
          </button>
        </nav>
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="px-4 py-4 space-y-1 bg-white border-t border-gray-100">
            {["Integrations", "Pricing", "Changelog", "Blog", "About", "Contact"].map((l) => (
              <a key={l} className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" href="#">{l}</a>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100 space-y-3">
              <a className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md" href="#">Log in</a>
              <a className="block text-center px-4 py-3 text-base font-medium text-white bg-black rounded-lg" href="#">Get started</a>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="w-full bg-white border-b border-gray-200">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-4rem)] py-12 lg:py-0 relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />
            <div className="flex flex-col justify-center max-w-xl lg:pr-8">
              <a href="#" className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 mb-6 group w-fit">
                Introducing Radius: The AI workspace for teams <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <h1 className="text-[32px] sm:text-[42px] lg:text-[52px] font-semibold text-gray-900 leading-[1.05] tracking-tight mb-6">
                The next-generation AI assistant for your team
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                Context-aware chats, automated codebase diagnostics, and deep integration with your engineering and ticketing stack. Bring the power of state-of-the-art language models directly into your workspace.
              </p>
              <div><a href="#" className="inline-flex items-center justify-center rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800">Get Started</a></div>
            </div>
            <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[600px] lg:pl-8">
              <div className="absolute inset-0 lg:left-8 overflow-hidden">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div className="absolute top-8 left-8 sm:top-12 sm:left-12 lg:left-20 right-0 bottom-0 rounded-tl-xl overflow-hidden p-[1.5px] bg-gradient-to-br from-white/60 via-white/20 to-white/40 backdrop-blur-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] ring-1 ring-white/40">
                <div className="relative w-full h-full rounded-tl-[10px] overflow-hidden bg-white/10">
                  <img src="/dashboard.png" alt="Dashboard preview" className="absolute inset-0 w-full h-full object-cover object-left-top" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGO CLOUD MARQUEE */}
      <section className="w-full bg-white border-y border-gray-200/70 py-6 sm:py-8 overflow-hidden">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="relative overflow-hidden">
            <div className="flex w-max items-center gap-x-10 sm:gap-x-14" style={{ animation: "marquee-left 22s linear infinite" }}>
              {[...logos, ...logos, ...logos].map((l, i) => (
                <div key={i} className="flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity grayscale">
                  <img src={l.src} alt={l.alt} width={l.w} height={30} className="h-5 sm:h-6 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY RADIUS */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28" id="why-radius">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <header className="mb-12 grid grid-cols-12 gap-x-4 gap-y-4 sm:mb-16 md:mb-20">
            <p className="col-span-12 text-sm sm:text-base text-[#524f49]">Why Radius?</p>
            <h2 className="col-span-12 text-2xl sm:text-3xl md:col-span-5 md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d]">
              The core model workspace<br />that grows with your needs
            </h2>
            <p className="col-span-12 text-sm sm:text-base leading-normal text-[#524f49] md:col-span-6 md:col-start-7">
              Other assistants live in browser tabs, disconnected from your actual workspace tools. Radius brings AI directly into your developer terminal, documents, calendars, and tickets, keeping your operations fully integrated.
            </p>
          </header>
          <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {/* Card 1 */}
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-10">
                  <div className="grid grid-cols-3 gap-4 sm:gap-5">
                    {[
                      <path key="u" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />,
                      <path key="p" d="M2 22h20 M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" />,
                      <g key="c"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></g>,
                      <g key="s"><path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" /><path d="M3 21h18" /></g>,
                      <path key="k" d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />,
                      <g key="ch"><path d="m17 11-5-5-5 5" /><path d="m17 18-5-5-5 5" /></g>,
                    ].map((icon, i) => (
                      <div key={i} className="relative grid aspect-square w-10 sm:w-12 md:w-14 place-items-center rounded-lg bg-white text-[#0f0e0d] shadow-sm">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[40%] w-[40%]">{icon}<circle cx="9" cy="7" r="4" style={{ display: i === 0 ? "block" : "none" }} /></svg>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl md:text-2xl font-normal leading-[1.2] text-[#0f0e0d]">All-in-one assistant workspace</h3>
                <p className="text-sm sm:text-base leading-normal text-[#524f49]">Chat with AI models, draft documents, run diagnostics, and trigger external automations from a single context-aware dashboard. No more hopping between tabs.</p>
              </div>
            </article>
            {/* Card 2 */}
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute bottom-[-1.5rem] right-[-1.5rem] left-8 top-8 sm:left-10 sm:top-10 md:left-12 md:top-12">
                  <div className="grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-tl-lg bg-[#fafaf9] shadow-sm ring-1 ring-white/60">
                    <div className="flex items-center gap-1.5 border-b border-[#e5e5e3] px-3 py-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" x2="20" y1="9" y2="9" /><line x1="4" x2="20" y1="15" y2="15" /><line x1="10" x2="8" y1="3" y2="21" /><line x1="16" x2="14" y1="3" y2="21" /></svg>
                      <span className="text-[11px] sm:text-xs font-medium text-[#0f0e0d]">diagnostics</span>
                    </div>
                    <div className="flex flex-col gap-3 py-3">
                      {[
                        { name: "Olivia Hartley", time: "9:14", text: "@Radius run diagnostics on client component dependencies and draft a fix", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
                        { name: "Radius", time: "9:14", text: "Found build error in next.config.ts due to missing @next/mdx loader. Drafted fix in branch 'fix/mdx-loader' and ran verification build.", img: "/logo.svg" },
                        { name: "Olivia Hartley", time: "9:15", text: "Love this — saved me an afternoon.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
                      ].map((m, i) => (
                        <div key={i} className="flex gap-2 px-3">
                          <img src={m.img} alt="" className="h-7 w-7 rounded-md object-cover shrink-0 bg-[#f2f1f0]" />
                          <div>
                            <div className="flex items-baseline gap-1.5 text-[11px] sm:text-xs font-medium text-[#0f0e0d]">{m.name}<span className="text-[10px] font-normal text-[#6e6a65]">{m.time}</span></div>
                            <p className="text-[11px] sm:text-xs leading-normal text-[#524f49]">{m.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl md:text-2xl font-normal leading-[1.2] text-[#0f0e0d]">Collaborate across Slack, terminal, or Web</h3>
                <p className="text-sm sm:text-base leading-normal text-[#524f49]">Whether you trigger a prompt via Slack DM, terminal, or our Web canvas, Radius keeps your context and generation history fully synchronized.</p>
              </div>
            </article>
            {/* Card 3 */}
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute bottom-[-1.5rem] right-[-1.5rem] left-8 top-8 sm:left-10 sm:top-10 md:left-12 md:top-12">
                  <div className="grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-tl-lg bg-[#fafaf9] shadow-sm ring-1 ring-white/60">
                    <div className="flex items-center justify-between px-3 py-2 border-b border-[#e5e5e3]">
                      <h4 className="text-[11px] sm:text-xs font-medium text-[#0f0e0d]">Frontier models</h4>
                    </div>
                    <div className="flex flex-col">
                      {[
                        { name: "Claude 3.5 Sonnet", desc: "Deep codebase reasoning and dynamic code editing", logo: "https://img.logo.dev/anthropic.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" },
                        { name: "GPT-4o", desc: "Fast conversational speed and image inputs", logo: "https://img.logo.dev/openai.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" },
                        { name: "DeepSeek R1", desc: "Long-context logical deductions and code tracing", logo: "https://img.logo.dev/deepseek.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" },
                      ].map((m) => (
                        <div key={m.name} className="mx-3 flex items-center gap-3 p-3 border-b border-[#e5e5e3] last:border-0">
                          <img src={m.logo} alt="" className="h-7 w-7 rounded-full object-contain shrink-0" />
                          <div><h5 className="text-[11px] sm:text-xs font-medium text-[#0f0e0d]">{m.name}</h5><p className="text-[10px] sm:text-[11px] text-[#524f49]">{m.desc}</p></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg sm:text-xl md:text-2xl font-normal leading-[1.2] text-[#0f0e0d]">Swap frontier models on the fly</h3>
                <p className="text-sm sm:text-base leading-normal text-[#524f49]">Switch between advanced models depending on the complexity of your prompts. Choose speed, intelligence, or deep reasoning at any step.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* MODEL WORKSPACE GRID */}
      <section className="bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16">
            <p className="text-sm sm:text-base text-[#524f49]">Model workspace</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d]">From prompts to production,<br />no manual steps</h2>
            <p className="max-w-xl text-sm sm:text-base leading-normal text-[#524f49]">Code diagnostics, repo monitoring, status reports, and integrations run automatically. Your team never has to track it manually.</p>
          </header>
          <div className="grid grid-cols-1 overflow-hidden rounded-md border border-[#e5e5e3] bg-white sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Context-aware chats", desc: "Seamlessly reference files, folders, issues, and code directly inside chat messages. The model stays fully aligned with your project.", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M16 3.128a4 4 0 0 1 0 7.744 M22 21v-2a4 4 0 0 0-3-3.87 M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8" },
              { title: "Dynamic code generation", desc: "Autocomplete, refactor, and generate clean scripts and features with live compilation feedback. Accelerate development with zero syntax struggles.", icon: "M2 22h20 M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" },
              { title: "Automated workflows", desc: "Set up automated agents that monitor repositories, update tickets, and summarize drafts on schedules. Free up senior engineers.", icon: "M12 12a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6v6l4 2" },
              { title: "Interactive artifact views", desc: "Iterate on UI mockups, documents, and markdown previews side-by-side inside the chat workspace. Design and review in real-time.", icon: "m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284 M3 21h18" },
              { title: "Granular permissions", desc: "Folder-level access control, role-based visibility, and full audit logs. Sensitive database credentials and customer records stay secure.", icon: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z M16.5 7.5a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1" },
              { title: "Direct integrations", desc: "Sync with GitHub, Slack, Jira, Notion, and production databases to trigger complex actions using natural language.", icon: "M3 3v16a2 2 0 0 0 2 2h16 M18 17V9 M13 17V5 M8 17v-3" },
            ].map((c, i) => (
              <article key={c.title} className="flex flex-col gap-6 p-6 sm:p-7 md:p-8 border-b border-r border-[#e5e5e3] last:border-b-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
                <div className="grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-md bg-[#f2f1f0] text-[#0f0e0d]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d={c.icon} /></svg>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base sm:text-lg font-medium leading-[1.3] text-[#0f0e0d]">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-[#524f49]">{c.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AGENTIC WORKSPACES */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28" id="people-agents">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-between gap-10 md:col-span-5">
              <header className="flex flex-col gap-4">
                <p className="text-sm sm:text-base text-[#524f49]">Agentic workspaces</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d]">Set up a goal. Watch it run.</h2>
                <p className="text-sm sm:text-base leading-normal text-[#524f49]">Define tasks in plain English. Radius plans the execution steps, scans files, modifies code, and runs validations autonomously.</p>
              </header>
              <div className="flex flex-col divide-y divide-[#e5e5e3]">
                {[
                  { title: "Autonomous execution", desc: "Create agentic routines that inspect codebases, execute terminal testing scripts, and summarize findings. Fully hands-off." },
                  { title: "Integrated toolchains", desc: "Pass variables and outputs seamlessly between compiler systems, database migrations, and ticketing APIs. No manual glue." },
                  { title: "Grounded reasoning", desc: "Model outputs are directly grounded in your repository files, workspace structures, and Slack channels—avoiding generic AI hallucinations." },
                ].map((f) => (
                  <div key={f.title} className="flex items-start gap-4 py-5 sm:py-6">
                    <div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md bg-[#f2f1f0] text-[#0f0e0d]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><rect width="8" height="8" x="3" y="3" rx="2" /><path d="M7 11v4a2 2 0 0 0 2 2h4" /><rect width="8" height="8" x="13" y="13" rx="2" /></svg>
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-[#0f0e0d]">{f.title}</h3>
                      <p className="text-sm leading-relaxed text-[#524f49] mt-1">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-md bg-[#f2f1f0] md:col-span-7 md:min-h-[600px] flex flex-col justify-center p-6 sm:p-10 md:px-16 md:py-16">
              <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="relative z-10 mx-auto flex w-full max-w-[28rem] flex-col gap-6">
                <div className="relative flex items-center gap-3 rounded-full bg-[#fafaf9] py-2 pl-5 pr-2 shadow-sm">
                  <p className="flex-1 truncate text-sm text-[#0f0e0d]">Fix the next/mdx compilation build error in app/blog</p>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0f0e0d] text-[#fafaf9]"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg></span>
                </div>
                <div className="rounded-lg bg-[#fafaf9] shadow-sm overflow-hidden">
                  <div className="flex items-center justify-between px-6 py-4"><h4 className="text-sm font-medium text-[#0f0e0d]">mdx compilation plan</h4></div>
                  <hr className="border-[#e5e5e3]" />
                  <div className="relative h-[18rem] overflow-hidden">
                    <div className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]" style={{ transform: `translateY(-${planIndex * 1.5}rem)` }}>
                      {[
                        { title: "Read codebase files", desc: "Analyzed 12 files in client directory", active: planIndex === 0 },
                        { title: "Diagnose build errors", desc: "Found unresolved external module node:fs/promises", active: planIndex === 1 },
                        { title: "Modify page components", desc: "Converted index page to Server Component", active: planIndex === 2 },
                        { title: "Wrap config with next/mdx", desc: "Configured pageExtensions and MDX compiler", active: planIndex === 3 },
                        { title: "Run build validation", desc: "Turbopack build compiled in 2.4s", active: false },
                        { title: "Publish change to git", desc: "Pushed branch fix/mdx-loader to origin", active: false },
                      ].map((step) => (
                        <div key={step.title} className="flex items-center gap-3 px-6" style={{ height: "4.5rem", opacity: step.active ? 1 : 0.45 }}>
                          <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${step.active ? "bg-[#0f0e0d] text-[#fafaf9]" : "bg-[#f2f1f0] text-[#0f0e0d]"}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M13 5h8 M13 12h8 M13 19h8 m-13 0 2 2 4-4 M3 7l2 2 4-4" /></svg>
                          </div>
                          <div><h5 className="text-[13px] font-medium text-[#0f0e0d]">{step.title}</h5><p className="text-[13px] text-[#524f49]">{step.desc}</p></div>
                          <span className="ml-auto text-[#0f0e0d]">›</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEXT SYNTHESIS - exact replica with double-border cards + scenic bg */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28" id="performance">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12 items-stretch">
            {/* LEFT: scenic bg with report cards - matches screenshot 1 */}
            <div className="relative overflow-hidden rounded-md bg-[#f2f1f0] md:col-span-7 flex items-center justify-center p-6 sm:p-8 lg:p-10 min-h-[540px]">
              <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
              {/* subtle code pattern overlay */}
              <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 14px, #0f0e0d 15px)`, mixBlendMode: "multiply" }} />
              <div className="relative flex w-full max-w-[24rem] flex-col gap-4">
                <div className="relative">
                  <div className="relative isolate overflow-visible rounded-lg bg-[#fafaf9] shadow-sm ring-1 ring-black/[0.06]">
                    <div className="absolute left-1/2 top-0 z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fafaf9] p-[3px] md:h-16 md:w-16 shadow-sm"><img src="/logo.svg" alt="" className="h-full w-full rounded-full object-cover bg-white" /></div>
                    <div className="flex items-center justify-between gap-4 px-6 py-4 pt-8 md:pt-10"><h3 className="text-sm font-medium leading-tight text-[#0f0e0d]">Radius Synthesis · Research Report</h3></div>
                    <hr className="m-0 border-t border-[#e5e5e3]" />
                    <div className="review-fade flex flex-col gap-1.5 px-6 py-4"><p className="shimmer-label text-[11px] font-medium uppercase tracking-wider">Reasoning</p><p className="text-[13px] leading-normal text-[#0f0e0d]">We compiled feedback, issue reports, and source files across your repository. The context suggests the main bottleneck is related to server-only modules imported in client files. We recommend refactoring component boundaries to use next/mdx loaders directly…</p></div>
                    <hr className="m-0 border-t border-[#e5e5e3]" />
                    <div className="flex items-center justify-between gap-3 px-6 py-3.5"><span className="text-[13px] text-[#0f0e0d]">Sources</span><div className="flex items-center gap-1.5"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#f2f1f0]"><img src="https://img.logo.dev/google.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" alt="" className="h-3.5 w-3.5 object-contain" /></span><span className="grid h-5 w-5 place-items-center rounded-full bg-[#f2f1f0]"><img src="https://img.logo.dev/slack.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" alt="" className="h-3.5 w-3.5 object-contain" /></span><span className="grid h-5 w-5 place-items-center rounded-full bg-[#f2f1f0]"><img src="https://img.logo.dev/linear.app?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" alt="" className="h-3.5 w-3.5 object-contain" /></span><span className="grid h-5 w-5 place-items-center rounded-full bg-[#f2f1f0]"><img src="https://img.logo.dev/github.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" alt="" className="h-3.5 w-3.5 object-contain" /></span></div></div>
                  </div>
                  <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.5rem+8px)] border-[8px] border-white/25" />
                  <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.5rem+8px)] border border-white" style={{ WebkitMaskImage: "linear-gradient(90deg,#fff,transparent)", maskImage: "linear-gradient(90deg,#fff,transparent)" }} />
                </div>
                <div className="flex items-center justify-center gap-8 py-1 text-white"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M8 18L12 22L16 18" /><path d="M12 2V22" /></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M8 6L12 2L16 6" /><path d="M12 2V22" /></svg></div>
                <div className="relative">
                  <div className="relative flex items-start gap-3 rounded-lg bg-[#fafaf9] p-4 shadow-sm ring-1 ring-black/[0.06]"><img src="https://img.logo.dev/github.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png" alt="" className="h-8 w-8 rounded-md object-cover shrink-0" /><div><h3 className="text-[13px] font-medium text-[#0f0e0d]">Radius updated research file</h3><p className="text-[13px] text-[#524f49]">Sourced from GitHub issues and Slack threads</p></div></div>
                  <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.5rem+8px)] border-[8px] border-white/25" />
                  <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.5rem+8px)] border border-white" style={{ WebkitMaskImage: "linear-gradient(90deg,#fff,transparent)", maskImage: "linear-gradient(90deg,#fff,transparent)" }} />
                </div>
              </div>
            </div>
            {/* RIGHT: text */}
            <div className="md:col-span-5 flex flex-col justify-center gap-8">
              <header className="flex flex-col gap-4">
                <p className="text-sm font-normal text-[#524f49]">Context synthesis</p>
                <h2 className="text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d] sm:text-3xl md:text-4xl lg:text-[2.4rem]">Deep context compilation,<br />not generic answers</h2>
                <p className="text-sm sm:text-base leading-normal text-[#524f49]">Compile notes, chats, issues, and documents into comprehensive summaries grounded in real team data.</p>
              </header>
              <div className="flex flex-col divide-y divide-[#e5e5e3]">
                <div className="flex items-start gap-4 py-5 sm:py-6"><div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md bg-[#f2f1f0] text-[#0f0e0d]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></svg></div><div><h3 className="text-sm sm:text-base font-medium text-[#0f0e0d]">Cross-platform context sourcing</h3><p className="text-sm leading-relaxed text-[#524f49] mt-1">Connect to your engineering and operations stacks to automatically ground chats in real documentation and tickets.</p></div></div>
                <div className="flex items-start gap-4 py-5 sm:py-6 border-t border-[#e5e5e3]"><div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md bg-[#f2f1f0] text-[#0f0e0d]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /><rect x="14" y="2" width="8" height="8" rx="1" /></svg></div><div><h3 className="text-sm sm:text-base font-medium text-[#0f0e0d]">Dynamic reports and summaries</h3><p className="text-sm leading-relaxed text-[#524f49] mt-1">Generate specifications, architecture overviews, and test reports with up-to-date repository insights.</p></div></div>
                <div className="flex items-start gap-4 py-5 sm:py-6 border-t border-[#e5e5e3]"><div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-md bg-[#f2f1f0] text-[#0f0e0d]"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" /></svg></div><div><h3 className="text-sm sm:text-base font-medium text-[#0f0e0d]">Interactive editing</h3><p className="text-sm leading-relaxed text-[#524f49] mt-1">Iterate on drafted content inside the visual canvas workspace with real-time feedback loops.</p></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENT ROLES - exact gradient overlay + plus button */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <header className="mb-10 flex flex-col gap-4 sm:mb-12 md:mb-16"><p className="text-sm font-normal text-[#524f49] sm:text-base">Built for</p><h2 className="text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d] sm:text-3xl md:text-4xl lg:text-[2.4rem]">Different roles. Same product.</h2></header>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {[
              { label: "Deep codebase reasoning for", title: "Developers & Engineers", desc: "Diagnose compilation errors, write integration tests, and build features directly in your repo context.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=60" },
              { label: "Interactive layout designs for", title: "Designers & Creators", desc: "Iterate on mockups and user experiences side-by-side with real-time markdown previews.", img: "https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=600&auto=format&fit=crop&q=60" },
              { label: "Dynamic research compiling for", title: "Product & Operations", desc: "Draft specs, compile sprint reviews, and manage issue routing using grounded workspace data.", img: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324?w=600&auto=format&fit=crop&q=60" },
            ].map((c) => (
              <article key={c.title} className="group relative overflow-hidden rounded-lg bg-[#f2f1f0]">
                <div className="relative aspect-[3/4] w-full"><img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover" /><div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" /><button type="button" className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#0f0e0d]/70 text-white backdrop-blur-sm hover:bg-[#0f0e0d] sm:h-9 sm:w-9">+</button><div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 sm:p-6 text-white"><p className="text-xs sm:text-sm text-white/85">{c.label}</p><h3 className="text-base sm:text-lg font-medium leading-[1.25]">{c.title}</h3><p className="mt-1 max-w-[26ch] text-xs sm:text-sm leading-normal text-white/85">{c.desc}</p></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28" id="pricing">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <header className="mb-10 flex flex-col gap-4 text-center sm:mb-12">
            <p className="text-sm sm:text-base text-[#524f49]">Pricing</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d]">Simple pricing,<br />built to scale with you</h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#524f49]">One flat per-user fee. No seat tiers, no add-on modules, no surprise integration costs.</p>
          </header>

          <div className="mx-auto mb-10 flex w-full max-w-3xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {/* Elastic slider - matches screenshot 2: pill with Team size left, 5 users right */}
            <div className="relative w-full max-w-[420px] h-9 rounded-full bg-[#f2f1f0] border border-transparent overflow-hidden flex items-center px-3">
              <span className="text-sm font-medium text-[#524f49]">Team size</span>
              <input type="range" min={1} max={50} value={teamSize} onChange={(e) => setTeamSize(parseInt(e.target.value))} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="pointer-events-none absolute top-1/2 h-5 w-1 rounded-full bg-[#0f0e0d]" style={{ left: `calc(${((teamSize - 1) / 49) * 100}% )`, transform: "translate(-50%, -50%)" }} />
              <span className="ml-auto font-mono text-sm font-medium text-[#0f0e0d]">{teamSize} users</span>
            </div>
            <div role="tablist" className="inline-flex items-center rounded-full border border-[#e5e5e3] bg-white p-1">
              <button role="tab" aria-selected={!annual} onClick={() => setAnnual(false)} className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${!annual ? "bg-[#0f0e0d] text-[#fafaf9]" : "text-[#524f49] hover:text-[#0f0e0d]"}`}>Monthly</button>
              <button role="tab" aria-selected={annual} onClick={() => setAnnual(true)} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${annual ? "bg-[#0f0e0d] text-[#fafaf9]" : "text-[#524f49] hover:text-[#0f0e0d]"}`}>Annual<span className="rounded-full bg-[#f2f1f0] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#0f0e0d]">Save 20%</span></button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* Starter - with double border like screenshot 3 */}
            <div className="relative h-full">
              <article className="relative flex h-full flex-col rounded-xl bg-white p-6 sm:p-7 md:p-8 shadow-sm">
                <header className="flex flex-col gap-2"><h3 className="text-lg sm:text-xl font-medium text-[#0f0e0d]">Starter</h3><p className="text-sm leading-normal text-[#524f49]">An AI companion to boost your day-to-day productivity.</p></header>
                <div className="mt-6 flex items-baseline gap-1"><span className="text-3xl sm:text-4xl md:text-[2.5rem] font-normal tracking-[-0.015em] text-[#0f0e0d]">{priceLabel(perUser.starter)}</span><span className="text-sm text-[#524f49]">/mo</span></div>
                <div className="mt-6"><a href="#" className="inline-flex w-full items-center justify-center rounded-md bg-[#f2f1f0] px-4 py-2.5 text-sm font-medium text-[#0f0e0d] hover:bg-[#e5e5e3]">Start free trial</a></div>
                <hr className="my-6 sm:my-7 border-[#e5e5e3]" />
                <ul className="flex flex-col gap-3">{["Up to 5 team members", "Access to standard models (GPT-4o mini, Claude Haiku)", "Basic file and document uploads", "Slack integration", "Standard response times"].map((f) => (<li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-[#524f49]"><span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f2f1f0] text-[#0f0e0d]"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6 9 17l-5-5" /></svg></span><span>{f}</span></li>))}</ul>
              </article>
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border-[8px] border-white/25" />
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border border-zinc-500/20" style={{ WebkitMaskImage: "linear-gradient(90deg,#fff,transparent)", maskImage: "linear-gradient(90deg,#fff,transparent)" }} />
            </div>
            {/* Growth - dark with double border white/25 */}
            <div className="relative h-full">
              <article className="relative flex h-full flex-col rounded-xl bg-[#0f0e0d] p-6 sm:p-7 md:p-8 text-white shadow-sm">
                <header className="flex flex-col gap-2"><h3 className="text-lg sm:text-xl font-medium">Growth</h3><p className="text-sm leading-normal text-white/60">Collaborative AI features for active engineering and product teams.</p></header>
                <div className="mt-6 flex items-baseline gap-1"><span className="text-3xl sm:text-4xl md:text-[2.5rem] font-normal tracking-[-0.015em]">{priceLabel(perUser.growth)}</span><span className="text-sm text-white/60">/mo</span></div>
                <div className="mt-6"><a href="#" className="inline-flex w-full items-center justify-center rounded-md bg-white px-4 py-2.5 text-sm font-medium text-[#0f0e0d] hover:bg-gray-100">Start Growth pilot</a></div>
                <hr className="my-6 sm:my-7 border-white/10" />
                <ul className="flex flex-col gap-3">{["Unlimited team members", "Everything in Starter", "Advanced models (Claude 3.5 Sonnet, GPT-4o, DeepSeek R1)", "Deep codebase index & file context", "Model Context Protocol (MCP) integrations", "Priority chat support"].map((f) => (<li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-white/85"><span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white text-[#0f0e0d]"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6 9 17l-5-5" /></svg></span><span>{f}</span></li>))}</ul>
              </article>
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border-[8px] border-white/25" />
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border border-zinc-500/50" style={{ WebkitMaskImage: "linear-gradient(90deg,#fff,transparent)", maskImage: "linear-gradient(90deg,#fff,transparent)" }} />
            </div>
            {/* Enterprise - with double border */}
            <div className="relative h-full">
              <article className="relative flex h-full flex-col rounded-xl bg-white p-6 sm:p-7 md:p-8 shadow-sm">
                <header className="flex flex-col gap-2"><h3 className="text-lg sm:text-xl font-medium text-[#0f0e0d]">Enterprise</h3><p className="text-sm leading-normal text-[#524f49]">Advanced compliance, custom models, and dedicated environments.</p></header>
                <div className="mt-6 flex items-baseline gap-1"><span className="text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0f0e0d]">Let&apos;s talk</span></div>
                <div className="mt-6"><a href="#" className="inline-flex w-full items-center justify-center rounded-md bg-[#f2f1f0] px-4 py-2.5 text-sm font-medium text-[#0f0e0d] hover:bg-[#e5e5e3]">Contact sales</a></div>
                <hr className="my-6 sm:my-7 border-[#e5e5e3]" />
                <ul className="flex flex-col gap-3">{["Everything in Growth", "SOC 2 Type II, SSO/SAML, SCIM", "Zero-data-training guarantee (private API nodes)", "Dedicated model endpoints and custom prompt rules", "Dedicated CSM and custom SLAs"].map((f) => (<li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-[#524f49]"><span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f2f1f0] text-[#0f0e0d]"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6 9 17l-5-5" /></svg></span><span>{f}</span></li>))}</ul>
              </article>
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border-[8px] border-white/25" />
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 rounded-[calc(0.75rem+8px)] border border-zinc-500/20" style={{ WebkitMaskImage: "linear-gradient(90deg,#fff,transparent)", maskImage: "linear-gradient(90deg,#fff,transparent)" }} />
            </div>
          </div>
          <p className="mx-auto mt-10 max-w-xl text-center text-xs sm:text-sm text-[#6e6a65]">Prices exclude VAT/GST. Volume discounts apply automatically for larger teams. All plans include unlimited integrations.</p>
        </div>
      </section>

      {/* SECURITY */}
      <section className="border-t border-white/10 bg-[#0a0a0a] py-16 sm:py-20 md:py-24 lg:py-28" id="security">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 lg:col-span-8">
              <p className="text-sm sm:text-base text-white/50">Security &amp; Privacy</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-white mt-4">Enterprise-grade data safety</h2>
              <p className="max-w-2xl text-sm sm:text-base text-white/60 mt-4">SOC 2 Type II compliant, SSO/SAML authorization, folder-level permissions, and zero-data-training guarantees to keep your proprietary codebase secure.</p>
            </div>
            <div className="md:col-span-5 lg:col-span-4 flex items-center gap-6 md:justify-end">
              <img src="/AICPA-SOC.png" alt="AICPA SOC certified" className="h-36 w-36 object-contain" />
              <img src="/SSO-SAML.png" alt="SSO / SAML supported" className="h-36 w-36 object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="border-t border-[#e5e5e3] bg-[#fafaf9] py-16 sm:py-20 md:py-24 lg:py-28" id="integrations">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <header className="mb-10 sm:mb-12 md:mb-16">
            <p className="text-sm sm:text-base text-[#524f49]">Integrations</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.4rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d] mt-4">Works where your team<br />already does</h2>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute bottom-[-1.5rem] right-[-1.5rem] left-8 top-8 sm:left-10 sm:top-10 md:left-12 md:top-12">
                  <div className="grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-tl-lg bg-[#fafaf9] shadow-sm">
                    <div className="flex items-center gap-1.5 border-b border-[#e5e5e3] px-3 py-2"><span className="text-[11px] font-medium"># ask-radius</span></div>
                    <div className="flex flex-col gap-3 py-3">
                      <div className="flex gap-2 px-3"><img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" className="h-7 w-7 rounded-md object-cover" /><div><div className="text-[11px] font-medium">Hannah Reid <span className="font-normal text-[#6e6a65]">14:02</span></div><p className="text-[11px] text-[#524f49]">How do I resolve the next/mdx compilation build error?</p></div></div>
                      <div className="flex gap-2 px-3"><img src="/logo.svg" alt="" className="h-7 w-7 rounded-md" /><div><div className="text-[11px] font-medium">Radius <span className="font-normal text-[#6e6a65]">14:02</span></div><p className="text-[11px] text-[#524f49]">You need to configure createMDX inside next.config.ts… <span className="font-medium text-[#0f0e0d]">docs/mdx-loader §2.1</span>.</p></div></div>
                      <div className="flex gap-2 px-3"><img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="" className="h-7 w-7 rounded-md object-cover" /><div><div className="text-[11px] font-medium">Hannah Reid <span className="font-normal text-[#6e6a65]">14:03</span></div><p className="text-[11px] text-[#524f49]"><span className="font-medium text-[#0f0e0d]">@Radius</span> draft the next.config.ts configuration wrapper for me</p></div></div>
                    </div>
                  </div>
                </div>
              </div>
              <div><h3 className="text-lg sm:text-xl md:text-2xl font-normal text-[#0f0e0d]">Slack agent</h3><p className="text-sm sm:text-base text-[#524f49] mt-2">A collaborative assistant for every developer, right in Slack. Troubleshoot build logs, check PR statuses, and query project documentation from the chat window your team lives in.</p></div>
            </article>
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-8">
                  <div className="w-full max-w-[22rem] rounded-2xl bg-[#fafaf9] shadow-sm p-2">
                    <p className="text-sm text-[#0f0e0d] px-2 pt-2 pb-3">Search repository files for all uses of node:fs/promises in client page components.</p>
                    <div className="flex items-center justify-between px-2"><span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e5e3] px-2 py-0.5 text-[11px] font-medium"><img src="/logo.svg" alt="" className="h-4 w-4" /> Radius</span><span className="grid h-9 w-9 place-items-center rounded-full bg-[#0f0e0d] text-white">↑</span></div>
                  </div>
                </div>
              </div>
              <div><h3 className="text-lg sm:text-xl md:text-2xl font-normal text-[#0f0e0d]">MCP interface</h3><p className="text-sm sm:text-base text-[#524f49] mt-2">Connect Radius to Claude web, Claude Code, Cursor, or any MCP-compatible host. Every workspace action is available over MCP, so it slots into your automation workflows too.</p></div>
            </article>
            <article className="flex flex-col gap-6 sm:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#f2f1f0]">
                <img src="/bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4" style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 95%)" }}>
                  <div className="flex gap-4">
                    {[
                      "https://img.logo.dev/slack.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/google.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/microsoft.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/notion.so?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                    ].map((s) => (
                      <div key={s} className="grid h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 place-items-center rounded-lg bg-white shadow-sm"><img src={s} alt="" className="h-6 w-6 object-contain" /></div>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {[
                      "https://img.logo.dev/github.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/gitlab.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/jira.com?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                      "https://img.logo.dev/linear.app?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ&size=112&format=png",
                    ].map((s) => (
                      <div key={s} className="grid h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 place-items-center rounded-lg bg-white shadow-sm"><img src={s} alt="" className="h-6 w-6 object-contain" /></div>
                    ))}
                  </div>
                </div>
              </div>
              <div><h3 className="text-lg sm:text-xl md:text-2xl font-normal text-[#0f0e0d]">Platform integrations</h3><p className="text-sm sm:text-base text-[#524f49] mt-2">Sync with GitHub, GitLab, Slack, Jira, Notion, Linear, Google Workspace, Okta, and Vercel. Codebase context flows securely between your platforms.</p></div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#e5e5e3] bg-white py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <p className="text-sm sm:text-base text-[#524f49]">FAQ</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal leading-[1.2] tracking-[-0.015em] text-[#0f0e0d] mt-4">Everything you need<br />to know</h2>
            <p className="text-sm sm:text-base text-[#524f49] mt-4">Answers to the questions we hear most. Still curious? We&apos;re happy to chat.</p>
          </div>
          <div className="md:col-span-7 divide-y divide-[#e5e5e3] border-y border-[#e5e5e3]">
            {[
              { q: "How does Radius handle data privacy and security?", a: "Radius is SOC 2 Type II compliant with SSO/SAML, folder-level permissions, and zero-data-training guarantees. Your codebase never trains public models — private API nodes keep data isolated." },
              { q: "Which AI models does Radius support?", a: "Swap between Claude 3.5 Sonnet, GPT-4o, DeepSeek R1 and more on the fly. Choose speed, reasoning, or deep code intelligence per prompt." },
              { q: "How does codebase context indexing work?", a: "Radius indexes your repositories, tickets, and docs to ground every answer in real files. Reference any file, folder, or issue directly in chat." },
              { q: "What is Model Context Protocol (MCP) support?", a: "MCP lets Radius connect to Claude web, Cursor, and any MCP host. Workspace actions (search, edit, validate) run via the same protocol across tools." },
              { q: "How does pricing work?", a: "Flat per-user pricing — $75 Starter, $150 Growth, Enterprise custom. No seat tiers or hidden add-ons. Annual saves 20%." },
              { q: "What integrations do you support?", a: "GitHub, GitLab, Slack, Jira, Notion, Linear, Google Workspace, Okta, Vercel and more. Context flows securely between them." },
              { q: "Do you offer a free trial?", a: "Yes — start a free trial on Starter or pilot Growth with your team. No credit card required to try." },
            ].map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="flex w-full items-center justify-between py-5 text-left gap-4">
                  <span className="text-sm sm:text-base font-medium text-[#0f0e0d]">{f.q}</span>
                  <span className={`shrink-0 transition-transform ${faqOpen === i ? "rotate-180" : ""}`}>⌄</span>
                </button>
                <div className={`grid transition-all ${faqOpen === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="text-sm leading-relaxed text-[#524f49]">{f.a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e5e5e3] bg-white">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 sm:py-16 md:py-20">
            <div className="flex flex-col gap-6 md:col-span-4">
              <a href="/" className="flex items-center gap-2"><img src="/logo.svg" alt="Radius logo" className="h-6 w-auto" /><span className="text-lg font-medium tracking-tight text-[#0f0e0d]">Radius</span></a>
              <p className="max-w-sm text-sm leading-relaxed text-[#524f49]">The next-generation AI assistant and collaborative workspace for your team.</p>
              <div className="flex gap-1">
                <a href="https://twitter.com/radius_ai" target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-md text-[#524f49] hover:bg-[#f2f1f0] hover:text-[#0f0e0d]">𝕏</a>
                <a href="https://linkedin.com/company/radius-ai" target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-md text-[#524f49] hover:bg-[#f2f1f0] hover:text-[#0f0e0d]">in</a>
                <a href="https://github.com/radius-ai" target="_blank" rel="noreferrer" className="grid h-9 w-9 place-items-center rounded-md text-[#524f49] hover:bg-[#f2f1f0] hover:text-[#0f0e0d]">⌁</a>
              </div>
              <a href="/status" className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e3] bg-white px-2.5 py-1 text-xs font-medium text-[#524f49] w-fit"><span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" /></span>All systems normal</a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:col-span-8">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#0f0e0d]">Product</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#524f49]">
                  <li><a href="#" className="hover:text-[#0f0e0d]">Workspace</a></li><li><a href="#why-radius" className="hover:text-[#0f0e0d]">Why Radius</a></li><li><a href="#people-agents" className="hover:text-[#0f0e0d]">Agentic workflows</a></li><li><a href="#performance" className="hover:text-[#0f0e0d]">Context synthesis</a></li><li><a href="#security" className="hover:text-[#0f0e0d]">Security</a></li><li><a href="#pricing" className="hover:text-[#0f0e0d]">Pricing</a></li><li><a href="#" className="hover:text-[#0f0e0d] inline-flex items-center gap-2">Changelog <span className="rounded-full bg-[#f2f1f0] px-1.5 py-0.5 text-[10px] font-medium text-[#0f0e0d]">New</span></a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#0f0e0d]">Integrations</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#524f49]">
                  <li><a href="#" className="hover:text-[#0f0e0d]">Slack</a></li><li><a href="#" className="hover:text-[#0f0e0d]">GitHub</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Notion</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Linear</a></li><li><a href="#" className="hover:text-[#0f0e0d]">All integrations</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#0f0e0d]">Legal &amp; Trust</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#524f49]">
                  <li><a href="#" className="hover:text-[#0f0e0d]">Security Overview</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Acceptable Use</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Subprocessors</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Privacy Policy</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Terms of Service</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#0f0e0d]">Company</h3>
                <ul className="mt-4 space-y-3 text-sm text-[#524f49]">
                  <li><a href="#" className="hover:text-[#0f0e0d]">About</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Contact</a></li><li><a href="#" className="hover:text-[#0f0e0d]">Blog</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#e5e5e3] py-6 sm:py-8">
            <p className="text-xs sm:text-sm text-[#6e6a65]">© 2026 Radius. All rights reserved.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#524f49]">
              <a href="#" className="hover:text-[#0f0e0d]">Privacy Policy</a><a href="#" className="hover:text-[#0f0e0d]">Terms of Service</a><a href="#" className="hover:text-[#0f0e0d]">DPA</a><a href="#" className="hover:text-[#0f0e0d]">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
