
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  approach: string;
  technologies: string[];
  status: string;
};

const projectDetails: Record<string, Project> = {
  farmraise: {
    number: "01",
    title: "FarmRaise",
    category: "AGTECH · FULL-STACK DEVELOPMENT",
    description:
      "A digital platform designed to connect smallholder farmers and women-led agricultural cooperatives with funding opportunities and potential buyers.",
    problem:
      "Smallholder farmers and agricultural cooperatives often face difficulties accessing funding and reaching larger markets for their produce.",
    approach:
      "FarmRaise brings crowdfunding and a B2B agricultural marketplace together in one platform, helping cooperatives present projects to potential investors and connect with buyers.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    status: "In development",
  },

  "invoice-tracker": {
    number: "02",
    title: "Ledgerleaf",
    category: "SAAS · WEB APPLICATION",
    description:
      "A simple invoice management application designed to help freelancers organise clients, create invoices, monitor payments and manage their business finances.",
    problem:
      "Freelancers often struggle to organise client information, keep track of outstanding invoices and monitor payments across different customers.",
    approach:
      "Ledgerleaf provides a central workspace for managing clients, creating detailed invoices, tracking payment statuses and generating downloadable PDF invoices.",
    technologies: ["React", "TypeScript", "Supabase"],
    status: "Working MVP",
  },

  hellotaxi: {
    number: "03",
    title: "HelloTaxi",
    category: "FOOD DELIVERY · PRODUCT DESIGN",
    description:
      "HelloTaxi is a food delivery platform in development, designed to make ordering food and coordinating deliveries easier for customers, riders and dispatchers. Ride booking is planned as a future feature.",
    problem:
      "The delivery process required frequent communication between dispatchers and riders. Dispatchers needed to coordinate which rider received each food order, communicate destinations and follow up to ensure riders were heading in the right direction.",
    approach:
      "HelloTaxi aims to improve delivery coordination through a centralised platform where dispatchers retain control over rider assignments and can monitor delivery progress. Riders receive their assigned orders and delivery information, while dispatchers maintain visibility over the process.",
    technologies: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
    status: "In development",
  },
};

const ledgerleafScreens = [
  {
    title: "Dashboard",
    description:
      "The main workspace gives freelancers an overview of their invoice activity and financial summaries.",
    image: "/images/ledgerLeaf/dashboard.png",
    alt: "Ledgerleaf dashboard interface",
  },
  {
    title: "Client management",
    description:
      "A dedicated space for organising client information and keeping customer records together.",
    image: "/images/ledgerLeaf/clients.png",
    alt: "Ledgerleaf client management page",
  },
  {
    title: "Invoice management",
    description:
      "The invoice workspace provides a central place to create and manage client invoices.",
    image: "/images/ledgerLeaf/invoice.png",
    alt: "Ledgerleaf invoice management page",
  },
];
const invoiceFeatures = [
  {
    number: "01",
    title: "Client management",
    description:
      "Store and organise client names, company details, email addresses and phone numbers.",
  },
  {
    number: "02",
    title: "Invoice creation",
    description:
      "Create detailed invoices with line items, quantities, unit prices, tax rates and due dates.",
  },
  {
    number: "03",
    title: "Payment tracking",
    description:
      "Monitor invoices through pending, paid and overdue payment statuses.",
  },
  {
    number: "04",
    title: "PDF generation",
    description:
      "Generate downloadable PDF invoices that can be shared with clients.",
  },
  {
    number: "05",
    title: "Dashboard summaries",
    description:
      "View invoice totals and outstanding payments from a central dashboard.",
  },
  {
    number: "06",
    title: "Account recovery",
    description:
      "Recover access to an account through the password recovery functionality.",
  },
];

