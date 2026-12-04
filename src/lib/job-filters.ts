import type { Job } from "@/lib/jobs";

export const DISCIPLINES = [
  ["pt", "Physical Therapist"],
  ["pta", "Physical Therapist Assistant"],
  ["ot", "Occupational Therapist"],
  ["ota", "Occupational Therapy Assistant"],
  ["slp", "Speech-Language Pathologist"],
  ["slpa", "Speech-Language Pathology Assistant"],
  ["aud", "Audiologist"],
  ["np", "Nurse Practitioner"],
  ["pa", "Physician Assistant"],
  ["physician", "Physician"],
  ["other", "Other"],
] as const;

export function jobDisciplines(job: Job): string[] {
  const text = `${job.title} ${job.professionLabel ?? ""}`;
  const matches: string[] = [];
  if (job.profession === "pt" || /physical therapist(?! assistant)|\bDPT\b|\bPT\b/i.test(text)) matches.push("pt");
  if (/physical therapist assistant|\bPTA\b/i.test(text)) matches.push("pta");
  if (job.profession === "ot" || /occupational therapist(?! assistant)|\bOT\b/i.test(text)) matches.push("ot");
  if (/occupational therap(?:ist|y) assistant|\b(?:OTA|COTA)\b/i.test(text)) matches.push("ota");
  if (job.profession === "slp" || /speech.language pathologist(?! assistant)|\bSLP\b/i.test(text)) matches.push("slp");
  if (/speech.language patholog(?:ist|y) assistant|\bSLPA\b/i.test(text)) matches.push("slpa");
  if (job.profession === "aud" || /audiologist|\bAu\.?D\.?\b/i.test(text)) matches.push("aud");
  if (/nurse practitioner|\bNP\b/i.test(text)) matches.push("np");
  if (/physician assistant|\bPA\b/i.test(text)) matches.push("pa");
  if (/physician(?! assistant)|\bMD\b|\bDO\b/i.test(text)) matches.push("physician");
  return matches.length ? matches : ["other"];
}
