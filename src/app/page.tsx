import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  CheckIcon,
  CubeIcon,
  LockClosedIcon,
  PhotoIcon,
  QrCodeIcon,
  ServerStackIcon,
  Squares2X2Icon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

const repositoryUrl = "https://github.com/openinvento/openinvento";
const screenshotBase = "https://raw.githubusercontent.com/openinvento/openinvento/main/assets/screenshots";
const screenshots = [
  { src: `${screenshotBase}/start_screen.png`, alt: "OpenInvento inventory dashboard with a summary of tracked items", title: "A clear overview", description: "See your inventory at a glance and find your way to the places and items you manage." },
  { src: `${screenshotBase}/areas_screen.png`, alt: "OpenInvento areas overview for organizing storage locations", title: "Organize by place", description: "Group items into areas so you can keep track of where things belong." },
  { src: `${screenshotBase}/areadetail_screen.png`, alt: "OpenInvento area details showing items in a storage location", title: "Know what is where", description: "Open an area to browse its contents and keep related things together." },
  { src: `${screenshotBase}/article_screen.png`, alt: "OpenInvento item details with inventory information", title: "Keep useful item details", description: "Record the information you need to identify and manage individual items." },
];

const features = [
  {
    icon: LockClosedIcon,
    title: "Your data stays yours",
    description:
      "Run OpenInvento on your own server. Your inventory and account data stay under your control, with no hosted service in the middle.",
    className: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Squares2X2Icon,
    title: "Make it fit your workflow",
    description:
      "Flexible inventory management gives you room to organize things in a way that works for your home, workshop, or team.",
    className: "bg-violet-50 text-violet-700",
  },
  {
    icon: CubeIcon,
    title: "Keep track of items and places",
    description:
      "Keep the articles you care about together in one inventory, from everyday supplies to equipment and collections.",
    className: "bg-amber-50 text-amber-700",
  },
  {
    icon: QrCodeIcon,
    title: "Scan and find things faster",
    description:
      "QR code and barcode support makes it easy to identify items and connect the physical world to your inventory.",
    className: "bg-sky-50 text-sky-700",
  },
  {
    icon: ServerStackIcon,
    title: "Self-host without the hassle",
    description:
      "Get started with a small Docker Compose setup and keep your installation on infrastructure you choose.",
    className: "bg-rose-50 text-rose-700",
  },
  {
    icon: UsersIcon,
    title: "Share inventories with people",
    description:
      "Multi-user support and shared inventories help households and teams stay on the same page.",
    className: "bg-indigo-50 text-indigo-700",
  },
  {
    icon: PhotoIcon,
    title: "Add images and attachments",
    description: "Keep helpful photos and files alongside inventory records, so details are easier to recognize later.",
    className: "bg-cyan-50 text-cyan-700",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="OpenInvento home">
            <img src="icon.png" alt="OpenInvento logo" className="h-10 w-auto rounded-lg" />
            <span className="text-lg font-bold tracking-tight">OpenInvento</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a className="transition" href="#features">Features</a>
            <a className="transition" href="#screenshots">Screenshots</a>
            <a className="transition" href="#setup">Get started</a>
            <a className="transition" href="#faq">FAQ</a>
            <a className="transition" href="https://openinvento.github.io/docs/docs/intro">Documentation</a>
          </nav>
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:px-5"
          >
            <span>View on GitHub</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section id="home" className="relative isolate">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:pt-28">
          <div className="hero-copy max-w-2xl">
            <h1 className="text-5xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-6xl lg:text-[4.25rem]">
              OpenInvento
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              OpenInvento is a self-hosted inventory manager for homes, workshops, and small and medium-sized businesses. Organize stock, supplies, tools, and equipment by area, record useful details, scan QR codes and barcodes, and share inventories with your team.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#screenshots" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl">
                See the app <ArrowRightIcon className="h-5 w-5" />
              </a>
              <a href="https://openinvento.github.io/docs/docs/intro" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                Open documentation
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600" /> Self-hosted</span>
              <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600" /> Docker Compose</span>
              <span className="inline-flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600" /> Multi-user</span>
            </div>
          </div>

          <figure className="hero-preview relative mx-auto w-full max-w-[820px] lg:ml-auto">
            <div aria-hidden="true" className="absolute inset-4 rounded-[2rem] bg-slate-200/60 blur-2xl" />
            <div className="relative rounded-[1.4rem] border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 sm:p-3">
              <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 pb-3"><span className="h-2.5 w-2.5 rounded-full bg-rose-300"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-300"/><span className="ml-3 text-xs text-slate-400">OpenInvento · Inventory</span></div>
              <img src={screenshots[0].src} alt={screenshots[0].alt} fetchPriority="high" className="block w-full rounded-b-xl" />
            </div>
            <figcaption className="relative mt-3 text-center text-xs text-slate-500">OpenInvento inventory overview</figcaption>
          </figure>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">Made for everyday things</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A place for all the details</h2>
            <p className="mt-4 text-lg leading-7 text-slate-600">From household storage to supplies, tools, and equipment at a small or medium-sized business, OpenInvento helps make inventory easier to understand and maintain.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description, className }) => (
              <article key={title} className="feature-card rounded-2xl border border-slate-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${className}`}><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="screenshots" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">A look around</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">See how OpenInvento looks</h2>
            <p className="mt-4 text-lg leading-7 text-slate-600">Browse real screens from the app, from the inventory overview to individual areas and item details.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {screenshots.slice(1).map((shot, index) => <figure key={shot.src} className={`screenshot-card group overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl ${index === 0 ? "sm:col-span-2" : ""}`}>
              <div className="overflow-hidden rounded-xl bg-slate-50"><img src={shot.src} alt={shot.alt} loading="lazy" className="block h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]" /></div>
              <figcaption className="px-4 pb-4 pt-4"><h3 className="font-semibold text-slate-900">{shot.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{shot.description}</p></figcaption>
            </figure>)}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[{src:`${screenshotBase}/start_mobile_screen.png`,alt:"OpenInvento inventory dashboard on a mobile screen",label:"Inventory overview on mobile"},{src:`${screenshotBase}/areas_mobile_screen.png`,alt:"OpenInvento storage areas list on a mobile screen",label:"Browse areas on mobile"}].map((shot) => <figure key={shot.src} className="group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 transition duration-300 hover:shadow-lg"><img src={shot.src} alt={shot.alt} loading="lazy" className="mx-auto max-h-[34rem] rounded-xl object-contain transition duration-500 group-hover:scale-[1.015]"/><figcaption className="pt-3 text-center text-sm font-medium text-slate-600">{shot.label}</figcaption></figure>)}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-indigo-50/60 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
          {[{n:"01",title:"Create areas",body:"Start with rooms, shelves, storerooms, work areas, or any places that make sense to you."},{n:"02",title:"Add your items",body:"Record supplies, tools, equipment, and other items along with useful details and images."},{n:"03",title:"Find and share",body:"Browse, scan codes, or share an inventory with people in your household or team."}].map((step)=><article key={step.n} className="step-card"><span className="text-sm font-bold tracking-widest text-indigo-500">{step.n}</span><h2 className="mt-4 text-xl font-bold text-slate-900">{step.title}</h2><p className="mt-2 leading-7 text-slate-600">{step.body}</p></article>)}
        </div>
      </section>

      <section id="setup" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Your server, your setup</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Up and running with Docker Compose</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">No repository checkout is needed. Download the project’s Docker Compose file, add your environment settings beside it, then start the service.</p>
            <a href={`${repositoryUrl}/blob/main/docker-compose.yml`} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 font-semibold text-indigo-700 hover:text-indigo-900">
              Get docker-compose.yml <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          {/* Terminal style */}
          <div className="overflow-hidden rounded-2xl bg-slate-950 shadow-2xl shadow-indigo-950/15">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div>
              <span className="text-xs text-slate-400">terminal</span>
              <ArrowDownTrayIcon className="h-4 w-4 text-slate-500" />
            </div>
            <div className="space-y-4 p-6 font-mono text-xs leading-6 sm:p-8 sm:text-sm">
              <p className="text-slate-500"># 1. Download docker-compose.yml from the project</p>
              <p className="text-slate-500"># 2. Configure env variables</p>
              <p className="pt-2 text-slate-500"># 3. Start OpenInvento</p>
              <p><span className="text-slate-400">$ </span><span className="text-sky-200">docker compose up -d</span></p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-sans text-xs font-medium"><a className="text-indigo-300 hover:text-white" href="https://raw.githubusercontent.com/openinvento/openinvento/main/docker-compose.yml" target="_blank" rel="noreferrer">Download Compose file ↗</a><a className="text-indigo-300 hover:text-white" href="https://raw.githubusercontent.com/openinvento/openinvento/main/.env.example" target="_blank" rel="noreferrer">View .env example ↗</a></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-indigo-900/20 bg-blue-800 py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">Self-hosted setup</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Interested in trying OpenInvento?</h2><p className="mt-3 text-indigo-100/80">Read the setup guide and see what you need to run it on your own server.</p></div>
          <a href="https://openinvento.github.io/docs/docs/intro" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-indigo-950 transition hover:-translate-y-0.5 hover:bg-indigo-100">Read the documentation <ArrowRightIcon className="h-5 w-5" /></a>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">FAQ</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">A few things you might be wondering</h2></div>
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>Where does my inventory data live?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">OpenInvento is self-hosted, so you run it on infrastructure you control. Its Docker setup stores application data in the configured data directory.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>Can I share an inventory with other people?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Yes. OpenInvento supports multiple users and shared inventories, so you can keep a household or team in sync.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>What kinds of things can I track?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Use it for the articles that matter to you: supplies, tools, equipment, collections, and more. QR codes and barcodes help identify items.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>How do I get started?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Follow the Docker Compose instructions in the repository. Configure the environment values, including your initial admin credentials, before starting the containers. Take a look at the documentation for more information.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>Is there a documentation available?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Yes, you can find the documentation at <a href="https://openinvento.github.io/docs/docs/intro" className="text-indigo-600 hover:underline">https://openinvento.github.io/docs/docs/intro</a>.</p></details>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between">
          <a href="#home" className="flex items-center gap-2 font-bold text-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <img src="icon.png" alt="OpenInvento logo" className="h-8 w-auto rounded-lg" />
            </span>OpenInvento
          </a>

          <p>© {new Date().getFullYear()} {"OpenInvento"}. This project is a private, non-commercial hobby project. </p>

          <div className="flex items-center gap-5">
            <a className="hover:text-indigo-700" href="https://openinvento.github.io/docs/docs/intro" target="_blank" rel="noreferrer">Documentation</a>
            <a className="hover:text-indigo-700" href={repositoryUrl} target="_blank" rel="noreferrer">GitHub</a>
            <Link href="/privacy" className="">Privacy Policy</Link>
            </div>
        </div>
      </footer>
    </main>
  );
}