const invoiceWorkflow = [
  {
    number: "01",
    title: "Add clients",
    description:
      "Save client details and organise customer records in one place.",
  },
  {
    number: "02",
    title: "Create invoices",
    description:
      "Add services, quantities, pricing, tax rates and payment deadlines.",
  },
  {
    number: "03",
    title: "Track payments",
    description:
      "Monitor invoice statuses and generate PDF documents for clients.",
  },
];

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectDetails[slug];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="container flex items-center justify-between py-7">
        <Link href="/" className="display-font text-2xl font-bold">
          MYB<span className="text-[var(--accent)]">.</span>
        </Link>

        <Link
          href="/#work"
          className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          ← Back to projects
        </Link>
      </nav>

      {/* Project introduction */}
      <section className="container section-padding">
        <p className="eyebrow mb-6">
          PROJECT {project.number} / {project.category}
        </p>

        <h1 className="display-font text-6xl sm:text-8xl">
          {project.title}
          <span className="text-[var(--accent)]">.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-10 inline-block border border-[var(--accent)]/40 px-4 py-2 text-xs text-[var(--accent)]">
          {project.status}
        </div>

        {/* FarmRaise visual preview */}
        {slug === "farmraise" && (
          <div className="mt-16 overflow-hidden border border-white/10 bg-[#111820]">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-sm font-semibold text-[#E9E2D5]">
                  FarmRaise
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Agricultural investment platform
                </p>
              </div>

              <span className="border border-[#B77945]/40 px-3 py-1 text-xs text-[#D5A36D]">
                PRODUCT PREVIEW
              </span>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-[190px_1fr]">
              <aside className="hidden border-r border-white/10 pr-5 md:block">
                <p className="mb-6 text-xs uppercase tracking-widest text-gray-500">
                  Workspace
                </p>

                {[
                  "Overview",
                  "Campaigns",
                  "Investments",
                  "Marketplace",
                  "Reports",
                ].map((item, i) => (
                  <div
                    key={item}
                    className={`mb-2 px-3 py-3 text-sm ${
                      i === 0
                        ? "bg-[#B77945]/15 text-[#D5A36D]"
                        : "text-gray-400"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </aside>

              <div>
                <div className="mb-6">
                  <p className="text-xs text-gray-400">
                    COOPERATIVE DASHBOARD
                  </p>

                  <h3 className="mt-2 text-2xl text-[#E9E2D5]">
                    Welcome to FarmRaise
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    A central place to manage agricultural funding opportunities.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                  {[
                    ["Active campaigns", "Campaign management"],
                    ["Investment activity", "Funding records"],
                    ["Marketplace", "Product listings"],
                  ].map(([title, subtitle]) => (
                    <div
                      key={title}
                      className="border border-white/10 bg-white/[0.03] p-4"
                    >
                      <p className="text-sm text-[#E9E2D5]">{title}</p>
                      <p className="mt-2 text-xs text-gray-500">
                        {subtitle}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border border-white/10 p-5">
                  <p className="text-sm text-[#E9E2D5]">Platform activity</p>

                  <div className="mt-5 flex h-24 items-end gap-3">
                    {[35, 55, 42, 75, 60, 90, 68, 100, 78, 88].map(
                      (height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-[#B77945]/70"
                          style={{ height: `${height}%` }}
                        />
                      )
                    )}
                  </div>

                  <p className="mt-3 text-xs text-gray-500">
                    Illustrative visualization. Not live financial data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Real Ledgerleaf screenshots */}
        {slug === "invoice-tracker" && (
          <section className="mt-20">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-4">PRODUCT SCREENSHOTS</p>
                <h2 className="display-font text-3xl sm:text-4xl">
                  A closer look at Ledgerleaf.
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
                A look at the current application interface and its core
                workspaces.
              </p>
            </div>

            <div className="space-y-14">
              {ledgerleafScreens.map((screen, index) => (
                <div key={screen.title}>
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-sm text-[var(--accent)]">
                      0{index + 1}
                    </span>
                    <h3 className="display-font text-2xl">
                      {screen.title}
                    </h3>
                  </div>

                  <div className="overflow-hidden border border-white/10 bg-[var(--surface)]">
                    <Image
                      src={screen.image}
                      alt={screen.alt}
                      width={1778}
                      height={900}
                      className="h-auto w-full"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                    {screen.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 border-l-2 border-[var(--accent)]/50 pl-4 text-xs leading-6 text-[var(--muted)]">
              These screenshots show the current local interface. Database
              connection and populated demo records are not shown.
            </p>
          </section>
        )}
      </section>

      {/* Problem and solution */}
      <section className="border-y border-white/10 bg-[var(--surface)] py-16">
        <div className="container grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-5">THE CHALLENGE</p>
            <h2 className="display-font mb-5 text-3xl">
              The problem
            </h2>
            <p className="text-sm leading-8 text-[var(--muted)]">
              {project.problem}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">THE APPROACH</p>
            <h2 className="display-font mb-5 text-3xl">
              The solution
            </h2>
            <p className="text-sm leading-8 text-[var(--muted)]">
              {project.approach}
            </p>
          </div>
        </div>
      </section>

      {/* FarmRaise platform features */}
      {slug === "farmraise" && (
        <>
          <section className="container section-padding">
            <p className="eyebrow mb-5">THE PLATFORM</p>

            <h2 className="display-font mb-5 text-4xl">
              One platform. Multiple opportunities.
            </h2>

            <p className="mb-12 max-w-2xl text-sm leading-8 text-[var(--muted)]">
              FarmRaise is designed around the needs of agricultural
              cooperatives, investors and bulk buyers.
            </p>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                {
                  number: "01",
                  title: "Cooperative funding",
                  description:
                    "Cooperatives can create funding campaigns and share supporting documents.",
                },
                {
                  number: "02",
                  title: "Investor participation",
                  description:
                    "Investors can discover agricultural opportunities and track their records.",
                },
                {
                  number: "03",
                  title: "Agricultural marketplace",
                  description:
                    "Cooperatives can showcase produce and connect with bulk buyers.",
                },
                {
                  number: "04",
                  title: "Progress and accountability",
                  description:
                    "Campaign milestones and supporting evidence are intended to improve transparency.",
                },
              ].map((feature) => (
                <div
                  key={feature.number}
                  className="border border-white/10 bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]/40"
                >
                  <p className="mb-8 text-sm text-[var(--accent)]">
                    {feature.number}
                  </p>

                  <h3 className="display-font mb-4 text-2xl">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-8 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-y border-white/10 bg-[var(--surface)]">
            <div className="container section-padding">
              <p className="eyebrow mb-5">HOW IT WORKS</p>

              <h2 className="display-font mb-12 text-4xl">
                Connecting the agricultural value chain.
              </h2>

              <div className="grid gap-8 md:grid-cols-3">
                {[
                  ["01", "Create", "Cooperatives present their projects and products."],
                  ["02", "Connect", "Investors discover campaigns and buyers find suppliers."],
                  ["03", "Track", "Project progress and funding milestones can be monitored."],
                ].map(([number, title, description]) => (
                  <div key={number}>
                    <p className="mb-5 text-sm text-[var(--accent)]">
                      {number}
                    </p>

                    <h3 className="display-font mb-3 text-2xl">
                      {title}
                    </h3>

                    <p className="text-sm leading-8 text-[var(--muted)]">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Ledgerleaf features */}
      {slug === "invoice-tracker" && (
        <>
          <section className="container section-padding">
            <p className="eyebrow mb-5">CORE FEATURES</p>

            <h2 className="display-font mb-5 text-4xl">
              Less admin. More time for work.
            </h2>

            <p className="mb-12 max-w-2xl text-sm leading-8 text-[var(--muted)]">
              Ledgerleaf brings essential freelance business management
              tools into one workspace, making it easier to manage clients,
              organise invoices and monitor payments.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              {invoiceFeatures.map((feature) => (
                <div
                  key={feature.number}
                  className="border border-white/10 bg-[var(--surface)] p-7 transition-colors hover:border-[var(--accent)]/40"
                >
                  <p className="mb-7 text-sm text-[var(--accent)]">
                    {feature.number}
                  </p>

                  <h3 className="display-font mb-3 text-2xl">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-8 text-[var(--muted)]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-y border-white/10 bg-[var(--surface)]">
            <div className="container section-padding">
              <p className="eyebrow mb-5">HOW IT WORKS</p>

              <h2 className="display-font mb-12 text-4xl">
                From client to payment.
              </h2>

              <div className="grid gap-8 md:grid-cols-3">
                {invoiceWorkflow.map((step) => (
                  <div key={step.number}>
                    <p className="mb-5 text-sm text-[var(--accent)]">
                      {step.number}
                    </p>

                    <h3 className="display-font mb-3 text-2xl">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-8 text-[var(--muted)]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Technologies */}
      <section className="container section-padding">
        <p className="eyebrow mb-5">TOOLS & TECHNOLOGIES</p>

        <h2 className="display-font mb-8 text-4xl">
          Built with purpose.
        </h2>

        <div className="flex flex-wrap gap-3">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-white/10 px-5 py-3 text-sm text-[var(--muted)]"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="container flex justify-between text-xs text-[var(--muted)]">
          <p>© 2026 Mohamed Y. Bangura</p>

          <Link href="/" className="hover:text-[var(--accent)]">
            Back home ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
