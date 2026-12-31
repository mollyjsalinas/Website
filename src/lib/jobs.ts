import { PROFESSIONS, SETTINGS, type ProfessionKey, type SettingKey } from "@/lib/site";

// Live openings, from Molly's questionnaire reply (2026-09-17). Each entry becomes
// /jobs/<slug>/ with JobPosting JSON-LD, and the /jobs/ index and sitemap read
// from here. ⛔ Never add a placeholder job: an invented posting with JobPosting
// schema is the one kind of placeholder Google penalises. A role with an open
// question for Molly carries `hold` and stays unpublished until she answers.
export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "PER_DIEM";

export type Job = {
  title: string;
  slug: string;
  profession?: ProfessionKey;
  professionLabel?: string;
  setting?: SettingKey;
  settingLabel?: string;
  city: string;
  state: string; // two-letter abbreviation
  employmentType: EmploymentType[];
  description: string; // plain text, a few paragraphs separated by blank lines
  datePosted: string; // ISO date
  validThrough?: string; // ISO date; once past, the role drops out of the registry
  salary?: { min: number; max: number; unit: "YEAR" | "HOUR" };
  remote?: boolean;
  remoteLocationLabel?: string;
  remoteApplicantLocationRequirements?: { "@type": "AdministrativeArea" | "Country"; name: string };
  hold?: string; // why the role is not published yet
};

