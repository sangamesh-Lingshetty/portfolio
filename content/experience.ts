import type { SectionIntro } from "./types";

export const experienceSection: SectionIntro = {
  id: "experience",
  kicker: "Experience",
  heading: { lead: "Production systems,", accent: "every day", tail: "." },
};

const role = "Backend Software Engineer";
const location = "Bengaluru";

export const experience = {
  company: "AqueraLabs",
  /**
   * Official employment title. Background checks verify it, so it stays
   * "Backend Software Engineer" here, in JSON-LD worksFor and in /resume.md,
   * never the positioning title.
   */
  role,
  location,
  /** ISO year-month, for JSON-LD and /resume.md. */
  start: "2025-02",
  periodLabel: "Feb 2025 to now",
  roleLine: `${role}, ${location}`,
  pipelineLabel: "Event flow: API Gateway, Lambda, SQS and SNS, DynamoDB and S3",
  pipeline: [
    { name: "API GW", role: "requests" },
    { name: "Lambda", role: "process" },
    { name: "SQS/SNS", role: "queue" },
    { name: "Dynamo", role: "sync" },
  ],
  award: "Special Appreciation Award, 2025",
  points: [
    "Build and maintain REST APIs in Node.js and TypeScript that keep enterprise systems' data in sync.",
    "Designed event-driven workflows on AWS Lambda, SQS, SNS, S3 and API Gateway for asynchronous processing.",
    "Added Redis caching, validation, retries, structured errors and logging, so failures are easy to trace and recover from.",
    "Implemented authentication and authorization for secure API access across services.",
    "Take part in code reviews and production incidents, and ship fixes for customer-facing integration issues.",
  ],
} as const;
