import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  CheckIcon,
  CubeIcon,
  EyeIcon,
  FingerPrintIcon,
  LockClosedIcon,
  PhotoIcon,
  QrCodeIcon,
  SparklesIcon,
  ServerStackIcon,
  Squares2X2Icon,
  UsersIcon,
  WrenchScrewdriverIcon,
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
/*   {
    icon: CubeIcon,
    title: "Keep track of items and places",
    description:
      "Keep the articles you care about together in one inventory, from everyday supplies to equipment and collections.",
    className: "bg-amber-50 text-amber-700",
  }, */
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

      <section className="border-b border-slate-100 bg-white py-14 sm:py-16" aria-labelledby="highlights-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">What sets it apart</p><h2 id="highlights-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Inventory that fits your setup</h2></div>
            <a href="https://openinvento.github.io/docs/docs/alternatives-comparison" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900">See the alternatives comparison <ArrowRightIcon className="h-4 w-4" /></a>
          </div>
          <div className="mt-7 grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:grid-cols-2 lg:grid-cols-4 lg:gap-px">
            {[
              { icon: ServerStackIcon, title: "Self-hosted control", copy: "Run OpenInvento on infrastructure you manage and keep inventory data under your control." },
              { icon: SparklesIcon, title: "Simple to use, capable underneath", copy: "A clean, minimalist interface keeps everyday inventory tasks straightforward while the feature set supports more demanding workflows." },
              { icon: Squares2X2Icon, title: "Flexible item records", copy: "Organize with areas, categories, and custom fields that fit your stock, equipment, and workflows." },
              { icon: QrCodeIcon, title: "QR codes and barcodes", copy: "Identify physical items quickly and open the matching inventory record by scanning." },
              { icon: UsersIcon, title: "Loans and shared access", copy: "Track items that are borrowed and let multiple users work with shared inventories." },
              { icon: PhotoIcon, title: "Public item pages", copy: "Share selected item information through a public page, accessible from its QR code." },
              { icon: PhotoIcon, title: "Label printing", copy: "Print item labels with QR codes or barcodes to make physical inventory easier to scan." },
              { icon: EyeIcon, title: "Smart item imports", copy: "Speed up item entry with AI and vision language model assistance, or use barcode lookup providers to fill in product details." },
            ].map(({ icon: Icon, title, copy }) => <article key={title} className="flex gap-4 bg-white p-5 sm:p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><Icon className="h-5 w-5" /></span><div><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{copy}</p></div></article>)}
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500">Item images and attachments are supported too. See feature details and limitations in the <a href="https://openinvento.github.io/docs/docs/alternatives-comparison" target="_blank" rel="noreferrer" className="underline decoration-slate-300 underline-offset-2 hover:text-indigo-700">documentation</a>.</p>
        </div>
      </section>

      <section id="screenshots" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">A look around</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">See how OpenInvento looks</h2>
            <p className="mt-4 text-lg leading-7 text-slate-600">Browse real screens from the app, from the inventory overview to individual areas and item details.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {screenshots.map((shot, index) => <figure key={shot.src} className="screenshot-card overflow-hidden rounded-[1.35rem] border border-slate-200/80 bg-white shadow-sm transition-colors duration-300 hover:border-slate-300">
              <div className="flex min-h-[210px] items-center justify-center overflow-hidden bg-slate-50 p-3 sm:min-h-[260px] sm:p-5"><img src={shot.src} alt={shot.alt} loading="lazy" className="block max-h-[340px] w-full rounded-md border border-slate-200/80 object-contain object-top shadow-sm" /></div>
              <figcaption className="border-t border-slate-100 px-5 py-4"><h3 className="font-semibold text-slate-900">{shot.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{shot.description}</p></figcaption>
            </figure>)}
          </div>
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div><h3 className="text-lg font-semibold text-slate-900">Designed for smaller screens too</h3><p className="mt-1 text-sm text-slate-600">Check inventory and browse areas from your phone.</p></div>
            <div className="flex justify-center gap-5 sm:gap-7">
              {[{src:`${screenshotBase}/start_mobile_screen.png`,alt:"OpenInvento inventory dashboard on a mobile screen",label:"Inventory overview"},{src:`${screenshotBase}/areas_mobile_screen.png`,alt:"OpenInvento storage areas list on a mobile screen",label:"Areas"}].map((shot) => <figure key={shot.src} className="w-[min(42vw,220px)]">
                <div className="overflow-hidden rounded-[1.8rem] border-[5px] border-slate-800 bg-slate-800 p-1 shadow-lg"><img src={shot.src} alt={shot.alt} loading="lazy" className="block w-full rounded-[1.25rem]" /></div>
                <figcaption className="mt-3 text-center text-xs font-medium text-slate-500">{shot.label}</figcaption>
              </figure>)}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-indigo-50/60 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
          {[{n:"01",title:"Create areas",body:"Start with rooms, shelves, storerooms, work areas, or any places that make sense to you."},{n:"02",title:"Add your items",body:"Record supplies, tools, equipment, and other items along with useful details and images."},{n:"03",title:"Find and share",body:"Browse, scan codes, or share an inventory with people in your household or team."}].map((step)=><article key={step.n} className="step-card"><span className="text-sm font-bold tracking-widest text-indigo-500">{step.n}</span><h2 className="mt-4 text-xl font-bold text-slate-900">{step.title}</h2><p className="mt-2 leading-7 text-slate-600">{step.body}</p></article>)}
        </div>
      </section>

      <section id="setup" className="scroll-mt-24 bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-indigo-600">Getting started</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Run OpenInvento on your own server</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">OpenInvento runs in Docker. The setup guide walks through installation, configuration, and the first login, whether you are setting it up for a household or a small business.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[{n:"01",title:"Prepare the setup",body:"Use the provided Docker Compose configuration and review the environment settings for your server."},{n:"02",title:"Configure your instance",body:"Set the data location, public URL, and secure initial administrator credentials before starting."},{n:"03",title:"Start using your inventory",body:"Start the containers, sign in, and create areas and records that match the way you organize things."}].map((step)=><article key={step.n} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="text-sm font-bold tracking-widest text-indigo-500">{step.n}</span><h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3><p className="mt-2 leading-7 text-slate-600">{step.body}</p></article>)}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-indigo-100 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div><h3 className="text-lg font-bold text-slate-900">Follow the installation guide</h3><p className="mt-1 text-slate-600">See the complete Docker installation and configuration instructions in the documentation.</p></div>
            <a href="https://openinvento.github.io/docs/docs/setup-installation/docker" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-indigo-700 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-800">Open Docker setup guide <ArrowRightIcon className="h-4 w-4" /></a>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a className="font-medium text-indigo-700 hover:underline" href={`${repositoryUrl}/blob/main/docker-compose.yml`} target="_blank" rel="noreferrer">View Docker Compose file</a>
            <a className="font-medium text-indigo-700 hover:underline" href={`${repositoryUrl}/blob/main/.env.example`} target="_blank" rel="noreferrer">View example environment settings</a>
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
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>How do I get started?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Follow the Docker installation guide to configure and start your instance.</p></details>
            <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold"><span>Is there a documentation available?</span><span className="text-xl text-indigo-600 transition group-open:rotate-45">+</span></summary><p className="mt-3 pr-8 text-sm leading-6 text-slate-600">Yes, you can find the documentation at <a href="https://openinvento.github.io/docs/docs/setup-installation/docker" className="text-indigo-600 hover:underline">https://openinvento.github.io/docs/docs/intro</a>.</p></details>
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