export const JOBS: Job[] = [
  {
    title: "Physical Therapist (PT/DPT) — Outpatient Orthopedics & Sports Rehabilitation",
    slug: "physical-therapist-outpatient-orthopedics-sports-rehabilitation-eugene-or",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Eugene",
    state: "OR",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-12-30",
    salary: { min: 80000, max: 105000, unit: "YEAR" },
    description: `APT Recruiting is representing an established, privately owned outpatient physical therapy practice near the University of Oregon seeking a Physical Therapist. Join a collaborative team of PTs, strength trainers, massage therapists and administrative professionals in a well-equipped rehabilitation facility. New graduates and experienced clinicians are encouraged to apply. Full-time is preferred; part-time may be negotiated for the right candidate.\n\nThe practice serves an active and diverse population, from competitive athletes and university students to people returning to everyday activities. Treatment areas include orthopedic and musculoskeletal rehabilitation, sports injuries and return to sport, strength and conditioning, movement analysis, vestibular and neurological rehabilitation, and pelvic floor therapy. Pelvic health experience is not required; interested clinicians can work alongside two pelvic floor specialists. You will evaluate patients, develop individualized plans, provide evidence-based treatment, monitor outcomes, educate patients, document care and collaborate with the team.\n\nEvaluations and treatment sessions are one-on-one and scheduled for 45 minutes. The traditional schedule includes four nine-hour days Monday–Thursday and a four-hour Friday, with approximately 11 scheduled patients per day when fully booked Monday–Thursday. Flexible schedules, including four-day workweeks, are available. There are no required weekends, and lunch breaks are paid and 45 minutes long. Thirty-three hours per week qualifies as full-time. Documentation time is included in salary, and salaried clinicians maintain compensation when patients cancel. Administrative staff support scheduling with therapist input; the clinic uses Jane EMR and provides Chromebooks.\n\nAnnual salary is $80,000–$105,000 based on experience, plus a $10,000 sign-on bonus, annual performance reviews and salary increases. Benefits include employer-paid employee health insurance premiums on the HSA plan, or approximately 82% of the employee-only premium on the Regence standard plan; vision insurance; and a SIMPLE IRA with a 3% employer match. PTO starts at two weeks including sick time, with increases over time and flexibility to negotiate; paid holidays are separate. Eligible employees receive two paid continuing education days, and up to $2,000 annually is available for eligible continuing education, specialty certifications, course fees and travel. The employer pays license renewal fees. Staff also have access to clinic services, with eligible remaining patient balances waived after insurance billing, and to the gym outside operating hours and on weekends.\n\nThe practice is owned by practicing PTs who support the clinical team. Clinicians exchange ideas, collaborate on challenging cases and participate in occasional paid educational lunch workshops. Candidates need a degree in Physical Therapy from an accredited program, an active Oregon PT license or eligibility to obtain one, and active BLS/CPR certification. An interest in outpatient orthopedics and sports rehabilitation, strong clinical reasoning and communication, and a patient-centered approach are important. Pelvic floor experience or interest is a plus.`,
  },
  {
    title: "Physical Therapist (PT/DPT) — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedics-st-thomas-us-virgin-islands",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "St. Thomas",
    state: "VI",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-12-30",
    salary: { min: 80000, max: 105000, unit: "YEAR" },
    description: `APT Recruiting is representing an established, privately owned outpatient physical therapy practice seeking a second Physical Therapist in St. Thomas, U.S. Virgin Islands. This permanent, full-time direct-hire opportunity offers the chance to make a difference in the local community while enjoying island life. One- or two-year employment contracts are available to support relocation and an initial commitment, with the practice hoping the therapist will stay beyond that period.\n\nThe practice primarily serves older adults with orthopedic and musculoskeletal conditions, along with a smaller population of younger adults. Patients include people with cervical and lumbar pain, postoperative shoulder, knee and hip rehabilitation needs, balance and mobility limitations, and sports injuries. Approximately 20% of the caseload consists of postoperative referrals from a local orthopedic surgeon. The clinic has three private treatment rooms and a rehabilitation gym with strengthening equipment, parallel bars, stairs, a treadmill and stationary bicycles.\n\nYou will evaluate patients, develop individualized, evidence-based plans of care, provide treatment to improve mobility and function, monitor progress, and educate patients and caregivers about rehabilitation, injury prevention and home exercises. You will collaborate with referring providers and maintain timely clinical documentation. The schedule is Monday–Friday, 8:00 a.m.–5:00 p.m., with weekends free.\n\nAnnual salary is $80,000–$105,000, based on experience. Benefits include UnitedHealthcare health, dental and vision insurance, with the employer covering 50% of employee premiums and dependent coverage available at the employee's expense; employer-paid life and accidental death and dismemberment insurance; air ambulance coverage; and employer-paid professional malpractice insurance and insurance credentialing. During the first two years, PTO includes 10 vacation days and five sick days annually, with increased PTO thereafter.\n\nRelocation assistance includes up to $2,000 in moving expense reimbursement, with a possible advance subject to approval. The practice can connect the therapist with a local real estate broker to identify rentals before arrival, and short-term hotel accommodations are typically arranged for the first few days. Professional development support includes up to $1,000 annually for eligible continuing education courses and travel, MedBridge subscription support, potential assistance with relevant specialty certifications, and reimbursement of initial U.S. Virgin Islands PT licensure fees.\n\nCandidates need a Physical Therapy degree from an accredited program and an active U.S. Virgin Islands PT license, or willingness and eligibility to obtain one before beginning clinical practice. Outpatient orthopedic or geriatric rehabilitation experience is preferred. Strong clinical reasoning and communication, the ability to manage a caseload independently while collaborating with other clinicians, and interest in relocating to St. Thomas are important.`,
  },
  {
    title: "Outpatient Physical Therapist — Multidisciplinary Sports Medicine",
    slug: "outpatient-physical-therapist-sports-medicine-woodbridge-va",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Woodbridge",
    state: "VA",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-12-29",
    salary: { min: 80000, max: 130000, unit: "YEAR" },
    description:
      "APT Recruiting is representing an established multidisciplinary outpatient practice seeking a Physical Therapist for its new Woodbridge, Virginia location, anticipated to open in early January 2027. The initial hire will help establish the PT department alongside sports medicine and podiatry providers, with support from an established PT team at another location. As the department grows, future leadership opportunities may become available. Full-time is preferred; part-time may be considered.\n\nYou will evaluate and treat patients referred by sports medicine and podiatry providers, develop individualized plans of care, provide evidence-based treatment and patient education, and coordinate care with the interdisciplinary team. Evaluations and treatment sessions are scheduled in 40-minute slots. As patient volume grows, the clinic expects to introduce overlapping appointments; this is not an exclusively one-on-one model. The caseload will ramp up after opening. General productivity expectations are 80–100 completed visits per week, with 80 required regardless of bonus participation. Front-desk staff manage scheduling, and a rehabilitation technician is planned as volume grows. Documentation is completed in eClinicalWorks within three business days of each visit; there is no designated administrative day in the PT schedule.\n\nBase salary is $80,000–$130,000 annually, based on experience, plus quarterly productivity bonuses: $2,500 at an average of 80 completed visits per week, $3,750 at 90, and $5,000 at 100. Total annual compensation may reach $150,000 at the highest base salary and bonus tier; bonuses are performance-based and not guaranteed. Benefits include 100% employer-paid health, dental, and vision premiums for the employee, with dependents available at the employee's expense; a SIMPLE IRA with up to a 3% employer match; a $3,000 annual continuing education allowance covering eligible courses and travel; and employer-paid malpractice insurance, license renewals, and credentialing fees. Three weeks of front-loaded PTO has historically been offered; final PTO is confirmed at hiring.\n\nFull-time schedules may include four 10-hour shifts or five days per week. The five-day schedule includes three 8 a.m.–5 p.m. shifts and two 10 a.m.–7 p.m. shifts. Exact days and hours are open to discussion, and part-time arrangements may be considered. The team holds biweekly PT meetings and quarterly team-building activities.\n\nCandidates need an active Virginia PT license or eligibility to obtain one before starting, an interest in outpatient orthopedics and musculoskeletal rehabilitation, and comfort practicing independently and managing a higher-volume outpatient caseload. New graduates and experienced PTs are welcome; new graduates should be comfortable beginning as the sole on-site PT with off-site team support. Strong communication, clinical reasoning, and organizational skills are important.",
  },
  {
    title: "Remote Physical Therapist (PT) — Virtual Orthopedics",
    slug: "remote-physical-therapist-virtual-orthopedics-nationwide",
    profession: "pt",
    settingLabel: "Virtual orthopedic and musculoskeletal care",
    city: "Remote",
    state: "US",
    remote: true,
    remoteLocationLabel: "Remote · United States (all 50 states)",
    remoteApplicantLocationRequirements: { "@type": "Country", name: "USA" },
    employmentType: ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
    datePosted: "2026-12-22",
    description: `APT Recruiting is representing a growing virtual musculoskeletal healthcare company seeking experienced Physical Therapists for 100% remote, one-on-one orthopedic care. Candidates are welcome in all 50 states. California residents are eligible for the 1099 contractor arrangement only. Work from home with a consistent patient caseload, flexible scheduling, administrative support, and a collaborative nationwide clinical team.\n\nChoose full-time W-2 employment at 40 hours per week or an ongoing 1099 independent contractor arrangement of 20–40 hours per week. Typical starting W-2 salary is $100,000–$105,000 annually, with potentially higher compensation for extensive active state licensure. Contractors earn $50–$60 per hour; most earn $55–$60 per hour.\n\nW-2 benefits include medical, dental and vision insurance, company-paid basic life and AD&D insurance, a flexible spending account, a 401(k) with up to a 3% employer match, unlimited PTO subject to approval and coverage, company holidays, quarterly performance bonus eligibility, annual performance and compensation review, a $100 monthly technology allowance, and MedBridge continuing education membership.\n\nContractors are paid for all agreed hours worked, including documentation, non-visit responsibilities, and cancellations or no-shows when working and available. They receive a quarterly bonus of $25 per approved active state license or compact privilege and a $50 monthly technology allowance. Contractor roles do not include employee benefits or paid time off; transition to W-2 may be possible as opportunities become available. Both arrangements include a company-provided laptop, malpractice coverage, and assistance with approved additional state licensure and renewals; some clinician-paid licensing costs may apply.\n\nProvide virtual physical therapy for orthopedic and musculoskeletal conditions, including patients recovering from motor vehicle accidents and personal injuries. Conduct evaluations, develop individualized treatment plans, and deliver therapeutic exercise, education and follow-up care. Maintain continuity with your patients and collaborate with physicians, Health Guides and case managers. A dedicated Health Guide team supports intake, scheduling and administrative coordination.\n\nLive visits are scheduled in 40-minute blocks; follow-ups typically average 20–30 minutes according to clinical need. Approximately 85% of clinical time is dedicated to live visits and 15% to asynchronous care, patient messaging, documentation and other non-live responsibilities. Productivity uses a weighted encounter-point system with an emphasis on quality and sustainable workload.\n\nFlexible recurring schedules, four 10-hour days and split shifts may be considered based on patient coverage needs. Pacific time zone availability and consistent weekend coverage are highly valued but not exclusive requirements. New clinicians are asked to cover priority scheduling windows.\n\nCandidates need an active Physical Therapist license in at least one U.S. state, prior professional clinical experience, a strong orthopedic or musculoskeletal foundation, independent clinical reasoning, and comfort working with personal injury patients. New graduates are not currently eligible. Strong communication, adaptability, reliable high-speed internet and a private professional home workspace are required. Candidates must be willing to obtain additional state licenses; multiple licenses and PT Compact eligibility are preferred, not required.\n\nPrior telehealth experience is not required. Clinicians from outpatient orthopedics, sports medicine, home health and other backgrounds are welcome with strong orthopedic experience. Spine, concussion and motor vehicle accident experience and specialty certifications are a plus.\n\nPaid onboarding includes virtual examination training, technology and documentation support, mock clinical cases, a dedicated PT Buddy, mentorship and a gradual productivity ramp. Patient scheduling begins in week two. Cohorts are scheduled for January 11 and February 8, 2027, with a tentative March cohort. New hires must be available for required first-week training. Apply using the form on this page to connect confidentially with APT Recruiting.`,
  },
  {
    title: "Physical Therapist / Physical Therapist Assistant — Outpatient Orthopedics & Aquatic Rehabilitation",
    slug: "physical-therapist-pta-outpatient-aquatic-rehabilitation-sugar-land-tx",
    professionLabel: "Physical Therapist / Physical Therapist Assistant",
    setting: "outpatient-rehab",
    city: "Sugar Land",
    state: "TX",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-12-14",
    description:
      "APT Recruiting is representing an established outpatient rehabilitation practice in Sugar Land, Texas that is seeking a Physical Therapist and also hiring a Physical Therapist Assistant. This full-time W-2 opportunity offers new graduates and early-career clinicians a supportive setting to develop their skills in orthopedic and aquatic rehabilitation.\n\nThe practice treats a diverse range of patients across outpatient orthopedics, sports and postoperative rehabilitation, vestibular rehabilitation, pelvic floor and women's health, neurological rehabilitation, Parkinson's disease, and amputee rehabilitation. Clinicians may also gain exposure to dry needling and blood flow restriction therapy. The facility has two indoor aquatic therapy pools. Patient appointments are 60 minutes.\n\nPhysical Therapists evaluate patients, develop individualized evidence-based treatment plans, provide land-based and aquatic rehabilitation as appropriate, educate patients on treatment goals and home exercises, document care, and collaborate with fellow clinicians. The practice offers an individualized, paid mentorship period with hands-on guidance, a gradual increase in caseload and independence, and opportunities for specialty training and certifications.\n\nThe Physical Therapist compensation is $72,000–$80,000 or more annually, with productivity-based earning potential. During mentorship, the PT receives a salary; after transitioning to independent practice, compensation includes a base salary plus per-visit commission. Typical expectations are approximately 38–42 patient visits per week. The schedule is four 10-hour shifts per week. Benefits include medical, dental and vision insurance, a 401(k) with an employer match of up to 5%, two weeks of paid time off, and $1,200 for continuing education every two years. Ask about compensation and role-specific details for the PTA opening.\n\nPhysical Therapist candidates need a Doctor of Physical Therapy degree from an accredited program and an active Texas PT license or eligibility for licensure. New graduates and early-career PTs are encouraged to apply. The practice is also hiring a PTA. Strong communication, a willingness to learn, and a commitment to quality patient care are valued.",
  },
  {
    title: "Physical Therapist — Outpatient Orthopedics & Balance Therapy",
    slug: "physical-therapist-outpatient-orthopedics-balance-morrisville-pa",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Morrisville",
    state: "PA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-12-14",
    salary: { min: 90000, max: 105000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a newly established outpatient rehabilitation clinic in Morrisville, Pennsylvania that is seeking a full-time Physical Therapist. As the clinic's first PT, you will have the opportunity to help shape the clinical environment, establish treatment workflows, and grow alongside the practice. This W-2 role is a strong fit for a clinician who values independence and clinical autonomy.\n\nYou will evaluate and treat patients with orthopedic and musculoskeletal conditions, postoperative rehabilitation needs, balance and gait disorders, vestibular and neurological conditions, and fall-prevention needs. Care is primarily one-on-one. Responsibilities include developing individualized treatment plans, providing evidence-based therapy, educating patients and caregivers on home exercise and injury prevention, and maintaining timely documentation. You will also help establish clinical procedures, select equipment, and collaborate with ownership and future team members.\n\nThe first one to two months are expected to include clinic setup, insurance credentialing, equipment selection, and initial patient consultations as the caseload develops. You will receive salaried compensation during this period. The practice plans to add a Physical Therapist Assistant and administrative support as patient volume increases.\n\nAnnual salary is $90,000–$105,000, with a potential sign-on bonus of up to $5,000. The schedule is Monday–Friday, approximately 8:00 a.m.–5:00 p.m., with flexible start and end times. Two weeks of annual PTO are anticipated. Health, dental, and vision coverage with employer contributions may be available; details are pending. Clinical training and ongoing support are provided.\n\nCandidates need a degree in Physical Therapy from an accredited program, an active Pennsylvania PT license, and approximately 6–12 months or more of clinical experience. Outpatient orthopedic or balance therapy experience is preferred; vestibular rehabilitation experience is a plus, and pelvic health experience is welcome but not required. Strong communication, organization, interpersonal skills, and the ability to work independently are important.",
  },
  {
    title: "Concierge Primary Care Physician (Internal Medicine or Family Medicine)",
    slug: "concierge-primary-care-physician-internal-family-medicine-north-shore-il",
    professionLabel: "Primary Care Physician",
    settingLabel: "Physician-led concierge primary care",
    city: "Chicago's North Shore",
    state: "IL",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-12-04",
    salary: { min: 275000, max: 315000, unit: "YEAR" },
    description:
      "APT Recruiting is seeking an Internal Medicine or Family Medicine physician for an independent, physician-led concierge primary care practice on Chicago's North Shore in Illinois. This full-time W-2 opportunity offers a $275,000–$315,000 annual base salary based on experience and the chance to build a longitudinal adult patient panel. Smaller panels and longer appointments allow time for meaningful relationships, preventive care, advanced diagnostics, and individualized follow-through.\n\nProvide adult primary care, including preventive screenings and management of acute, chronic, and complex conditions, musculoskeletal concerns, and acute injuries. Lead executive physicals and annual health assessments, interpret laboratory results and advanced diagnostic findings, and develop personalized care plans. See patients in person and virtually, coordinate referrals and follow-up, maintain timely documentation, and contribute to clinical protocols, case discussions, and community education.\n\nWork with physicians, nurses, dietitians, and physical therapists to integrate nutrition, exercise, prevention, and lifestyle medicine into care. Dedicated clinical and administrative support helps physicians build their patient panels and shape clinical workflows. Structured onboarding includes physician shadowing, training on assessment workflows, and a gradual patient panel ramp-up. The anticipated start is early 2027.\n\nThe schedule is primarily Monday through Friday in an outpatient setting. Physicians respond to urgent patient needs outside regular office hours and share coverage during planned absences. Occasional travel between clinic locations may be needed.\n\nBenefits include revenue-based bonus eligibility after the first three years; day-one medical, dental, and vision coverage with employer contributions and dependent coverage options; a 401(k) match of up to 3%; and employer-paid life, AD&D, and short- and long-term disability insurance. The position also offers paid time off, seven paid holidays, five CME days, reimbursement for preapproved continuing education, licensure and credential maintenance, and employer-paid professional liability insurance with tail coverage.\n\nCandidates need an MD or DO, completion of an accredited Internal Medicine or Family Medicine residency, board certification or eligibility, and an active unrestricted Illinois medical license and DEA registration or eligibility to obtain both before starting clinical practice. Strong clinical judgment and patient-centered communication are essential. Five or more years of post-residency experience is preferred, though exceptional earlier-career physicians may be considered. Experience in concierge or executive medicine, preventive or lifestyle medicine, advanced diagnostics, and longitudinal patient care is valued. Apply through APT Recruiting to learn more.",
  },
  {
    title: "Physical Therapist (PT/DPT) — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedic-surgery-medford-or",
    profession: "pt",
    settingLabel: "Outpatient orthopedic surgical practice",
    city: "Medford",
    state: "OR",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-12-03",
    salary: { min: 95000, max: 105000, unit: "YEAR" },
    description:
      "APT Recruiting is seeking a Physical Therapist (PT/DPT) for a growing outpatient orthopedic rehabilitation department within an established orthopedic surgical practice in Medford, Oregon. This opportunity offers a $95,000–$105,000 starting salary based on experience, a $5,000 sign-on bonus, and the chance to work closely with four orthopedic surgeons. New graduates and experienced physical therapists are encouraged to apply.\n\nProvide individualized, one-on-one physical therapy with 45-minute appointments for patients recovering from orthopedic surgery, total joint replacement, sports injuries, and a broad range of musculoskeletal conditions. You will evaluate patients, develop treatment plans, guide postoperative rehabilitation, educate patients on home exercise and injury prevention, and collaborate with surgeons and physical therapist assistants. Clinicians have autonomy while using rehabilitation protocols developed by the surgical and physical therapy teams.\n\nFull-time is preferred, with four 10-hour shifts per week; a three-day workweek may be considered for the right candidate. The preferred schedule is Tuesday through Friday, with flexibility; clinic hours are 7:00 a.m.–5:30 p.m. and include a 45-minute lunch. Expect approximately 13 patients per 10-hour day. Dedicated staff manage scheduling, and salaried compensation remains consistent when patients cancel or do not attend.\n\nBenefits include an annual performance bonus opportunity of up to 5%, 3–4 weeks of PTO plus separate sick time and paid holidays, a 401(k) with up to a 4% employer match, $1,500 annually for continuing education, and professional license renewal reimbursement. The employer contributes $420 monthly toward health insurance premiums; medical plan options include vision coverage, with dental and dependent coverage available. PTO is negotiable based on experience.\n\nThe rehabilitation facility features VALD DynaMo strength and range-of-motion assessment, SmartCuffs blood flow restriction equipment, Game Ready cold and compression therapy, a leg press, strength-training equipment, and other rehabilitation tools. Clinicians receive a laptop and use Athena EMR. Onboarding includes opportunities to observe orthopedic surgery, shadow surgeons in clinic, learn postoperative protocols, and receive guidance from experienced rehabilitation professionals.\n\nCandidates need a master's or doctoral degree in physical therapy from an accredited program, an active Oregon PT license or eligibility, an interest in outpatient orthopedics and postoperative rehabilitation, and strong communication and teamwork skills. Medford, in Southern Oregon's Rogue Valley, offers access to hiking, biking, skiing, rivers, lakes, and other outdoor recreation. Apply through APT Recruiting to learn more; all inquiries are confidential.",
  },
  {
    title: "Audiologist (Au.D.) — Outpatient ENT Clinic",
    slug: "audiologist-aud-outpatient-ent-columbus-ne",
    profession: "aud",
    settingLabel: "Hospital-based outpatient ENT clinic",
    city: "Columbus",
    state: "NE",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-12-03",
    description:
      "Build a rewarding medical audiology career in Columbus, Nebraska, with a starting salary of $120,000 or more, a $5,000 sign-on bonus, and up to $5,000 in relocation assistance. APT Recruiting is seeking an Audiologist (Au.D.) for an established, hospital-based outpatient ENT clinic. Full-time and part-time opportunities are available, and both new graduates and experienced audiologists are encouraged to apply.\n\nWork directly alongside ENT physicians and physician assistants, providing comprehensive hearing and balance care to patients across the lifespan, from infants to older adults. This role offers the chance to practice beyond hearing aid dispensing and develop your skills in advanced diagnostics, vestibular care, cochlear implants, and implantable hearing technologies.\n\nResponsibilities include audiological evaluations, audiograms, tympanometry, acoustic reflex testing, otoacoustic emissions (OAE), and videonystagmography (VNG) and vestibular testing. You will evaluate hearing and balance disorders; provide hearing aid evaluations, fittings, programming, and follow-up; support cochlear implant evaluations and programming; and provide services related to bone-anchored hearing devices, including BAHA and Osia. You will collaborate on treatment plans and educate patients and families about hearing healthcare and treatment options.\n\nThe clinic has dedicated audiology space, a hearing booth, advanced diagnostic equipment, and access to ReSound, Widex, Phonak, Oticon, Cochlear, BAHA, Osia, and Natus Medical technology. Direct hospital employment includes employee benefits and an on-site childcare option. Clinic hours are Monday through Friday, 8:00 a.m.–5:00 p.m., with no weekends, holidays, or on-call responsibilities.\n\nCandidates need a Doctor of Audiology degree from an accredited program, a current Nebraska audiology license or eligibility to obtain one, strong clinical and communication skills, and a collaborative, patient-centered approach. CCC-A and experience in medical audiology, ENT, hearing aids, cochlear implants, bone-anchored devices, or vestibular testing are preferred but not required. Candidates interested in developing their implant expertise may also be considered.\n\nColumbus offers a welcoming community, schools, outdoor recreation, and access to Omaha and Lincoln. Apply through APT Recruiting to learn more; all inquiries are confidential.",
  },
  {
    title: "Virtual Nurse Practitioner",
    slug: "virtual-nurse-practitioner-remote",
    professionLabel: "Nurse Practitioner",
    settingLabel: "Virtual primary and urgent care",
    city: "Remote",
    state: "TX",
    remote: true,
    remoteLocationLabel: "Remote — United States",
    remoteApplicantLocationRequirements: { "@type": "Country", name: "USA" },
    employmentType: ["FULL_TIME"],
    datePosted: "2026-11-23",
    salary: { min: 100000, max: 140000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a leading virtual healthcare organization that is expanding its clinical team with a compassionate, experienced Nurse Practitioner. This full-time, fully remote opportunity is ideal for an NP who wants to provide thoughtful, patient-centered primary and urgent care in a modern environment supported by collaborative leadership, experienced clinical colleagues, and technology designed to streamline care.\n\nYou will independently diagnose, treat, and manage acute and chronic medical conditions; order and interpret laboratory and diagnostic testing; develop individualized treatment plans; and coordinate appropriate follow-up care. You will collaborate with physicians, nursing staff, and the broader clinical team to deliver high-quality virtual care and improve patient workflows and outcomes.\n\nThe practice environment is low volume and primarily virtual: approximately 75% of visits are completed through video, phone, or secure messaging, with the remaining work involving collaboration with onsite nursing clinics. Patient intake is completed before visits through an intelligent chatbot workflow, and documentation is completed in DrChrono, with optional AI-assisted documentation tools available.\n\nCompensation is $100,000–$140,000 annually based on experience and licensure. Benefits include four weeks of PTO plus sick leave and holidays, comprehensive medical and dental coverage, malpractice and tail insurance, a 401(k), a One Medical membership, Talkspace mental-health support, and Kindbody fertility benefits. The schedule is Monday through Friday during standard business hours, with no weekends or overnight call.\n\nCandidates need active APRN licensure in Texas and/or New York, at least one year of primary-care Nurse Practitioner experience, excellent communication and customer-service skills, strong technology proficiency, and a compassionate, patient-centered approach. Additional APRN licenses are a plus.",
  },
  {
    title: "Physical Therapist (DPT) — Outpatient Orthopedics",
    slug: "physical-therapist-dpt-minneapolis-mn",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Minneapolis",
    state: "MN",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-11-23",
    salary: { min: 90000, max: 100000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a well-established, multidisciplinary outpatient rehabilitation practice that has served the Minneapolis community for more than 44 years. The clinic is seeking a motivated Doctor of Physical Therapy to join its friendly, collaborative team of Physical Therapists, PTAs, and chiropractic providers.\n\nThe practice specializes in orthopedic and injury rehabilitation, helping patients recover from motor-vehicle accidents, musculoskeletal conditions, and other injuries. You will perform comprehensive evaluations, develop individualized treatment plans, provide therapeutic exercise, strengthening, mobility training, and functional rehabilitation, and collaborate closely with fellow providers to monitor patient progress.\n\nThis role offers a consistent weekday schedule with no weekends: Monday, Wednesday, and Thursday from 8:00 a.m. to 6:00 p.m.; Tuesday and Friday from 8:00 a.m. to 1:00 p.m. Patient care is primarily one-to-one, with 45-minute evaluations and 30-minute follow-up visits. The clinic includes a fully equipped rehabilitation gym with medical-grade MedX strengthening equipment.\n\nCompensation is $90,000–$100,000 annually, and salary is not reduced for cancellations, missed appointments, or weather-related clinic closures. Benefits include employer coverage of 80% of medical-insurance premiums, a 401(k) with a 3% employer match, approximately two weeks of starting PTO with additional accrual over time, and employer-paid continuing education, professional licensure, and malpractice insurance.\n\nCandidates need a Doctor of Physical Therapy degree, current Minnesota PT licensure or eligibility, strong communication and interpersonal skills, and a collaborative, patient-centered approach. New graduates are welcome.",
  },
  {
    title: "Founding / Lead Physical Therapist (DPT)",
    slug: "founding-lead-physical-therapist-van-nuys-ca",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Van Nuys",
    state: "CA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-11-23",
    salary: { min: 120000, max: 145000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a new multidisciplinary outpatient rehabilitation center in Van Nuys, California that is seeking an experienced Founding / Lead Physical Therapist. This is a rare pre-opening opportunity to help build the clinic's clinical foundation, shape its rehabilitation program, and influence how patient care is delivered as the organization grows.\n\nThe center will focus on neurological, musculoskeletal, and functional rehabilitation for patients recovering from workplace injuries, motor-vehicle accidents, and other personal injuries. You will perform comprehensive evaluations, develop evidence-based treatment plans, and treat conditions including traumatic brain injuries, stroke, spinal injuries, vestibular and balance disorders, and other neurological or orthopedic impairments.\n\nAs a founding clinical leader, you will help establish treatment pathways, clinical protocols, documentation processes, and outcome measures. You will also provide input on clinic layout, rehabilitation equipment, and emerging treatment technology, collaborate with physicians and rehabilitation colleagues, and help develop and expand the physical therapy program.\n\nCompensation is $120,000–$145,000 annually based on experience and qualifications. Benefits include medical, dental, and vision insurance; PTO and major holidays; and financial support for continuing education and potential specialty certifications. The role offers meaningful clinical autonomy, potential growth into a Clinical Director or broader leadership role, and a chance to help shape a facility designed for neurological and functional recovery.\n\nCandidates need active California PT licensure, graduation from an accredited Physical Therapy program (DPT preferred), current CPR/BLS certification, and strong clinical judgment, communication, and independent-practice skills. Several years of experience—particularly in neurological rehabilitation, TBI, stroke, gait and balance, complex injury rehabilitation, leadership, mentoring, or program development—is strongly valued. The clinic anticipates welcoming its first patients in January 2027.",
  },
  {
    title: "Physical Therapist — Outpatient Sports Medicine",
    slug: "physical-therapist-outpatient-sports-medicine-medford-or",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Medford",
    state: "OR",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-11-16",
    salary: { min: 45, max: 55, unit: "HOUR" },
    description:
      "APT Recruiting is representing a well-established, family-owned outpatient sports medicine and rehabilitation practice in Medford, Oregon that is seeking a Physical Therapist. This 32–40-hour, weekday opportunity is a strong fit for a PT who values clinical independence, a supportive team, and genuine work-life balance. New graduates and experienced clinicians are encouraged to apply.\n\nAs the primary Physical Therapist at the Medford location, you will guide individualized patient care while collaborating with an experienced PT Clinical Director and a multidisciplinary team. The practice integrates physical therapy, chiropractic care, massage therapy, and therapeutic exercise in a modern rehabilitation gym with free weights, resistance machines, and therapeutic exercise tools.\n\nCare is primarily one-on-one, with 60-minute evaluations and 30-minute follow-up appointments. You will deliver patient-centered treatment, build meaningful patient relationships, and help patients recover function through thoughtful, hands-on outpatient rehabilitation. You will also have opportunities to collaborate with Physical Therapists at nearby clinic locations.\n\nCompensation is $45–$55 per hour, based on experience. You will continue earning your hourly rate during patient cancellations. Benefits include employer coverage of approximately 80% of employee health, dental, and vision insurance premiums with three plan options; a retirement plan with up to a 3% employer match; tenure-based PTO, sick leave, and paid holidays; approximately $1,000 annually for continuing education; and employer-paid malpractice insurance.\n\nCandidates need a degree in Physical Therapy from an accredited program and an active Oregon PT license, or eligibility for Oregon licensure. Strong communication, clinical reasoning, and patient-care skills are essential, along with the ability to work independently while collaborating with other healthcare professionals.",
  },
  {
    title: "Physical Therapist or Physical Therapist Assistant — Outpatient Orthopedics & Sports Medicine",
    slug: "physical-therapist-physical-therapist-assistant-rowlett-tx",
    professionLabel: "Physical Therapist or Physical Therapist Assistant",
    setting: "outpatient-rehab",
    city: "Rowlett",
    state: "TX",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-11-16",
    salary: { min: 78000, max: 90000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a busy, well-established outpatient orthopedic and sports rehabilitation clinic in Rowlett, Texas that is seeking a full-time Physical Therapist or Physical Therapist Assistant. This is an excellent opportunity for a clinician who enjoys sports medicine, manual therapy, strength training, and helping patients return to peak physical performance.\n\nYou will treat a diverse orthopedic and sports medicine caseload, including competitive athletes, patients recovering from sports injuries, shoulder and knee injuries, postoperative orthopedic conditions, spine-related conditions, chronic pain, and patients preparing for or recovering from bariatric surgery. Treatment combines manual therapy, therapeutic exercise, progressive strengthening, and modalities using established, evidence-informed clinical protocols.\n\nThe practice offers a highly active, gym-style treatment environment with extensive exercise and strengthening equipment. Its owner is a former competitive bodybuilder with deep expertise in exercise equipment, biomechanics, and rehabilitation programming. Treatment sessions are typically about one hour, and the role includes direct hands-on clinical mentorship and guidance from the experienced practice owner.\n\nCompensation is $90,000 annually for Physical Therapists and $78,000 annually for Physical Therapist Assistants. Benefits include 100% employer-paid Blue Cross Blue Shield PPO medical insurance, three weeks of PTO consisting of two weeks of vacation plus five sick or personal days, CEU reimbursement, paid license renewals, and potential support for specialty certifications. Performance-based bonuses may be available depending on quarterly profitability.\n\nThe current schedule includes three longer days and two half-days. Candidates need current Texas PT or PTA licensure, or eligibility for Texas licensure. Previous outpatient orthopedic or sports rehabilitation experience is preferred. Strong manual therapy, therapeutic exercise, gym-equipment, communication, and teamwork skills are important for success in this role.",
  },
  {
    title: "Physical Therapist or Physical Therapist Assistant — Outpatient Rehabilitation",
    slug: "physical-therapist-physical-therapist-assistant-ellicott-city-md",
    professionLabel: "Physical Therapist or Physical Therapist Assistant",
    setting: "outpatient-rehab",
    city: "Ellicott City",
    state: "MD",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-11-03",
    salary: { min: 35, max: 50, unit: "HOUR" },
    description:
      "APT Recruiting is representing an established, independently owned outpatient physical therapy practice in Ellicott City, Maryland that is seeking a Physical Therapist (PT/DPT) or Physical Therapist Assistant (PTA). This opportunity is ideal for a clinician who values personalized care, hands-on treatment, clinical collaboration, and room to grow. Both full-time and part-time schedules are available.\n\nThe practice has served its community for more than 15 years and operates two locations in Ellicott City. You will join a close-knit team of approximately 10 PTs and PTAs and work with a diverse patient population across the lifespan. Orthopedic rehabilitation makes up at least half of the caseload, with additional opportunities in sports and athletic rehabilitation, neurologic rehabilitation, pediatric therapy, vestibular and balance disorders, TMJ dysfunction, women's health, and general musculoskeletal care.\n\nYou will provide individualized evaluations and evidence-based rehabilitation, deliver hands-on treatment and therapeutic exercise, collaborate with experienced therapists and clinical support staff, and work with a dedicated therapy aide. The typical schedule is approximately two patient visits per hour, with 60-minute evaluations. The practice uses WebPT for documentation and provides an additional 30 minutes of documentation time when needed; front-desk staff support scheduling and administrative work so clinicians can focus on patient care.\n\nCompensation is $40–$50 per hour for Physical Therapists and $35–$40 per hour for Physical Therapist Assistants, based on experience. The role includes a sign-on bonus, performance-based bonus opportunities, annual raises, 12–18 days of PTO for eligible employees plus paid holidays, health-insurance premium contributions, a 401(k) with up to a 3% employer match, $1,500 annually toward continuing education, and licensure-renewal assistance.\n\nSchedules range from approximately 20–40 hours per week, depending on the position and clinician preference; four 10-hour shifts may be considered. The practice has approximately one Saturday shift per month, with no Sundays, on-call responsibility, or holiday coverage. Candidates need Maryland PT or PTA licensure, or eligibility for licensure. New graduates are welcome and can receive an assigned mentor, approximately one hour of dedicated weekly mentoring, and ongoing clinical guidance. Experienced clinicians are encouraged to pursue specialty training, mentorship, and future clinical leadership.",
  },
  {
    title: "Audiologist (Au.D.) — ENT Practice",
    slug: "audiologist-ent-practice-tampa-bay-fl",
    profession: "aud",
    settingLabel: "ENT practice",
    city: "Tampa Bay Area",
    state: "FL",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-29",
    salary: { min: 80000, max: 95000, unit: "YEAR" },
    description:
      "APT Recruiting is representing an established, growing ENT practice in the Tampa Bay area that is seeking an Audiologist (Au.D.) to join its experienced, collaborative team. This opportunity is open to both new graduates and experienced Audiologists seeking competitive compensation, clinical flexibility, and a healthy work-life balance. Full-time and part-time schedules are available.\n\nYou will provide comprehensive audiologic evaluations and diagnostic testing, along with hearing-aid evaluations, consultations, fittings, and follow-up care based on your clinical interests. You will work closely with ENT physicians, advanced practice providers, and other clinicians to coordinate individualized, high-quality hearing healthcare. Audiologists who prefer to focus primarily on diagnostics are encouraged to apply.\n\nBase salary is $80,000–$95,000 annually, based on experience, plus monthly hearing-aid dispensing commission potential of approximately $1,500–$5,000 or more. Benefits include comprehensive health insurance, a 401(k) employer contribution of approximately 9.6% after one year, three weeks of paid vacation plus federal holidays, three additional CME days and an educational stipend. The typical schedule is Monday through Friday, 8:30 a.m.–5:00 p.m., with no weekends, holidays, or on-call responsibilities.\n\nThe role is based in the Tampa Bay area, with clinic assignments guided by the candidate's location and preferences. Some travel between nearby clinic locations may be needed, but there is no travel between offices during the workday. Candidates need a Doctor of Audiology degree or equivalent qualifying degree, Florida audiology licensure or eligibility, strong diagnostic skills, and a patient-centered, collaborative approach.",
  },
  {
    title: "Physical Therapist — Concierge Healthcare & Sports Performance",
    slug: "physical-therapist-concierge-healthcare-northbrook-il",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Northbrook",
    state: "IL",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-29",
    salary: { min: 85000, max: 95000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a growing concierge-style healthcare practice in Northbrook, Illinois that is seeking a full-time Physical Therapist. This is a distinctive outpatient opportunity for a PT who enjoys orthopedic rehabilitation, fitness, sports performance, preventive medicine, and helping patients build lifelong health. The practice provides personalized, white-glove service in a collaborative, interdisciplinary setting and is launching a new Northbrook location.\n\nYour work will be split between executive health and performance assessments and one-on-one outpatient physical therapy. As the movement and exercise specialist on an interdisciplinary team, you will assess strength, mobility, cardiovascular fitness, body composition, and exercise needs to support wellness and injury prevention. You will also provide individualized orthopedic rehabilitation, manual therapy, exercise prescription, and return-to-activity programming for motivated, health-conscious patients. The clinic includes private treatment rooms and a fully equipped fitness space.\n\nCompensation is $85,000–$95,000 annually, negotiable based on experience, with performance-bonus potential. Benefits include 20 days of PTO plus paid holidays; medical, dental, vision, life, short- and long-term disability insurance; a 401(k) with up to a 3% employer match; $500 annually toward continuing education and specialty certifications; and paid license renewals. Sessions are dedicated 60-minute visits in a low-volume, cash-pay setting.\n\nThis is a full-time, approximately 40-hour-per-week Monday–Friday position. Onboarding and training are expected to begin at a Chicago-area location in January 2027, followed by a transition to the new Northbrook clinic beginning in March 2027. Candidates need a master's or doctoral degree in Physical Therapy; strong orthopedic assessment, manual therapy, and exercise-prescription skills; experience with musculoskeletal and postoperative conditions; and confidence working independently. Sports medicine, return-to-sport, running rehabilitation, strength and conditioning, OCS, CSCS, COMT, dry needling, or blood-flow-restriction training are valued but not required.",
  },
  {
    title: "Physical Therapist (DPT) — Outpatient Orthopedics & Sports Medicine",
    slug: "physical-therapist-dpt-pasadena-ca",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Pasadena",
    state: "CA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-27",
    salary: { min: 93600, max: 114400, unit: "YEAR" },
    description:
      "APT Recruiting is representing an established outpatient physical therapy clinic in Pasadena, California that is seeking a full-time Doctor of Physical Therapy (DPT). This is a strong fit for a Physical Therapist who values mentorship, professional development, and quality patient care in a collaborative setting. New graduates are encouraged to apply, as are experienced PTs seeking continued clinical growth.\n\nYou will treat a diverse outpatient caseload of orthopedic conditions, sports injuries, and pre- and post-operative rehabilitation patients. The clinic serves recreational athletes, student athletes, and other orthopedic patients, giving you the opportunity to deliver thoughtful, individualized care across a broad range of needs.\n\nThis full-time, 40-hour-per-week role offers flexible scheduling. The clinic is open Monday through Saturday, with options designed to accommodate your scheduling preferences. Each Physical Therapist is assigned a full-time aide to support patient care, and you will work alongside experienced DPTs in a collaborative, learning-focused environment with an established residency program.\n\nCompensation is approximately $93,600–$114,400 annually, based on experience. Benefits include hourly pay that is not tied to productivity or visit volume, medical, dental, and vision insurance options, a 401(k) with up to a 5% employer match, two weeks of PTO plus one week of sick leave, approximately six paid holidays, license-renewal support, and $1,000 annually toward continuing education and specialty certifications. The clinic uses WebPT with Comprehend AI-assisted documentation to help streamline notes.\n\nCandidates need a Doctor of Physical Therapy degree and an active California PT license, or eligibility for California licensure. Strong communication and patient-care skills, a passion for orthopedic rehabilitation and teamwork, and a commitment to continued learning are essential.",
  },
  {
    title: "Pulmonary & Critical Care Physician (MD/DO)",
    slug: "pulmonary-critical-care-physician-dothan-al",
    professionLabel: "Pulmonary & Critical Care Physician",
    settingLabel: "Inpatient & outpatient specialty care",
    city: "Dothan",
    state: "AL",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-27",
    salary: { min: 350000, max: 700000, unit: "YEAR" },
    description:
      "APT Recruiting is representing an established and expanding regional healthcare system in Dothan, Alabama that is seeking a Board-Certified or Board-Eligible Pulmonary & Critical Care Physician (MD/DO). This full-time opportunity combines high-acuity inpatient critical care medicine with outpatient pulmonary services, supported by advanced hospital resources, a strong referral network, and a collaborative medical team.\n\nYou will provide comprehensive pulmonary and critical care services, including ICU management and consultations, diagnosis and treatment of complex pulmonary conditions, outpatient evaluations and follow-up care, bronchoscopy and other pulmonary and critical care procedures, and individualized, evidence-based treatment plans for acute and chronic respiratory conditions. The role also offers opportunities to contribute to quality-improvement and patient-safety initiatives and to support resident and medical-student mentorship.\n\nThe position offers annual compensation of $350,000–$700,000, depending on experience, training, and compensation structure, with additional RVU-based productivity incentives. Qualified candidates may receive a sign-on bonus, relocation assistance, covered interview expenses, and potential student-loan repayment. The comprehensive benefits package includes medical, dental, and vision insurance, employer retirement contributions, malpractice coverage with tail coverage, paid time off, CME support, and opportunities for leadership, mentorship, and academic involvement.\n\nCandidates need an MD or DO degree from an accredited medical school, Board Certification or Board Eligibility in Pulmonary Disease and Critical Care Medicine, and eligibility for Alabama medical licensure. Strong clinical judgment, procedural competency, excellent communication, multidisciplinary collaboration, and a commitment to compassionate, patient-centered, evidence-based care are essential. Dothan offers the affordability, family-friendly community, outdoor recreation, and regional access of southeast Alabama's Wiregrass area.",
  },
  {
    title: "Physical Therapist — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedics-salt-lake-city-ut",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Salt Lake City",
    state: "UT",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 95000, max: 115000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential outpatient rehabilitation practice in Salt Lake City, UT that is seeking a Physical Therapist. The practice specializes in individualized orthopedic and work-injury rehabilitation, with a strong emphasis on hands-on care, clinical collaboration, and meaningful patient outcomes rather than high-volume productivity.\n\nYou will evaluate and treat a broad range of acute and chronic musculoskeletal conditions using manual therapy, therapeutic exercise, strengthening, and functional rehabilitation. Patient care is exclusively one-on-one: treatment sessions are 60 minutes, evaluations typically range from 30–90 minutes, and there is no double-booking or overlap. You will collaborate with medical providers and other clinical team members, educate patients on recovery and injury prevention, and supervise or partner with PTAs when appropriate.\n\nFull-time and part-time options are available. The standard schedule is Monday–Thursday, creating a four-day workweek with Fridays and weekends off. Part-time schedules can be highly flexible—even as little as one day per week—making this a strong fit whether you are seeking a primary role or additional income.\n\nFull-time compensation is $95,000–$115,000 annually, based on experience. Part-time pay is $45–$60 per hour. The role includes annual compensation increases, additional bonus opportunities, a 401(k) with up to a 4% employer match, separate holiday benefits, negotiable PTO for full-time clinicians, and potential continuing-education reimbursement. Compensation remains consistent when patients cancel or do not attend.\n\nCandidates need active PT licensure in Utah, or eligibility for licensure. New graduates and experienced therapists are encouraged to apply. The ideal clinician has strong assessment and treatment-planning skills, communicates clearly, enjoys hands-on outpatient care, and thrives in a collaborative, patient-centered environment.",
  },
  {
    title: "Physical Therapist — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedics-st-george-ut",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "St. George",
    state: "UT",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 95000, max: 115000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential outpatient rehabilitation practice in St. George, UT that is seeking a Physical Therapist. The practice specializes in individualized orthopedic and work-injury rehabilitation, with a strong emphasis on hands-on care, clinical collaboration, and meaningful patient outcomes rather than high-volume productivity.\n\nYou will evaluate and treat a broad range of acute and chronic musculoskeletal conditions using manual therapy, therapeutic exercise, strengthening, and functional rehabilitation. Patient care is exclusively one-on-one: treatment sessions are 60 minutes, evaluations typically range from 30–90 minutes, and there is no double-booking or overlap. You will collaborate with medical providers and other clinical team members, educate patients on recovery and injury prevention, and supervise or partner with PTAs when appropriate.\n\nFull-time and part-time options are available. The standard schedule is Monday–Thursday, creating a four-day workweek with Fridays and weekends off. Part-time schedules can be highly flexible—even as little as one day per week—making this a strong fit whether you are seeking a primary role or additional income.\n\nFull-time compensation is $95,000–$115,000 annually, based on experience. Part-time pay is $45–$60 per hour. The role includes annual compensation increases, additional bonus opportunities, a 401(k) with up to a 4% employer match, separate holiday benefits, negotiable PTO for full-time clinicians, and potential continuing-education reimbursement. Compensation remains consistent when patients cancel or do not attend.\n\nCandidates need active PT licensure in Utah, or eligibility for licensure. New graduates and experienced therapists are encouraged to apply. The ideal clinician has strong assessment and treatment-planning skills, communicates clearly, enjoys hands-on outpatient care, and thrives in a collaborative, patient-centered environment.",
  },
  {
    title: "Physical Therapist — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedics-reno-nv",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Reno",
    state: "NV",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 95000, max: 115000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential outpatient rehabilitation practice in Reno, NV that is seeking a Physical Therapist. This is an upcoming clinic opportunity for a clinician interested in helping establish PT services in a growing market. The practice specializes in individualized orthopedic and work-injury rehabilitation, with a strong emphasis on hands-on care, clinical collaboration, and meaningful patient outcomes rather than high-volume productivity.\n\nYou will evaluate and treat a broad range of acute and chronic musculoskeletal conditions using manual therapy, therapeutic exercise, strengthening, and functional rehabilitation. Patient care is exclusively one-on-one: treatment sessions are 60 minutes, evaluations typically range from 30–90 minutes, and there is no double-booking or overlap. You will collaborate with medical providers and other clinical team members, educate patients on recovery and injury prevention, and supervise or partner with PTAs when appropriate.\n\nFull-time and part-time options are available. The standard schedule is Monday–Thursday, creating a four-day workweek with Fridays and weekends off. Part-time schedules can be highly flexible—even as little as one day per week—making this a strong fit whether you are seeking a primary role or additional income.\n\nFull-time compensation is $95,000–$115,000 annually, based on experience. Part-time pay is $45–$60 per hour. The role includes annual compensation increases, additional bonus opportunities, a 401(k) with up to a 4% employer match, separate holiday benefits, negotiable PTO for full-time clinicians, and potential continuing-education reimbursement. Compensation remains consistent when patients cancel or do not attend.\n\nCandidates need active PT licensure in Nevada, or eligibility for licensure. New graduates and experienced therapists are encouraged to apply. The ideal clinician has strong assessment and treatment-planning skills, communicates clearly, enjoys hands-on outpatient care, and thrives in a collaborative, patient-centered environment.",
  },
  {
    title: "Pediatric Speech-Language Pathologist (SLP) / SLPA",
    slug: "pediatric-speech-language-pathologist-kansas-city-ks",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Kansas City",
    state: "KS",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 80000, max: 130000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential pediatric therapy practice in the Kansas City, Kansas metro area that is seeking a Speech-Language Pathologist or Speech-Language Pathology Assistant. This is an excellent opportunity for a pediatric clinician who values flexibility, individualized care, and the ability to join an established caseload.\n\nYou will provide one-on-one speech-language therapy for children ages 3–6, including many children with autism spectrum disorder and developmental needs. Care includes 30–60-minute treatment sessions, approximately 90-minute evaluations, and close collaboration with a multidisciplinary pediatric team. You will manage your daily caseload within clinic hours and deliver thoughtful, child-centered intervention.\n\nBoth full-time and part-time schedules are available, with the freedom to choose your hours, shape daily patient volume, and align your caseload with your professional and income goals. The clinic operates weekdays with no weekend requirement, and streamlined systems are designed to reduce unnecessary documentation burden.\n\nCompensation is $80,000–$130,000+ annually, depending on schedule, experience, and caseload. The role also offers annual compensation increases, ongoing professional development, and potential leadership opportunities as the program expands.\n\nCandidates need Kansas SLP licensure, or eligibility for licensure; qualified SLPAs are also welcome. The ideal clinician has an interest in pediatric care, is comfortable supporting children with autism, communicates clearly, collaborates well, and is committed to individualized, family-centered therapy.",
  },
  {
    title: "Pediatric Speech-Language Pathologist",
    slug: "pediatric-speech-language-pathologist-yulee-fl",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Yulee",
    state: "FL",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 50, max: 50, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential pediatric therapy practice in Yulee, Florida that is seeking a dedicated Speech-Language Pathologist. This is an excellent opportunity for a clinician who is passionate about pediatric care and wants a stable, collaborative environment with clinical autonomy and a genuine focus on work-life balance.\n\nYou will provide individualized speech-language services to children and work alongside an interdisciplinary therapy team to support meaningful progress for patients and their families. Pediatric and early-intervention experience is preferred, and the ideal candidate communicates clearly, collaborates well, and brings a compassionate, family-centered approach to care.\n\nThe practice uses a one-on-one care model with a consistent caseload and strong attendance. Full-time is defined as 36 hours per week, typically Monday–Thursday from 8:00 AM to 5:30 PM with a 30-minute lunch. Clinicians may choose an additional Friday morning shift to reach 40 hours, creating flexibility around the schedule that best supports their life and practice.\n\nThe role includes a $100 weekly documentation stipend and paid time designated for preparing treatment spaces, so important clinical work is recognized beyond direct patient visits. Benefits include a 401(k) with employer match, a $200 annual CEU credit, and license reimbursement.\n\nCandidates need a master's degree in Speech-Language Pathology and active Florida SLP licensure. This is a strong fit for an SLP who wants to grow in a supportive pediatric setting while providing quality, relationship-centered care.",
  },
  {
    title: "Occupational Therapist or Physical Therapist — Manual Therapy",
    slug: "occupational-therapist-physical-therapist-manual-therapy-keene-nh",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Keene",
    state: "NH",
    employmentType: ["PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 45, max: 60, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential specialized outpatient manual-therapy practice in Keene, New Hampshire that is seeking an Occupational Therapist or Physical Therapist. This part-time opportunity is ideal for a clinician who loves hands-on treatment and wants to step away from a rushed, high-volume setting in favor of individualized, quality-focused care.\n\nYou will provide one-on-one manual therapy and myofascial release treatment in private rooms, with 50–60-minute visits that give you the time to connect with patients and personalize care. Experience with myofascial release is welcomed but not required: clinicians with a genuine interest in developing these skills will receive hands-on mentorship and training from an experienced practitioner.\n\nThe position starts at approximately 20 hours per week with a flexible daytime and evening schedule, including a preference for one or two evenings weekly. There are no required weekends, and the role may grow into full-time employment as the caseload develops. You will work independently while collaborating with a small, supportive clinical team.\n\nCompensation is $45–$60 per hour based on experience and qualifications. Benefits include annual raises, license-renewal assistance, a 401(k) with employer match, and opportunities to earn CEUs through in-house training. Health and dental coverage are available for part-time staff with employee-paid premiums; clinicians who move into a qualifying full-time schedule receive an employer contribution plus PTO eligibility and additional continuing-education support.\n\nCandidates need OT or PT licensure in New Hampshire, or eligibility for licensure. Manual-therapy or myofascial-release experience is preferred, but newer therapists with strong hands-on skills and an eagerness to learn are encouraged to apply. The ideal clinician is comfortable working independently, values individualized patient care, and enjoys collaborating with a supportive team.",
  },
  {
    title: "Pediatric Occupational Therapist",
    slug: "pediatric-occupational-therapist-chandler-az",
    profession: "ot",
    setting: "outpatient-rehab",
    city: "Chandler",
    state: "AZ",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 90000, max: 115000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential, family-centered pediatric therapy practice in Chandler, Arizona that is seeking a full-time Occupational Therapist. This is a rare opportunity for a clinician who wants to make a meaningful difference for children while enjoying realistic productivity expectations, paid time for nonclinical work, and a real voice in an expanding OT service.\n\nYou will provide engaging, individualized occupational therapy for children and adolescents with needs that may include autism spectrum disorder, developmental challenges, and functional skill development. Services are delivered primarily in an outpatient setting, with occasional community-based school visits. You will collaborate with families and fellow therapists to support each child's progress and create thoughtful, individualized plans of care.\n\nThe role is intentionally designed around sustainable practice: only 50% productivity is expected, or about 20 hours of direct patient care each week. The remaining time is paid and reserved for documentation, treatment planning, care coordination, and program-building work—so you can focus on quality without a packed back-to-back schedule.\n\nCompensation is $90,000–$115,000 annually, negotiable based on experience. Benefits include health, dental, and vision insurance; a 401(k); paid holidays; PTO and additional sick time; paid CEUs; license-renewal support; professional training; and opportunities for specialty certification. The schedule is primarily Monday–Friday, with potential for a four-day workweek or another flexible arrangement.\n\nCandidates need Arizona OT licensure, or eligibility for licensure. Pediatric experience is preferred, but confident, motivated new graduates are encouraged to apply. The ideal clinician is a clear communicator, works well with children and families, takes initiative, and is excited to help grow a patient-centered pediatric OT program.",
  },
  {
    title: "Speech-Language Pathologist / Clinical Fellow",
    slug: "speech-language-pathologist-clinical-fellow-batesville-ar",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Batesville",
    state: "AR",
    employmentType: ["FULL_TIME", "PART_TIME", "PER_DIEM", "CONTRACTOR"],
    datePosted: "2026-10-22",
    salary: { min: 45, max: 69, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential pediatric early-intervention and developmental day-treatment program in Batesville, Arkansas that is seeking Speech-Language Pathologists and Clinical Fellows. This distinctive setting combines individualized therapy with a preschool-style environment, giving clinicians the opportunity to support children throughout meaningful daily routines instead of relying solely on traditional appointment-based care.\n\nYou will provide evidence-based pediatric speech-language services for children with developmental delays and complex communication needs. Clinical work may include receptive and expressive language, articulation and speech-sound disorders, AAC, feeding therapy, functional communication, and social participation. Treatment is primarily one-on-one and can be integrated into classroom activities and natural daily environments, helping skills carry over beyond the therapy room.\n\nThe care model is relationship-centered and neuroaffirming, with an emphasis on sensory integration, understanding the reasons behind behavior, and adapting the environment to support each child. You will collaborate with caregivers, educators, nurses, and fellow rehabilitation professionals while retaining the clinical reasoning and flexibility to tailor interventions to individual needs.\n\nCompensation is $45–$69 per billable-hour equivalent, based on pediatric experience, selected weekly billable-hours target, and annual work schedule. Additional evaluation pay, productivity bonuses, a potential sign-on bonus, and individualized relocation assistance may be available. Eligible full-time clinicians receive employer-subsidized medical coverage, optional dental and vision insurance, elective life and disability benefits, professional liability coverage, license-renewal reimbursement, and continuing-education support.\n\nThe weekday schedule is flexible, with full-time, part-time, PRN, and contract options available and no weekend requirement. Clinicians have input into their daily hours, billable-hours target, and annual work schedule, with possible condensed-workweek arrangements. Salaried clinicians maintain established pay during patient absences, subject to agreed productivity expectations.\n\nCandidates need a master's degree in Speech-Language Pathology or Communication Sciences and Disorders and active Arkansas licensure, or eligibility for licensure. Pediatric experience is preferred, particularly with developmental disabilities, autism, feeding, AAC, or early intervention. New graduates and Clinical Fellows are welcome: experienced SLPs provide supervision, mentorship, and clinical support. This is an excellent fit for a compassionate, collaborative clinician who wants to grow in pediatric practice while making a tangible difference for children and families.",
  },
  {
    title: "Pediatric Speech-Language Pathologist",
    slug: "pediatric-speech-language-pathologist-pelham-al",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Pelham",
    state: "AL",
    employmentType: ["FULL_TIME", "CONTRACTOR"],
    datePosted: "2026-10-22",
    salary: { min: 65000, max: 70000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential pediatric outpatient therapy practice in the Birmingham area that is seeking an experienced Speech-Language Pathologist. This role is a rewarding fit for an SLP who values individualized care, meaningful family relationships, clinical independence, and a stable, supportive setting. Full-time W-2 employment is preferred, with contract consideration for the right clinician.\n\nYou will conduct comprehensive pediatric speech-language evaluations, create evidence-based treatment plans, provide intervention for speech, language, and communication needs, monitor progress, and partner with caregivers to help children reach functional goals. Treatment is entirely one-on-one, with no co-treatment, so each child receives your full attention.\n\nThe practice offers a predictable weekday schedule with no weekends, including an early Friday finish. A typical day is capped at 12 patients, with 30-minute visits, built-in breaks, and 60–90-minute evaluations. Dedicated documentation time is scheduled each week, and salaried clinicians receive consistent pay when patients cancel or caseloads fluctuate. Administrative staff handle scheduling, insurance verification, and authorizations, letting you focus on clinical care.\n\nCompensation starts at $65,000–$70,000+ annually depending on experience, with a substantial sign-on bonus available for qualified candidates. Eligible salaried employees receive medical, dental, and vision coverage with an employer premium contribution; a retirement plan with employer match; employer-paid life and disability insurance; generous vacation and sick leave; paid holidays and seasonal closure time; CEU support and professional-development days; licensure and ASHA reimbursement; and resources for specialty training and therapy materials.\n\nCandidates need a master's degree in Speech-Language Pathology, active Alabama SLP licensure, and pediatric SLP experience. The ideal clinician brings strong clinical reasoning, communicates warmly with children and families, works independently, and contributes positively to a collaborative team.",
  },
  {
    title: "Physical Therapist — Outpatient Orthopedics",
    slug: "physical-therapist-outpatient-orthopedics-mountlake-terrace-wa",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Mountlake Terrace",
    state: "WA",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 88000, max: 110000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential outpatient orthopedic practice in the North Seattle area that is seeking a Physical Therapist. This opportunity is designed for a clinician who wants exceptional patient care, clinical autonomy, and a sustainable workweek without double-booking or high-volume productivity pressure. Full-time is preferred, with part-time consideration for the right candidate.\n\nYou will evaluate and treat primarily active adult patients with musculoskeletal injuries and orthopedic conditions. Your work will include individualized treatment planning, manual therapy, therapeutic exercise, strength training, functional movement, patient education, and progress monitoring. Visits are one-on-one, including 45-minute evaluations and treatment sessions, so you can focus fully on each patient and their functional goals.\n\nThe preferred schedule is four 10-hour days, with a consistent weekday off; alternative eight-hour shifts may be considered. Each 10-hour day includes a full hour of paid administrative and documentation time, and dedicated administrative staff manage scheduling, insurance verification, and authorizations.\n\nCompensation is $88,000–$110,000 annually based on experience, plus a $2,000 sign-on bonus and quarterly productivity-bonus opportunities of up to $6,000 annually. Benefits include medical, dental, and vision insurance; a 401(k) with up to a 3.5% employer match; paid vacation and sick leave; employer-paid license renewal; unlimited director-approved continuing education; a professional education platform subscription; and financial support for approved specialty certifications, including a bonus for certifications earned during employment.\n\nNew graduates will receive a gradual caseload ramp-up, weekly mentorship, monthly group mentoring, and guidance from experienced clinicians. Experienced PTs will have the autonomy to practice independently, opportunities to mentor others, support for advanced training, and potential pathways into clinic leadership. Candidates need a DPT or master's degree in Physical Therapy and current Washington licensure, or eligibility for licensure. Dry-needling experience is welcome but not required.",
  },
  {
    title: "Remote Speech-Language Pathologist",
    slug: "remote-speech-language-pathologist-texas",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Remote",
    state: "TX",
    remote: true,
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 45, max: 55, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential, fully virtual specialty practice that is seeking an experienced Speech-Language Pathologist licensed in Texas. This W-2, work-from-home opportunity is ideal for a clinically curious SLP who wants to provide highly individualized care while deepening expertise in orofacial myofunctional, oral-motor, feeding, and airway-focused therapy.\n\nYour work may include orofacial myofunctional therapy; oral-motor and feeding therapy; speech treatment; tongue-tie, breathing, and airway-related concerns; TMJ-related needs; sleep and airway health; and early-intervention care. You will use your knowledge of anatomy, physiology, and muscle function to develop thoughtful treatment plans and help patients and families understand the reasoning behind recommendations.\n\nThe practice offers true remote flexibility alongside strong clinical support: weekly team meetings for case collaboration, extensive digital treatment resources, AI-assisted documentation, and the autonomy to apply your clinical judgment. Paid onboarding, observation, and documentation time help you get established and keep your focus on patient care.\n\nCompensation is $45–$55 per hour, based on experience, plus a $2,000 sign-on bonus for full-time clinicians. You will be paid for scheduled time when patients cancel or do not attend. Benefits include PTO, a $200 monthly wellness stipend, up to $1,000 per year in CEU reimbursement, paid state licenses and renewals, and financial support for approved specialty certifications.\n\nCandidates need Texas SLP licensure, or eligibility for licensure, as well as experience in orofacial myofunctional and oral-motor/feeding therapy. The ideal clinician is a clear communicator, independent and dependable, comfortable with remote technology, and interested in a long-term role with a growing specialty practice. Multi-state licensure is a plus.",
  },
  {
    title: "Pediatric Occupational Therapist",
    slug: "pediatric-occupational-therapist-tumwater-wa",
    profession: "ot",
    setting: "outpatient-rehab",
    city: "Tumwater",
    state: "WA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 50, max: 65, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential outpatient pediatric therapy practice in Tumwater, Washington that is seeking a full-time Occupational Therapist. This is a thoughtful, clinician-centered opportunity for a pediatric OT who wants exceptional support, flexibility, and the time to provide meaningful care to children and their families.\n\nYou will deliver individualized occupational therapy for children from birth through age 21, with occasional adult care. Your caseload may include autism spectrum disorder, ADHD, sensory-processing needs, fine-motor and developmental delays, visual-motor concerns, and functional-skill development. You will work in a well-equipped treatment environment and collaborate with experienced OT and speech-language pathology colleagues, including interdisciplinary co-treatment when it benefits the child.\n\nThe schedule is built for genuine work-life balance. This is a 40-hour role with the option of four 10-hour days, five 8-hour days, or another mutually agreeable arrangement. Documentation time and special-project time are intentionally built into the schedule, and hourly pay is guaranteed even when a patient cancels or does not attend.\n\nCompensation is $50–$65 per hour ($104,000–$135,200 annually based on a full-time schedule), plus productivity-bonus opportunities. Benefits include employer coverage of 90% of health-insurance premiums, dental and vision insurance, a 401(k), PTO that grows with tenure, continuing-education assistance, and support for professional-license renewals.\n\nApplicants need current Washington OT licensure, or eligibility for licensure, along with pediatric therapy experience. Both seasoned clinicians and new graduate pediatric OTs are encouraged to apply. The ideal candidate is a clear communicator, collaborates well with families and teammates, and is excited to bring creativity and clinical expertise to a quality-first pediatric setting.",
  },
  {
    title: "Physical Therapist — Orthopedic & Injury Rehabilitation",
    slug: "physical-therapist-orthopedic-injury-rehabilitation-colorado",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Thornton & Fort Collins",
    state: "CO",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 130000, max: 150000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential, quality-focused outpatient rehabilitation practice in Colorado that is seeking a full-time Physical Therapist. This is a multi-site opportunity serving the Thornton and Fort Collins areas for a clinician who wants to pair high-level compensation with individualized, hands-on patient care.\n\nYou will treat patients with orthopedic and injury-related conditions, including spine and neck injuries, shoulder concerns, joint and soft-tissue injuries, pain, mobility limitations, and other musculoskeletal needs. Care may include manual therapy, therapeutic exercise, strengthening and stabilization, mobility and range-of-motion restoration, dry needling, shockwave therapy, and blood-flow-restriction therapy.\n\nThe practice is built around a one-on-one, patient-first care model: evaluations are approximately 60 minutes and follow-up visits are typically 30–40 minutes. You will have the clinical autonomy and pace to build strong patient relationships, deliver thoughtful treatment plans, and focus on meaningful functional outcomes rather than high-volume scheduling.\n\nCandidates need a DPT or master’s degree in Physical Therapy and current Colorado PT licensure, or eligibility for licensure. The ideal clinician is confident practicing independently, communicates clearly, and brings orthopedic, sports medicine, or injury-rehabilitation experience. Familiarity with dry needling, shockwave therapy, or BFR is especially valued.\n\nCompensation is $130,000–$150,000 annually, plus a full benefits package. This is an excellent next step for a PT looking for a polished outpatient setting, advanced treatment options, and the space to deliver personal, high-quality care.",
  },
  {
    title: "Certified Hand Therapist (OT or PT)",
    slug: "certified-hand-therapist-salem-or",
    profession: "ot",
    setting: "outpatient-rehab",
    city: "Salem",
    state: "OR",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 60, max: 68, unit: "HOUR" },
    description:
      "APT Recruiting is representing a confidential outpatient hand therapy practice in Salem, Oregon that is seeking a Certified Hand Therapist (CHT). This full-time, Monday–Friday role is open to an Occupational Therapist or Physical Therapist with CHT certification who wants to provide individualized, one-on-one care for patients with upper-extremity conditions.\n\nYou will evaluate and treat patients, build personalized treatment plans, collaborate with referring providers and fellow healthcare professionals, and contribute to a small, supportive clinical team. The practice offers a patient-centered environment, a strong referral base, and room for professional growth and future leadership.\n\nRequired qualifications include an active CHT credential and current OT or PT licensure, or eligibility for Oregon licensure. A qualifying master’s or doctoral degree is required. Two or more years of relevant clinical experience is preferred, along with sound clinical reasoning, clear communication, and the ability to practice independently.\n\nCompensation is $60–$68 per hour ($124,000–$141,440 annually, based on a full-time schedule), plus a sign-on bonus. Benefits include medical, dental and vision coverage; a monthly employer health-insurance contribution; 120 hours of annual paid time off; paid holidays; a 401(k) with up to a 4% employer match; a $2,500 continuing-education allowance; license-renewal support; and wellness benefits.",
  },
  {
    title: "Senior Physical Therapist",
    slug: "senior-physical-therapist-woodbridge-va",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Woodbridge",
    state: "VA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-08-31",
    salary: { min: 90000, max: 110000, unit: "YEAR" },
    description:
      "A new outpatient physical therapy clinic in Woodbridge, VA is seeking a motivated Physical Therapist to join its founding clinical team. This is an opportunity to help build and shape a practice from the ground up while enjoying clinical autonomy, individualized patient care, and a low-volume treatment model focused on quality rather than productivity.\n\nThe position offers $90,000–$110,000 in salary, up to $6,000 in bonus potential, benefits, paid continuing education, AI-assisted documentation, paid documentation time, no weekends, and opportunities for future leadership and specialty training. Full-time is preferred, with part-time and a four-day, 10-hour schedule potentially available for the right candidate.",
  },
  {
    title: "Entry-Level Physical Therapist",
    slug: "entry-level-physical-therapist-houston-tx",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Houston",
    state: "TX",
    employmentType: ["FULL_TIME"],
    datePosted: "",
    salary: { min: 70000, max: 90000, unit: "YEAR" },
    hold: "Molly listed the opened date as 'Always Hiring'; JobPosting needs a real datePosted.",
    description:
      "Launch your physical therapy career with a well-established outpatient clinic in Houston, TX that has been providing exceptional patient care for over 20 years. This collaborative practice offers exposure to a diverse patient population, including young athletes, post-operative, VA, and geriatric patients, while providing access to specialized services such as aquatic and sports rehabilitation, pelvic floor therapy, vestibular rehabilitation, dry needling, FSTM, and orthopedic care.\n\nThe position offers competitive compensation with performance bonuses, an optional four-day workweek, continuing education support, medical, dental and vision insurance, 401(k) with employer match, paid time off, and meaningful mentorship and long-term career growth opportunities. This position is always hiring.",
  },
  {
    title: "Physical Therapist (DPT or PTA)",
    slug: "physical-therapist-framingham-ma",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Framingham",
    state: "MA",
    employmentType: ["FULL_TIME", "PART_TIME"],
    datePosted: "2026-07-01",
    salary: { min: 80000, max: 100000, unit: "YEAR" },
    description:
      "Join a thriving, patient-centered outpatient physical therapy practice in Framingham, MA that is growing its multidisciplinary team and investing in the long-term success of its clinicians. This practice offers one-on-one treatment sessions, dedicated paid documentation time, and a collaborative environment with opportunities to work across orthopedic and sports rehabilitation, vestibular and balance therapy, pelvic health, hand therapy, and wellness services for patients of all ages.\n\nThe position offers an $80,000–$100,000 salary, performance-based bonuses, annual merit raises, 15 days of PTO plus 11 paid holidays, 401(k) match, tuition reimbursement, medical and dental insurance, continuing education support, and opportunities for mentorship, professional development, and future leadership.",
  },
  {
    title: "Senior Physical Therapist",
    slug: "senior-physical-therapist-pearland-tx",
    profession: "pt",
    setting: "outpatient-rehab",
    city: "Pearland",
    state: "TX",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-08-31",
    salary: { min: 90000, max: 110000, unit: "YEAR" },
    description:
      "A new outpatient physical therapy clinic in Pearland, TX is seeking a motivated Physical Therapist to join its founding clinical team. This is an opportunity to help build and shape a practice from the ground up while enjoying clinical autonomy, individualized patient care, and a low-volume treatment model focused on quality rather than productivity.\n\nThe position offers $90,000–$110,000 in salary, up to $5,000 in bonus potential, AI-assisted documentation, paid documentation time, no weekends, and opportunities for future leadership and specialty training. Full-time is preferred, with part-time and per diem available for the right candidate.",
  },
  {
    title: "Speech-Language Pathologist",
    slug: "speech-language-pathologist-huntsville-tx",
    profession: "slp",
    setting: "outpatient-rehab",
    city: "Huntsville",
    state: "TX",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-08-19",
    salary: { min: 36, max: 57, unit: "HOUR" },
    description:
      "Join a privately owned pediatric speech therapy clinic in Huntsville, TX founded by two SLPs who understand firsthand what clinicians need to thrive in their careers. This full-time opportunity offers an exceptionally flexible schedule, allowing you to choose your own hours, including the option to work four 10-hour days, while providing individualized evaluations and therapy to pediatric clients and building meaningful relationships with children and their families.\n\nThe position offers $36–$57/hour ($74,880–$118,560 annually based on experience), health, dental and vision insurance, life insurance, PTO, retirement benefits, CEU support, professional growth opportunities, and a supportive team environment focused on quality patient care and clinician flexibility.",
  },
  {
    title: "Occupational Therapist — Hand & Upper Extremity Therapy",
    slug: "occupational-therapist-hand-upper-extremity-campbell-ca",
    profession: "ot",
    setting: "outpatient-rehab",
    city: "Campbell",
    state: "CA",
    employmentType: ["FULL_TIME"],
    datePosted: "2026-10-22",
    salary: { min: 104000, max: 128000, unit: "YEAR" },
    description:
      "APT Recruiting is representing a confidential, established specialty outpatient practice in Campbell, California that is seeking a full-time Occupational Therapist. This is a strong opportunity for an OT who wants to build a long-term career in hand therapy and complex upper-extremity rehabilitation while delivering individualized, high-quality care.\n\nYou will focus on shoulder, elbow, wrist, and hand rehabilitation in a specialty clinical environment. Care is primarily one-on-one, with no routine double-booking, giving you the time to apply sound clinical reasoning, build strong patient relationships, and develop thoughtful treatment plans.\n\nThe practice offers a collaborative learning environment with experienced hand-therapy colleagues, robust mentorship, and hands-on training for clinicians who want to deepen their expertise. This role is well suited to an OT who values both clinical growth and a team-oriented setting.\n\nCompensation is $104,000–$128,000 annually, based on experience and skills, with performance-based incentive opportunities. Benefits include medical, dental, and vision insurance; a 401(k) with employer match; paid holidays; PTO that grows with tenure; an annual continuing-education allowance of $1,000 or more; and support for licensure and professional memberships.\n\nCandidates need active California OT licensure. One or more years of hand-therapy experience is preferred, but motivated OTs with relevant fieldwork and a strong interest in hand and upper-extremity therapy are encouraged to apply. The ideal clinician is communicative, team-oriented, and eager to keep growing in this specialty.",
  }
];

export function liveJobs(today: string = new Date().toISOString().slice(0, 10)): Job[] {
  return JOBS.filter((j) => !j.hold && (!j.validThrough || j.validThrough >= today));
}

export function jobBySlug(slug: string): Job | undefined {
  return liveJobs().find((j) => j.slug === slug);
}

export function jobProfessionLabel(job: Job): string {
  return job.profession ? PROFESSIONS[job.profession].label : job.professionLabel ?? "Healthcare professional";
}

export function jobSettingLabel(job: Job): string {
  return job.setting ? SETTINGS[job.setting].label : job.settingLabel ?? "Healthcare";
}

export function jobLocationLabel(job: Job): string {
  return job.remote ? job.remoteLocationLabel ?? `Remote · ${job.state}` : `${job.city}, ${job.state}`;
}
