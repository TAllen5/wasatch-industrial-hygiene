import Link from "next/link";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/experience",
  "Industrial Hygiene & Safety Project Examples | Wasatch",
  "See how an industrial hygienist can plan a noise study for new equipment, evaluate welding fumes or review a workplace safety procedure.",
);

const examples = [
  {
    title: "A new machine on the production floor",
    question: "How much does the new machine contribute to employee noise exposure?",
    plan: "Map sound levels around the machine and nearby stations while production is running. Compare personal dosimeter results for operators and employees who move through the area. Use the shift notes to identify tasks worth investigating first.",
    href: "/services/noise-monitoring",
    link: "Noise surveys and dosimetry",
  },
  {
    title: "Welding near another work area",
    question: "Which employees should be included in a welding fume study?",
    plan: "Review the metals, consumables, welding time and ventilation. Plan personal sampling for representative jobs and consider area measurements near adjacent workstations. Document the process conditions so results can be compared after changes to the work area.",
    href: "/services/air-sampling",
    link: "Workplace air monitoring",
  },
  {
    title: "Revising a maintenance procedure",
    question: "Does the written procedure match the work on every shift?",
    plan: "Observe a representative maintenance task and walk through each step with employees. Compare the tools, hazards and assigned roles with the existing job safety analysis. Identify which procedures and training materials need revision.",
    href: "/services/osha-safety-consulting",
    link: "Safety reviews and job hazard analyses",
  },
];

export default function ExperiencePage() {
  return (
    <main>
      <section className="bg-slate-950 py-16 text-white">
        <div className="shell">
          <p className="eyebrow text-sky-300">Project examples</p>
          <h1 className="page-title mt-5 max-w-4xl text-balance">Planning an industrial hygiene or safety project</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            These examples illustrate how we could investigate common questions in manufacturing and maintenance.
          </p>
        </div>
      </section>
      <section aria-label="Example scopes of work" className="shell grid gap-6 py-16 lg:grid-cols-3">
        {examples.map(({ title, question, plan, href, link }) => (
          <article className="card flex flex-col p-7" key={title}>
            <h2 className="text-2xl font-extrabold text-slate-950">{title}</h2>
            <p className="mt-5 font-bold text-sky-900">{question}</p>
            <p className="mt-4 grow leading-7 text-slate-600">{plan}</p>
            <Link className="mt-6 font-bold text-sky-800 hover:underline" href={href}>{link} →</Link>
          </article>
        ))}
      </section>
      <div className="shell pb-16"><Link className="button button-primary" href="/contact">Discuss your project</Link></div>
    </main>
  );
}
