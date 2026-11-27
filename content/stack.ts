/**
 * Tech stack. The marquee rows render on the home page; the groups feed
 * /resume.md and JSON-LD. The groups are the marquee items regrouped, with
 * nothing added (a check in Phase 2 keeps the two in sync).
 */

export const marqueeRows: readonly (readonly string[])[] = [
  [
    "Node.js",
    "TypeScript",
    "NestJS",
    "Express.js",
    "REST APIs",
    "Event-driven architecture",
    "Microservices",
    "Authentication",
    "PostgreSQL",
    "Redis",
    "DynamoDB",
    "MongoDB",
    "Supabase",
  ],
  [
    "Claude Code",
    "Codex",
    "Devin",
    "AWS Lambda",
    "API Gateway",
    "SQS",
    "SNS",
    "S3",
    "CloudWatch",
    "CloudFormation",
    "GitHub Actions",
    "Playwright",
    "Next.js",
    "React Native",
    "LLM APIs",
    "Jest",
  ],
];

export const skillGroups: readonly { readonly name: string; readonly items: readonly string[] }[] = [
  {
    name: "Languages and frameworks",
    items: ["TypeScript", "Node.js", "NestJS", "Express.js", "Next.js", "React Native"],
  },
  {
    name: "APIs and architecture",
    items: ["REST APIs", "Event-driven architecture", "Microservices", "Authentication"],
  },
  { name: "Data", items: ["PostgreSQL", "Redis", "DynamoDB", "MongoDB", "Supabase"] },
  {
    name: "AWS",
    items: ["AWS Lambda", "API Gateway", "SQS", "SNS", "S3", "CloudWatch", "CloudFormation"],
  },
  { name: "AI", items: ["Claude Code", "Codex", "Devin", "LLM APIs"] },
  { name: "Delivery and testing", items: ["GitHub Actions", "Playwright", "Jest"] },
];
