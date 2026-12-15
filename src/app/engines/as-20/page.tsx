import { EnginePage } from "@/components/engine-page";
import { getEngine } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "AS-20 · 190 N class mini jet engine for smaller UAVs",
  description: "AS-20 is a 190 N thrust class mini jet engine development programme for smaller UAVs by Vector Dynamics Aeroworks, currently in prototype development.",
  path: "/engines/as-20",
});

export default function Page() {
  return <EnginePage engine={getEngine("as-20")} />;
}
