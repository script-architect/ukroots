import { llmsIndex, text } from "@/lib/llms";

export const dynamic = "force-static";
export const GET = () => text(llmsIndex());
