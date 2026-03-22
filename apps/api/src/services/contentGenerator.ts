import { candidateProfile } from "../lib/candidateProfile.js";
import { createStructuredCompletion } from "./openai.js";

type GeneratedContent = {
  coverLetter: string;
  whyThisRole: string;
  aboutYou: string;
};

export async function generateApplicationContent(job: {
  title: string;
  company: string;
  description: string;
}) {
  const prompt = `
Generate concise, job-specific content for an application.
Candidate roles: ${candidateProfile.targetRoles.join(", ")}
Candidate skills: ${candidateProfile.skills.join(", ")}
Projects: ${candidateProfile.projects.map((project) => `${project.name}: ${project.summary}`).join(" | ")}

Job title: ${job.title}
Company: ${job.company}
Description:
${job.description}
`.trim();

  const aiContent = await createStructuredCompletion<GeneratedContent>(prompt, {
    type: "object",
    additionalProperties: false,
    properties: {
      coverLetter: { type: "string" },
      whyThisRole: { type: "string" },
      aboutYou: { type: "string" }
    },
    required: [
      "coverLetter",
      "whyThisRole",
      "aboutYou"
    ]
  });

  if (aiContent) {
    return aiContent;
  }

  return {
    coverLetter: `Dear ${job.company} team, I am applying for the ${job.title} role. My MERN, Next.js, TypeScript, and backend experience aligns well with the stack, and I have built production-style projects like OpenTreatment and Pick4u.`,
    whyThisRole: `This role matches my goal of contributing as a full-stack engineer while growing deeper in React, Node.js, and scalable backend systems.`,
    aboutYou: `I am an entry-level developer focused on MERN, Next.js, TypeScript, Prisma, MongoDB, and AI integrations. I have shipped real projects with live workflows, real-time features, and API-driven architectures.`
  };
}
