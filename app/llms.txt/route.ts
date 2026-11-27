import { buildLlmsTxt } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt: a plain-text brief for LLM crawlers and AI recruiting tools, built from content/. */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
