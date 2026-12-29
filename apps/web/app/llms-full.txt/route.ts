import { llmsFullTxt } from "@/lib/llms";
import { getHiddenPaths } from "@/lib/server/pages";

export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(llmsFullTxt(await getHiddenPaths()), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
