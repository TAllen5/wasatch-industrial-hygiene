import Link from "next/link";
import { services, servicePath } from "../../lib/services";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/services",
  "Industrial Hygiene & Safety Services in Utah | Wasatch",
  "Compare workplace air sampling, noise surveys, ventilation reviews, OSHA audits, safety training and medical surveillance coordination for Utah employers.",
);

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-slate-950 py-20 text-white">
        <div className="shell">
          <p className="eyebrow text-sky-300">Utah and the Western U.S.</p>
          <h1 className="page-title mt-5 max-w-4xl text-balance">Industrial hygiene and safety services</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            We work with employers in Salt Lake City, Tooele and across Utah. Choose a service to see what a site visit or program review can cover and what to share for an estimate.
          </p>
        </div>
      </section>
      <section aria-label="Consulting services" className="shell grid gap-6 py-16 md:grid-cols-2 lg:py-20">
        {services.map((service) => (
          <Link
            key={service.slug}
            href={servicePath(service)}
            className="card group flex flex-col p-7 transition-colors hover:border-sky-700 focus-visible:outline-2 focus-visible:outline-sky-700 md:p-9"
          >
            <h2 className="text-2xl font-extrabold text-slate-950 group-hover:text-sky-800 md:text-3xl">{service.name}</h2>
            <p className="mt-4 grow leading-7 text-slate-600">{service.summary}</p>
            <span aria-hidden="true" className="mt-6 font-extrabold text-sky-800">See project details →</span>
          </Link>
        ))}
      </section>
      <section className="bg-slate-100 py-16">
        <div className="shell flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow text-sky-800">Planning a project?</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950">Tell us what has changed at your site.</h2>
            <p className="mt-4 leading-7 text-slate-600">
              You can also review our <Link className="font-bold text-sky-800 underline" href="/experience">project examples</Link> or
              {" "}<Link className="font-bold text-sky-800 underline" href="/capability">capability statement</Link>.
            </p>
          </div>
          <Link href="/contact" className="button button-primary">Discuss your project</Link>
        </div>
      </section>
    </main>
  );
}
