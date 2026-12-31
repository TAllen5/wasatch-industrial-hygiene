export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  introduction: string;
  question: string;
  answer: string;
  scope: [string, string][];
  quote: string;
  related: [string, string];
};

export const services: Service[] = [
  {
    slug: "air-sampling",
    name: "Workplace air sampling",
    title: "Workplace Air Sampling in Utah | Wasatch Industrial Hygiene",
    description: "Request workplace air monitoring in Utah for welding fumes, silica, lead, dust or solvent vapors. Get a CIH-led sampling plan and a written report.",
    summary: "Measure employee exposure to dust, welding fumes, metals and solvent vapors during normal operations.",
    introduction: "A new welding process, a change in cleaning solvent or a concern from an operator can prompt an air monitoring study. A Certified Industrial Hygienist (CIH) helps you decide what to sample, who to monitor and which shifts will best represent the work.",
    question: "Should we sample an employee or an area?",
    answer: "For a welder who moves between stations, a personal sampler follows the employee throughout the work. An area sample can help investigate a different question, such as whether fumes reach a nearby inspection bench. Some projects call for both.",
    scope: [
      ["Sampling plan", "We review materials, safety data sheets, work patterns and existing controls. Examples include respirable crystalline silica during cutting, metals in welding fumes, airborne lead and solvent vapors."],
      ["On-site monitoring", "We coordinate sampling around the tasks of interest and document production conditions, ventilation and time spent on each task. The study can focus on a specific operation or cover a full shift."],
      ["Exposure report", "Your report connects results to the jobs sampled, explains the comparison criteria and identifies practical control options. We also flag conditions that may warrant follow-up monitoring."],
    ],
    quote: "Tell us the facility location, products or materials used, shift length and number of employees doing similar work. Mention any prior sampling and when the process will next run.",
    related: ["ventilation-assessments", "medical-surveillance"],
  },
  {
    slug: "noise-monitoring",
    name: "Noise monitoring and dosimetry",
    title: "Utah Noise Surveys, Dosimetry & Noise Maps | Wasatch",
    description: "Book a workplace noise survey in Utah. Wasatch provides personal noise dosimetry, facility sound maps and hearing conservation support for employers.",
    summary: "Identify loud equipment with a facility noise map and measure individual exposure with personal dosimeters.",
    introduction: "When you install a cutting machine or rearrange a production line, the noise level at one station tells only part of the story. We can map sound levels around the equipment and measure how much noise employees experience as they move between jobs.",
    question: "Do we need a noise map, personal dosimetry or both?",
    answer: "A map shows where sound levels are highest under the conditions measured. A dosimeter worn by an employee records exposure over time. If operators rotate between a laser cutter, a material rack and a packing area, combining the two helps explain which parts of the shift deserve attention.",
    scope: [
      ["Facility noise survey", "We take sound level measurements at workstations, travel paths and selected equipment. With a floor plan, we can mark readings and document which machines were running."],
      ["Personal noise dosimetry", "We select representative jobs and shifts with your team, fit dosimeters and record changes in work assignments. Where useful, we compare time histories with task notes."],
      ["Results and priorities", "We explain exposure by job, discuss the implications for your hearing conservation program and identify equipment or tasks to evaluate for noise reduction. Follow-up measurements can document the effect of a change."],
    ],
    quote: "Share the site location, shift lengths, approximate floor area, job groups and number of employees to monitor. Tell us whether you need a sound map, personal measurements or a combined study.",
    related: ["medical-surveillance", "safety-training"],
  },
  {
    slug: "ventilation-assessments",
    name: "Industrial ventilation assessments",
    title: "Industrial Ventilation Assessments in Utah | Wasatch",
    description: "Evaluate local exhaust ventilation, fume capture and airflow at Utah worksites. Wasatch reviews hoods and work practices and recommends follow-up checks.",
    summary: "Check how local exhaust hoods and work practices affect fume, vapor and dust capture.",
    introduction: "Employees may notice fumes at a nearby bench even while an exhaust fan is running. Wasatch reviews the source, hood position and airflow around the job to help you identify what is happening during production.",
    question: "What changes when an employee starts the task?",
    answer: "A hood can be close to the source during setup and much farther away once a large part is on the bench. We look at where the employee stands, how the part moves and whether nearby doors, fans or supply air affect capture.",
    scope: [
      ["Walkthrough", "We observe representative work such as soldering, welding, grinding or solvent handling. We review the exhaust arrangement and any previous measurements with maintenance and production staff."],
      ["Airflow evaluation", "Depending on the equipment, the assessment can include airflow measurements, observations of capture at the source and a review of how employees position the hood or workpiece."],
      ["Recommendations", "We separate changes your team can evaluate on the floor from issues that may need mechanical engineering review. We can also plan air sampling to assess employee exposure after a change."],
    ],
    quote: "Describe the process, number and type of exhaust points, material being handled and when the issue occurs. Include the location and any past ventilation or exposure surveys you have available.",
    related: ["air-sampling", "osha-safety-consulting"],
  },
  {
    slug: "osha-safety-consulting",
    name: "Workplace safety and OSHA consulting",
    title: "Utah OSHA Compliance & Safety Consulting | Wasatch",
    description: "Work with a Certified Safety Professional in Utah on facility safety audits, job hazard analyses, written OSHA programs and corrective action planning.",
    summary: "Review work practices, identify gaps in written programs and prioritize corrective actions with a CSP.",
    introduction: "A safety review can cover a whole facility or a single job. A Certified Safety Professional (CSP) works with your team to compare written procedures with the steps employees actually take and identify where a change would make the greatest difference.",
    question: "Can we start with one operation?",
    answer: "Yes. For example, if your team is adding a production line, we can focus on setup, routine operation, cleaning and maintenance. Walking through each activity with operators helps reveal where a procedure is missing a step or assigning responsibility to the wrong person.",
    scope: [
      ["Facility and program audits", "We review selected records and existing programs, talk with supervisors and observe the tasks in scope. Reviews can address lockout/tagout, confined spaces, contractor safety or other site priorities."],
      ["Job safety analysis", "We break a task into steps with the people who perform it, document potential hazards and outline controls in a job safety analysis (JSA) or job hazard analysis (JHA)."],
      ["Corrective action planning", "We organize findings by priority and discuss who can address each item, what documentation needs to change and how to check completion. Incident follow-up and program updates can be included."],
    ],
    quote: "Tell us which operation or program you want reviewed, how many locations are involved, any deadlines and whether you need a site visit, written procedures or implementation support.",
    related: ["safety-training", "air-sampling"],
  },
  {
    slug: "safety-training",
    name: "Workplace safety training",
    title: "On-Site Workplace Safety Training in Utah | Wasatch",
    description: "Plan site-specific safety training for Utah employees and supervisors. Discuss the work, audience, shifts, training materials and documentation you need.",
    summary: "Build sessions for operators and supervisors around the hazards, equipment and procedures at your site.",
    introduction: "A training session is most useful when employees recognize the task being discussed. We use your work procedures, examples and questions to develop instruction for the people performing or supervising the work.",
    question: "Can training use our own procedures?",
    answer: "Yes. For example, a session for a new production line can use the facility layout to discuss noise survey results, then walk through how the site communicates hearing protection expectations. A supervisor session can focus on changes to watch for and who to contact.",
    scope: [
      ["Audience and objectives", "We identify the jobs, previous training and decisions each group makes. Topics may include hazard communication, hearing conservation, respiratory hazards and awareness of site-specific safety procedures."],
      ["Instruction and discussion", "We plan the length and format around the work schedule. Scenarios, task walkthroughs and questions give employees a chance to apply the material to their jobs."],
      ["Training records and follow-up", "We can prepare materials, attendance documentation and a list of questions for follow-up. We clarify any separate practical evaluations or employer authorizations when defining the scope."],
    ],
    quote: "Include the training topic, city, number of participants, shifts, preferred dates and any site procedures you want covered. Tell us if operators and supervisors need separate sessions.",
    related: ["osha-safety-consulting", "noise-monitoring"],
  },
  {
    slug: "medical-surveillance",
    name: "Medical surveillance coordination",
    title: "Medical Surveillance Program Support in Utah | Wasatch",
    description: "Get RN-supported coordination for medical surveillance programs in Utah, including hearing conservation, respirator evaluations and blood lead monitoring.",
    summary: "Connect exposure findings with occupational health program planning and coordination with your clinical provider.",
    introduction: "After an exposure study, employers often need to work out which job groups to discuss with an occupational health provider and who will coordinate follow-up. Our industrial hygiene and nursing team helps organize that process.",
    question: "How does Wasatch work with our clinic?",
    answer: "We can help your safety team summarize tasks and exposure findings for the clinic, clarify responsibilities and organize program records. Your licensed clinical provider conducts medical evaluations and makes individual medical decisions.",
    scope: [
      ["Program review", "We review relevant job groups, exposure reports and existing program procedures. The discussion can cover hearing conservation, respirator medical evaluation coordination, blood lead monitoring or other chemical-specific programs."],
      ["Coordination plan", "We help define how supervisors, safety staff and the occupational health provider share program information, schedule appointments and track outstanding actions."],
      ["Records and communication", "We can help organize administrative tracking, employee notification procedures and follow-up responsibilities when jobs or exposures change."],
    ],
    quote: "Describe the type of program, site location, approximate workforce and current provider arrangements. Please keep employee names, medical records and individual test results out of the consultation form.",
    related: ["air-sampling", "noise-monitoring"],
  },
];

export function servicePath(service: Service) {
  return `/services/${service.slug}`;
}
