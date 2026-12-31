import Link from "next/link";
import { notFound } from "next/navigation";
import StructuredData from "../../../components/StructuredData";
import { services, servicePath } from "../../../lib/services";
import { organization, pageMetadata, serviceArea, siteUrl } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const service = services.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  return pageMetadata(servicePath(service), service.title, service.description);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const related = services.filter(({ slug }) => service.related.includes(slug));
  const path = servicePath(service);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path },
  ];
  return (
    <main>
      <StructuredData graph={[
        organization,
        {
          "@type": "Service",
          "@id": siteUrl(path + "#service"),
          name: service.name,
          description: service.summary,
          url: siteUrl(path),
          provider: { "@id": organization["@id"] },
          areaServed: serviceArea,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, index) => ({
            "@type": "ListItem", position: index + 1, name: crumb.name, item: siteUrl(crumb.path),
          })),
        },
      ]} />
      <section className="bg-slate-950 py-12 text-white md:py-16">
        <div className="shell">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm font-semibold text-sky-300">
              {crumbs.map((crumb) => (
                <li key={crumb.path}>
                  {crumb.path === path ? (
                    <span aria-current="page" className="text-slate-300">{crumb.name}</span>
                  ) : (
                    <><Link className="hover:underline" href={crumb.path}>{crumb.name}</Link>
                    <span aria-hidden="true" className="ml-2 text-slate-400">/</span></>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="page-title mt-7 max-w-5xl text-balance">{service.name} in Utah</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{service.introduction}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="button button-light">Request a quote</Link>
            <a className="button button-outline" href="tel:+14358304444">Call (435) 830-4444</a>
          </div>
        </div>
      </section>
      <div className="shell grid items-start gap-10 py-14 lg:grid-cols-[1.6fr_1fr] lg:gap-16 lg:py-20">
        <article>
          <h2 className="text-balance text-3xl font-extrabold text-slate-950 md:text-4xl">{service.question}</h2>
          <p className="lead mt-5">{service.answer}</p>
          <h2 className="eyebrow mt-10 border-b border-slate-200 pb-4 text-sky-800">What the project can include</h2>
          {service.scope.map(([heading, copy]) => (
            <section key={heading} className="mt-7">
              <h3 className="border-l-4 border-orange-600 pl-4 text-xl font-extrabold text-slate-950">{heading}</h3>
              <p className="mt-3 leading-7 text-slate-600">{copy}</p>
            </section>
          ))}
        </article>
        <aside className="card p-7 md:p-9">
          <p className="eyebrow text-orange-800">Request an estimate</p>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-950">What to include</h2>
          <p className="mt-4 leading-7 text-slate-600">{service.quote}</p>
          <Link href="/contact" className="button button-primary mt-7">Tell us about your site</Link>
          <p className="mt-7 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">
            <Link className="font-bold text-sky-800 underline" href="/about">Our Utah team</Link> serves Salt Lake City, Tooele and employers across the Western United States.
          </p>
        </aside>
      </div>
      <section className="bg-slate-100 py-12">
        <div className="shell">
          <h2 className="text-2xl font-extrabold text-slate-950">Related services</h2>
          <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
            {related.map((entry) => (
              <Link key={entry.slug} className="font-bold text-sky-800 hover:underline" href={servicePath(entry)}>
                {entry.name} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
