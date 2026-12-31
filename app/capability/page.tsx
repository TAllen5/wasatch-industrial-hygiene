import Link from "next/link";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/capability",
  "Capability Statement | Wasatch Industrial Hygiene & Safety",
  "Review Wasatch’s qualifications, service area, consulting capabilities and project deliverables for procurement and contractor selection.",
);

const capabilities = [
  ["Industrial hygiene", "Personal and area air monitoring, noise dosimetry, facility noise maps, chemical and safety data sheet reviews, respiratory hazard assessments and local exhaust ventilation reviews."],
  ["Workplace safety", "OSHA compliance audits, written programs, job safety analyses, incident investigation, confined space and lockout/tagout reviews, and contractor safety planning."],
  ["Occupational health", "RN-supported medical surveillance coordination, hearing conservation program support, respirator medical evaluation coordination and administrative tracking."],
  ["Training", "Facility-specific employee and supervisor training, hazard awareness sessions, training materials and program implementation support."],
];

export default function CapabilityPage() {
  return (
    <main>
      <section className="bg-slate-950 py-16 text-white">
        <div className="shell">
          <p className="eyebrow text-sky-300">Wasatch Industrial Hygiene and Safety, LLC</p>
          <h1 className="page-title mt-5">Capability statement</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">
            Based in Utah, we support manufacturers, contractors, laboratories, healthcare organizations, utilities and public agencies across the Western United States.
          </p>
        </div>
      </section>
      <div className="shell grid gap-10 py-16 lg:grid-cols-[1.5fr_1fr]">
        <section>
          <h2 className="text-3xl font-extrabold">Consulting capabilities</h2>
          {capabilities.map(([name, text]) => (
            <div key={name} className="mt-7">
              <h3 className="text-xl font-bold">{name}</h3>
              <p className="mt-2 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
          <Link className="mt-6 inline-block font-bold text-sky-800 hover:underline" href="/services">Explore all services →</Link>
        </section>
        <aside className="card self-start p-7">
          <h2 className="text-2xl font-extrabold">Qualifications</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Our team includes a Certified Industrial Hygienist (CIH) and Certified Safety Professional (CSP), and a registered nurse (RN) with occupational health experience.
          </p>
          <Link className="mt-4 inline-block font-bold text-sky-800 hover:underline" href="/about">Meet the team →</Link>
          <h2 className="mt-8 text-2xl font-extrabold">Project deliverables</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Depending on the scope, we can provide sampling plans, technical reports, noise maps, corrective action lists, written programs and training records.
          </p>
          <Link className="button button-primary mt-6" href="/contact">Request a proposal</Link>
        </aside>
      </div>
    </main>
  );
}
