import { candidateProfile } from "../lib/candidateProfile.js";
import { createStructuredCompletion } from "./openai.js";

type ScoreInput = {
  title: string;
  location: string;
  locationType: string;
  description: string;
  skills: string[];
  experienceLevel: string;
};

type ScoreResult = {
  score: number;
  roleMatch: number;
  skillMatch: number;
  locationMatch: number;
  experienceMatch: number;
  summary: string;
  recommendation: "apply" | "review" | "skip";
  tags: string[];
};

const roles = candidateProfile.targetRoles.map((role) => role.toLowerCase());
const skills = candidateProfile.skills.map((skill) => skill.toLowerCase());

function heuristicScore(input: ScoreInput): ScoreResult {
  const haystack = `${input.title} ${input.description}`.toLowerCase();
  const roleHits = roles.filter((role) => haystack.includes(role.toLowerCase())).length;
  const skillHits = skills.filter((skill) => haystack.includes(skill)).length;
  const locationMatch =
    input.locationType === "remote" || input.location.toLowerCase().includes("india") ? 100 : 40;
  const experienceMatch =
    ["intern", "fresher", "entry", "unknown"].includes(input.experienceLevel) ? 100 : 30;
  const roleMatch = Math.min(100, roleHits * 35 || 45);
  const skillMatch = Math.min(100, 20 + skillHits * 6);
  const score = Math.round(roleMatch * 0.3 + skillMatch * 0.4 + locationMatch * 0.15 + experienceMatch * 0.15);
  const recommendation = score >= 75 ? "apply" : score >= 55 ? "review" : "skip";
  const tags = [
    input.locationType,
    input.experienceLevel,
    recommendation
  ].filter(Boolean);

  return {
    score,
    roleMatch,
    skillMatch,
    locationMatch,
    experienceMatch,
    summary: `Heuristic match for ${input.title} with ${skillHits} skill hits and ${input.locationType} priority.`,
    recommendation,
    tags
  };
}

export async function scoreJob(input: ScoreInput): Promise<ScoreResult> {
  const prompt = `
You are scoring a job for an entry-level candidate.
Candidate target roles: ${candidateProfile.targetRoles.join(", ")}
Candidate skills: ${candidateProfile.skills.join(", ")}
Projects: ${candidateProfile.projects.map((project) => `${project.name}: ${project.summary}`).join(" | ")}

Job title: ${input.title}
Location: ${input.location}
Location type: ${input.locationType}
Experience level: ${input.experienceLevel}
Skills: ${input.skills.join(", ")}
Description:
${input.description}

Return a strict JSON scorecard from 0-100 with recommendation apply/review/skip.
`.trim();

  const aiResult = await createStructuredCompletion<ScoreResult>(prompt, {
    type: "object",
    additionalProperties: false,
    properties: {
      score: { type: "number" },
      roleMatch: { type: "number" },
      skillMatch: { type: "number" },
      locationMatch: { type: "number" },
      experienceMatch: { type: "number" },
      summary: { type: "string" },
      recommendation: { type: "string", enum: ["apply", "review", "skip"] },
      tags: {
        type: "array",
        items: { type: "string" }
      }
    },
    required: [
      "score",
      "roleMatch",
      "skillMatch",
      "locationMatch",
      "experienceMatch",
      "summary",
      "recommendation",
      "tags"
    ]
  });

  return aiResult ?? heuristicScore(input);
}
