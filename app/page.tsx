import Image from "next/image";
import Link from "next/link";
import StructuredData from "../components/StructuredData";
import { organization, pageMetadata, siteName, siteUrl } from "../lib/site";
import { services, servicePath } from "../lib/services";

export const metadata = pageMetadata(
  "/",
  "Wasatch Industrial Hygiene & Safety | Utah Consultants",
  "Based in Utah, Wasatch helps Salt Lake City and Western U.S. employers with air sampling, noise surveys, OSHA consulting and occupational health programs.",
);

const groups = [
  {
    title: "Industrial hygiene",
    copy: "A Certified Industrial Hygienist helps you decide what to measure and how to use the results to reduce exposure.",
    slugs: ["air-sampling", "noise-monitoring", "ventilation-assessments"],
  },
  {
    title: "Safety and training",
    copy: "Work with a Certified Safety Professional to review job hazards, improve written procedures and train your team.",
    slugs: ["osha-safety-consulting", "safety-training"],
  },
  {
    title: "Occupational health",
    copy: "Our registered nurse helps coordinate hearing conservation, respirator medical evaluations and exposure-based surveillance with your provider.",
    slugs: ["medical-surveillance"],
  },
];

const industries = ["Aerospace & Defense", "Advanced Manufacturing", "Construction", "Energy & Utilities", "Laboratories", "Healthcare", "Government", "General Industry"];

export default function Home() {
  return (
    <main>
      <StructuredData graph={[
        {
          ...organization,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Consulting services",
            itemListElement: services.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                "@id": siteUrl(servicePath(service) + "#service"),
                name: service.name,
                url: siteUrl(servicePath(service)),
              },
            })),
          },
        },
        {
          "@type": "WebSite",
          "@id": siteUrl("/#website"),
          name: siteName,
          url: siteUrl("/"),
          publisher: { "@id": organization["@id"] },
        },
      ]} />
      <section className="relative isolate min-h-[720px] overflow-hidden bg-slate-950 text-white">
        <Image src="/industrial-hygiene-hero.webp" alt="Industrial hygiene professionals conducting exposure monitoring in a manufacturing facility" fill priority sizes="(max-width: 1200px) 1280px, 100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061723] via-[#061723]/90 to-[#061723]/60 md:to-[#061723]/10" />
        <div className="shell relative flex min-h-[720px] items-center py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-sky-300">Wasatch Industrial Hygiene &amp; Safety</p>
            <h1 className="display mt-6 text-balance">Industrial hygiene and safety consulting in Utah</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200">We help employers in Salt Lake City, Tooele and across the Western U.S. measure workplace exposures, reduce hazards and meet OSHA requirements.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="button button-light">Request a Consultation</Link><Link href="/services" className="button button-outline">Explore Services</Link></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-7 text-sm font-bold text-slate-200"><span>Certified Industrial Hygienist</span><span>Certified Safety Professional</span><span>Western U.S. Coverage</span></div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="eyebrow text-orange-700">Start with a question</p><h2 className="section-title mt-4 text-slate-950">What changed on your production floor?</h2></div>
          <p className="lead">New equipment, a change in materials or an employee concern can prompt an exposure study. Tell us what changed. We’ll help you choose between a <Link href="/services/noise-monitoring" className="font-bold text-sky-800 underline">workplace noise survey</Link>, <Link href="/services/air-sampling" className="font-bold text-sky-800 underline">air sampling</Link> or a focused safety review.</p>
        </div>
      </section>

      <section className="shell py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow text-sky-800">Core services</p><h2 className="section-title mt-3 text-slate-950">How we can help</h2></div><Link href="/services" className="font-extrabold text-sky-800">View all services →</Link></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <article key={group.title} className="card p-8">
              <h3 className="text-2xl font-extrabold text-slate-950">{group.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{group.copy}</p>
              <ul className="mt-6 grid gap-3">
                {services.filter((item) => group.slugs.includes(item.slug)).map((item) => (
                  <li key={item.slug}>
                    <Link href={servicePath(item)} className="text-sm font-extrabold text-sky-800 hover:underline">
                      {item.name} <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-24 text-white">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative min-h-[470px] overflow-hidden rounded-2xl"><Image src="/lake-powell-western-service.webp" alt="Lake Powell and sandstone canyons representing Wasatch's western service region" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
          <div><p className="eyebrow text-sky-300">Built in the West</p><h2 className="section-title mt-4">Based in Utah, serving the Western United States.</h2><p className="mt-6 text-lg leading-8 text-slate-300">We visit facilities along the Wasatch Front and in the Tooele Valley. For projects elsewhere in Utah or across several states, we can plan travel and sampling around your production schedule.</p><div className="mt-9 grid grid-cols-2 gap-4">{["On-site assessments", "Multi-site support", "Project-based consulting", "Ongoing program guidance"].map(x=><div key={x} className="border-l-2 border-orange-500 pl-4 font-bold">{x}</div>)}</div></div>
        </div>
      </section>

      <section className="shell py-24"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow text-sky-800">Industries served</p><h2 className="section-title mt-4 text-slate-950">Workplaces we serve</h2></div><div className="grid gap-px overflow-hidden rounded-2xl bg-slate-200 sm:grid-cols-2">{industries.map(x=><div key={x} className="bg-white p-6 text-lg font-extrabold text-slate-800">{x}</div>)}</div></div></section>

      <section className="bg-[#c96d36] py-20 text-white"><div className="shell flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"><div><p className="eyebrow text-orange-100">Ready when you are</p><h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Tell us about your project.</h2></div><div className="flex flex-wrap gap-3"><Link href="/contact" className="button button-light">Request a Consultation</Link><a href="tel:+14358304444" className="button button-outline">Call (435) 830-4444</a></div></div></section>
    </main>
  );
}
