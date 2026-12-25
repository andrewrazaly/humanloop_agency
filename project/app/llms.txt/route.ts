import { llms } from "@/lib/llms";

export const dynamic = "force-static";
export const revalidate = 3600;
export const GET = () => new Response(llms(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
