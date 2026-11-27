import { buildResumeMd } from "@/lib/site";

export const dynamic = "force-static";

/** /resume.md: the resume as Markdown, built from content/ at build time. */
export function GET() {
  return new Response(buildResumeMd(), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
